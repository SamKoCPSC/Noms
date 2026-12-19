//! Approved vocabulary artwork. Only the deployment seeder reads these files.
use super::SeedFile;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::collections::{BTreeMap, HashSet};
use std::path::Path;
use uuid::Uuid;

type Error = Box<dyn std::error::Error + Send + Sync>;
const MAX_BYTES: usize = 16_384;
const SVG_NS: &str = "http://www.w3.org/2000/svg";

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Mapping {
    icon: String,
    ingredients: Vec<Uuid>,
    equipment: Vec<Uuid>,
}

#[derive(Serialize)]
struct Icon {
    svg: String,
    digest: String,
}

#[derive(Default, Serialize)]
pub struct Artwork {
    icons: BTreeMap<String, Icon>,
    ingredients: BTreeMap<Uuid, String>,
    equipment: BTreeMap<Uuid, String>,
}

impl Artwork {
    pub fn load(directory: &Path, seed: &SeedFile) -> Result<Self, Error> {
        let mappings: Vec<Mapping> =
            serde_json::from_slice(&std::fs::read(directory.join("manifest.json"))?)?;
        let ingredients: HashSet<_> = seed
            .entries
            .iter()
            .filter(|e| e.status == "active")
            .map(|e| e.id)
            .collect();
        let equipment: HashSet<_> = crate::equipment::ids().collect();
        let mut artwork = Self::default();
        for mapping in mappings {
            let id = mapping.icon;
            if !(1..=80).contains(&id.len())
                || !id
                    .bytes()
                    .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == b'-')
            {
                return Err(format!("Invalid icon ID {id:?}").into());
            }
            if artwork.icons.contains_key(&id)
                || (mapping.ingredients.is_empty() && mapping.equipment.is_empty())
            {
                return Err(format!("Duplicate or unassigned icon {id}").into());
            }
            for entry in mapping.ingredients {
                if !ingredients.contains(&entry)
                    || artwork.ingredients.insert(entry, id.clone()).is_some()
                {
                    return Err(format!(
                        "Unknown, retired or duplicate ingredient {entry} for {id}"
                    )
                    .into());
                }
            }
            for entry in mapping.equipment {
                if !equipment.contains(&entry)
                    || artwork.equipment.insert(entry, id.clone()).is_some()
                {
                    return Err(format!("Unknown or duplicate equipment {entry} for {id}").into());
                }
            }
            let path = directory.join(format!("{id}.svg"));
            let input =
                std::fs::read_to_string(&path).map_err(|e| format!("{}: {e}", path.display()))?;
            let svg = optimize(&input).map_err(|e| format!("{id}.svg: {e}"))?;
            let digest = format!("{:x}", Sha256::digest(svg.as_bytes()));
            artwork.icons.insert(id, Icon { svg, digest });
        }
        Ok(artwork)
    }

    pub fn icon_count(&self) -> usize {
        self.icons.len()
    }

    pub(super) async fn sync(
        &self,
        tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    ) -> Result<u64, Error> {
        // The manifest is a complete snapshot. Upsert before removing obsolete links
        // so shared icons and reassigned entries never violate foreign keys.
        let mut changed = sqlx::query(
            "INSERT INTO vocabulary_icons AS i (id,svg,digest)
            SELECT key,value->>'svg',value->>'digest' FROM jsonb_each($1)
            ON CONFLICT (id) DO UPDATE SET svg=excluded.svg,digest=excluded.digest
            WHERE i.digest <> excluded.digest",
        )
        .bind(serde_json::to_value(&self.icons)?)
        .execute(&mut **tx)
        .await?
        .rows_affected();
        let ingredients = serde_json::to_value(&self.ingredients)?;
        let equipment = serde_json::to_value(&self.equipment)?;
        changed += sqlx::query(
            "DELETE FROM vocabulary_ingredient_icons WHERE NOT ($1::jsonb ? entry_id::text)",
        )
        .bind(&ingredients)
        .execute(&mut **tx)
        .await?
        .rows_affected();
        changed += sqlx::query("INSERT INTO vocabulary_ingredient_icons AS m (entry_id,icon_id)
            SELECT key::uuid,value FROM jsonb_each_text($1)
            ON CONFLICT (entry_id) DO UPDATE SET icon_id=excluded.icon_id WHERE m.icon_id <> excluded.icon_id")
            .bind(ingredients).execute(&mut **tx).await?.rows_affected();
        changed += sqlx::query(
            "DELETE FROM vocabulary_equipment_icons WHERE NOT ($1::jsonb ? equipment_id::text)",
        )
        .bind(&equipment)
        .execute(&mut **tx)
        .await?
        .rows_affected();
        changed += sqlx::query("INSERT INTO vocabulary_equipment_icons AS m (equipment_id,icon_id)
            SELECT key::uuid,value FROM jsonb_each_text($1)
            ON CONFLICT (equipment_id) DO UPDATE SET icon_id=excluded.icon_id WHERE m.icon_id <> excluded.icon_id")
            .bind(equipment).execute(&mut **tx).await?.rows_affected();
        changed += sqlx::query("DELETE FROM vocabulary_icons WHERE NOT (id = ANY($1))")
            .bind(self.icons.keys().collect::<Vec<_>>())
            .execute(&mut **tx)
            .await?
            .rows_affected();
        Ok(changed)
    }
}

// Rebuild only the static subset used by Cozy Sticker. Never copy raw XML,
// namespaces, styles, external references or executable content into the result.
/// Validate and normalize a candidate with the same rules as the deployment seed.
pub fn optimize(input: &str) -> Result<String, Error> {
    if input.len() > MAX_BYTES {
        return Err("SVG too large".into());
    }
    let doc = roxmltree::Document::parse(input)?;
    let root = doc.root_element();
    if !root.has_tag_name((SVG_NS, "svg"))
        || root.attribute("viewBox") != Some("0 0 100 100")
        || root.attributes().len() != 1
    {
        return Err("Expected a 100 by 100 SVG".into());
    }
    if doc
        .descendants()
        .any(|n| n.is_pi() || n.is_text() && !n.text().unwrap_or_default().trim().is_empty())
    {
        return Err("Unexpected SVG text or instruction".into());
    }
    let mut output = format!(r#"<svg xmlns="{SVG_NS}" viewBox="0 0 100 100">"#);
    let mut shapes = 0;
    for child in root.children().filter(|n| n.is_element()) {
        shapes += write_shape(child, &mut output)?;
    }
    output.push_str("</svg>");
    if shapes == 0 || output.len() > MAX_BYTES {
        return Err("Empty or oversized SVG".into());
    }
    Ok(output)
}

fn write_shape(node: roxmltree::Node<'_, '_>, output: &mut String) -> Result<usize, Error> {
    let tag = node.tag_name().name();
    if node.tag_name().namespace() != Some(SVG_NS)
        || !matches!(tag, "g" | "path" | "ellipse" | "circle")
    {
        return Err(format!("Unsupported SVG element {tag}").into());
    }
    let required: &[&str] = match tag {
        "path" => &["d"],
        "ellipse" => &["cx", "cy", "rx", "ry"],
        "circle" => &["cx", "cy", "r"],
        _ => &[],
    };
    if required.iter().any(|&key| !node.has_attribute(key)) {
        return Err("Incomplete SVG shape".into());
    }
    output.push('<');
    output.push_str(tag);
    for attr in node.attributes() {
        let key = attr.name();
        let value = attr.value().trim();
        let valid = match key {
            "stroke" | "fill" => {
                value == "none"
                    || value.strip_prefix('#').is_some_and(|hex| {
                        hex.len() == 6 && hex.bytes().all(|b| b.is_ascii_hexdigit())
                    })
            }
            "stroke-linecap" | "stroke-linejoin" => value == "round",
            "d" if tag == "path" => {
                let mut segments = svgtypes::PathParser::from(value);
                matches!(
                    segments.next(),
                    Some(Ok(svgtypes::PathSegment::MoveTo { .. }))
                ) && segments.all(|s| s.is_ok())
            }
            "stroke-width" => value
                .parse::<f64>()
                .is_ok_and(|v| (0.0..=100.0).contains(&v)),
            _ if required.contains(&key) => value
                .parse::<f64>()
                .is_ok_and(|v| v.is_finite() && (!key.starts_with('r') || v > 0.0)),
            _ => false,
        };
        if attr.namespace().is_some() || !valid || value.contains(['"', '<', '&']) {
            return Err(format!("Invalid SVG attribute {key}").into());
        }
        output.push_str(&format!(" {key}=\"{value}\""));
    }
    let mut children = node.children().filter(|n| n.is_element());
    if tag != "g" {
        if children.next().is_some() {
            return Err("Nested SVG shape".into());
        }
        output.push_str("/>");
        return Ok(1);
    }
    if node.parent_element().is_some_and(|p| p.has_tag_name("g")) {
        return Err("Nested SVG groups".into());
    }
    output.push('>');
    let mut count = 0;
    for child in children {
        count += write_shape(child, output)?;
    }
    output.push_str("</g>");
    Ok(count)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sticker_references_round_trip_and_unsafe_or_malformed_svg_fails() {
        let directory =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("roadmap/assets/NOMS-034/sticker");
        for path in std::fs::read_dir(directory).unwrap() {
            let input = std::fs::read_to_string(path.unwrap().path()).unwrap();
            let compact = optimize(&input).unwrap();
            assert_eq!(optimize(&compact).unwrap(), compact);
        }
        let svg =
            |inner: &str| format!(r#"<svg xmlns="{SVG_NS}" viewBox="0 0 100 100">{inner}</svg>"#);
        let path = r#"<path d="M1 1L5 5"/>"#;
        assert_eq!(
            optimize(&svg(&format!("  <!-- draft --> {path} "))).unwrap(),
            svg(path)
        );
        for invalid in [
            "<script/>",
            r#"<image href="external.svg"/>"#,
            r#"<path d="M1 1" onload="run()"/>"#,
            r#"<path d="M1 1" fill="url(external)"/>"#,
            r#"<path d="M1 X"/>"#,
            r#"<path d="M1 1" style="fill:red"/>"#,
            r#"<path d="M1 1" xmlns="urn:other"/>"#,
            "<g>",
        ] {
            assert!(
                optimize(&svg(&format!("{path}{invalid}"))).is_err(),
                "{invalid}"
            );
        }
        assert!(optimize(&svg(&" ".repeat(MAX_BYTES))).is_err());
    }

    #[test]
    fn maintained_manifest_matches_active_vocabulary() {
        let seed: SeedFile =
            serde_json::from_str(include_str!("../../data/vocabulary/ingredients.json")).unwrap();
        let artwork = Artwork::load(Path::new("data/vocabulary/icons"), &seed).unwrap();
        let tomato = seed.entries.iter().find(|e| e.label == "tomato").unwrap();
        assert_eq!(artwork.ingredients[&tomato.id], "tomato");
    }
}

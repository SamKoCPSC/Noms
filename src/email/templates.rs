//! Warm, accessible HTML + plain-text email templates for Noms (NOMS-032).

use crate::db::email_outbox::OutboxEmail;
use crate::email::RenderedEmail;
use crate::notifications::EmailUnsubscribeCategory;

/// Escape dynamic text for safe HTML text/attribute interpolation.
pub fn escape_html(input: &str) -> String {
    let mut out = String::with_capacity(input.len() + 16);
    for ch in input.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            other => out.push(other),
        }
    }
    out
}

fn render_body_html(body: &str) -> String {
    let trimmed = body.trim();
    if trimmed.is_empty() {
        return String::new();
    }
    trimmed
        .split("\n\n")
        .map(str::trim)
        .filter(|p| !p.is_empty())
        .map(|para| {
            let escaped = escape_html(para).replace('\n', "<br>");
            format!(
                r#"<p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#3B3028;">{escaped}</p>"#
            )
        })
        .collect::<Vec<_>>()
        .join("\n")
}

/// Render an outbox row into HTML and plain-text email bodies plus headers.
pub fn render_outbox_email(
    base_url: &str,
    row: &OutboxEmail,
    unsubscribe_token: Option<&str>,
) -> RenderedEmail {
    let origin = base_url.trim_end_matches('/');
    let action_href = crate::notifications::sanitize_target_url(row.target_url.as_deref())
        .map(|path| format!("{origin}{path}"));
    let action_label = row.action_label.as_deref().unwrap_or("Open in Noms");
    let settings_url = format!("{origin}/settings/notifications");

    let unsub_cat = row
        .unsubscribe_category
        .as_deref()
        .and_then(EmailUnsubscribeCategory::from_db);
    let web_unsub_url =
        unsubscribe_token.map(|tok| crate::email::unsubscribe::web_unsubscribe_url(origin, tok));
    let one_click_url = unsubscribe_token
        .map(|tok| crate::email::unsubscribe::one_click_unsubscribe_url(origin, tok));

    let heading_html = escape_html(&row.heading);
    let body_html = render_body_html(&row.body);
    let cta_html = match &action_href {
        Some(href) => format!(
            r#"<div style="margin:22px 0 8px 0;">
                <a href="{}" style="display:inline-block;background:#C85A38;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:14px;padding:11px 20px;border-radius:999px;">{}</a>
            </div>"#,
            escape_html(href),
            escape_html(action_label),
        ),
        None => String::new(),
    };

    let footer_html = if row.kind == "account_deleted" {
        r#"<p style="margin:0;font-size:12px;line-height:1.5;color:#7A6A5E;">This is an automated confirmation that your Noms account has been permanently deleted.</p>"#.to_string()
    } else if let (Some(cat), Some(unsub)) = (unsub_cat, web_unsub_url.as_deref()) {
        format!(
            r#"<p style="margin:0 0 8px 0;font-size:12px;line-height:1.5;color:#7A6A5E;">
                You received this email because <strong>{}</strong> are turned on for your Noms account.
            </p>
            <p style="margin:0;font-size:12px;line-height:1.5;color:#7A6A5E;">
                <a href="{}" style="color:#9E4225;text-decoration:underline;">Unsubscribe from these emails</a>
                &nbsp;·&nbsp;
                <a href="{}" style="color:#9E4225;text-decoration:underline;">Notification settings</a>
            </p>"#,
            escape_html(cat.label()),
            escape_html(unsub),
            escape_html(&settings_url),
        )
    } else if row.kind == "newsletter" {
        format!(
            r#"<p style="margin:0;font-size:12px;line-height:1.5;color:#7A6A5E;">
                This is a moderator test preview of a Noms newsletter. Published newsletters include a one-click unsubscribe link and a link to
                <a href="{}" style="color:#9E4225;text-decoration:underline;">notification settings</a>.
            </p>"#,
            escape_html(&settings_url),
        )
    } else {
        format!(
            r#"<p style="margin:0;font-size:12px;line-height:1.5;color:#7A6A5E;">
                This is an essential account or security notice from Noms.
                <a href="{}" style="color:#9E4225;text-decoration:underline;">Review notification settings</a>
            </p>"#,
            escape_html(&settings_url),
        )
    };

    let html = format!(
        r#"<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#FAF6F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#2D241E;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF6F0;padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#FFFDF9;border:1px solid #EAE0D2;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:22px 28px 14px 28px;border-bottom:1px solid #F0E7DB;">
              <a href="{origin_esc}" style="font-size:20px;font-weight:800;color:#9E4225;text-decoration:none;letter-spacing:-0.01em;">Noms</a>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 26px 28px;">
              <h1 style="margin:0 0 14px 0;font-size:20px;line-height:1.35;font-weight:700;color:#2D241E;">{heading_html}</h1>
              {body_html}
              {cta_html}
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 22px 28px;background:#F7F1E8;border-top:1px solid #EFE5D8;">
              {footer_html}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"#,
        origin_esc = escape_html(origin),
    );

    let mut text = String::new();
    text.push_str(&row.heading);
    text.push('\n');
    if !row.body.trim().is_empty() {
        text.push('\n');
        text.push_str(row.body.trim());
        text.push('\n');
    }
    if let Some(href) = &action_href {
        text.push_str(&format!("\n{action_label}: {href}\n"));
    }
    text.push_str("\n---\n");
    if row.kind == "account_deleted" {
        text.push_str(
            "This is an automated confirmation that your Noms account has been permanently deleted.\n",
        );
    } else if let (Some(cat), Some(unsub)) = (unsub_cat, web_unsub_url.as_deref()) {
        text.push_str(&format!(
            "Unsubscribe from {}: {unsub}\nNotification settings: {settings_url}\n",
            cat.label()
        ));
    } else if row.kind == "newsletter" {
        text.push_str(&format!(
            "This is a moderator test preview of a Noms newsletter. Published newsletters include a one-click unsubscribe link.\nNotification settings: {settings_url}\n"
        ));
    } else {
        text.push_str(&format!(
            "This is an essential account or security notice from Noms.\nNotification settings: {settings_url}\n"
        ));
    }

    RenderedEmail {
        idempotency_key: format!("noms-email-{}", row.id),
        to: row.recipient_email.clone(),
        subject: row.subject.clone(),
        kind: row.kind.clone(),
        html,
        text,
        one_click_unsubscribe_url: one_click_url,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use chrono::Utc;

    #[test]
    fn render_outbox_email_escapes_html_and_includes_unsubscribe_footer() {
        let row = OutboxEmail {
            id: 42,
            user_id: Some(uuid::Uuid::new_v4()),
            recipient_email: "sam@example.test".into(),
            kind: "recipe_comment".into(),
            subject: "Maya <script> commented on Soup".into(),
            heading: "Maya <script> commented on Soup".into(),
            body: "Looks <b>amazing</b>!\n\nSecond paragraph.".into(),
            action_label: Some("View comment".into()),
            target_url: Some("/recipes/123#comment-5".into()),
            target_recipe_id: None,
            target_comment_id: None,
            unsubscribe_category: Some("recipe_comments".into()),
            attempts: 1,
            created_at: Utc::now(),
        };
        let rendered = render_outbox_email("https://noms.cooking", &row, Some("tok123"));
        assert!(!rendered.html.contains("<script>"));
        assert!(rendered.html.contains("&lt;script&gt;"));
        assert!(rendered.html.contains("&lt;b&gt;amazing&lt;/b&gt;"));
        assert!(rendered
            .html
            .contains("https://noms.cooking/recipes/123#comment-5"));
        assert!(rendered
            .html
            .contains("https://noms.cooking/unsubscribe?token=tok123"));
        assert_eq!(
            rendered.one_click_unsubscribe_url.as_deref(),
            Some("https://noms.cooking/api/email/unsubscribe?token=tok123")
        );
        assert!(rendered
            .text
            .contains("View comment: https://noms.cooking/recipes/123#comment-5"));
    }
}

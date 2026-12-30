//! Shared contracts and pure helpers for NOMS-032 in-app notifications.
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[cfg(any(feature = "server", test))]
pub const MAX_NOTIFICATIONS_PER_USER: i64 = 500;
#[cfg(any(feature = "server", test))]
pub const MAX_NOTIFICATION_PAGE_SIZE: u32 = 50;
pub const DEFAULT_NOTIFICATION_PAGE_SIZE: u32 = 20;
pub const DROPDOWN_NOTIFICATION_LIMIT: u32 = 6;
#[cfg(any(feature = "server", test))]
pub const MAX_NOTIFICATION_TITLE_CHARS: usize = 200;
#[cfg(any(feature = "server", test))]
pub const MAX_NOTIFICATION_BODY_CHARS: usize = 500;

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum NotificationKind {
    Welcome,
    RecipeComment,
    CommentReply,
    CookingAttempt,
    RecipeFork,
    RecipeLike,
    CommentLike,
    AchievementUnlocked,
    UnfamiliarSignIn,
    ModerationNotice,
    AppUpdate,
}

impl NotificationKind {
    #[cfg(any(feature = "server", test))]
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Welcome => "welcome",
            Self::RecipeComment => "recipe_comment",
            Self::CommentReply => "comment_reply",
            Self::CookingAttempt => "cooking_attempt",
            Self::RecipeFork => "recipe_fork",
            Self::RecipeLike => "recipe_like",
            Self::CommentLike => "comment_like",
            Self::AchievementUnlocked => "achievement_unlocked",
            Self::UnfamiliarSignIn => "unfamiliar_sign_in",
            Self::ModerationNotice => "moderation_notice",
            Self::AppUpdate => "app_update",
        }
    }

    #[cfg(any(feature = "server", test))]
    pub fn parse(raw: &str) -> Option<Self> {
        match raw {
            "welcome" => Some(Self::Welcome),
            "recipe_comment" => Some(Self::RecipeComment),
            "comment_reply" => Some(Self::CommentReply),
            "cooking_attempt" => Some(Self::CookingAttempt),
            "recipe_fork" => Some(Self::RecipeFork),
            "recipe_like" => Some(Self::RecipeLike),
            "comment_like" => Some(Self::CommentLike),
            "achievement_unlocked" => Some(Self::AchievementUnlocked),
            "unfamiliar_sign_in" => Some(Self::UnfamiliarSignIn),
            "moderation_notice" => Some(Self::ModerationNotice),
            "app_update" => Some(Self::AppUpdate),
            _ => None,
        }
    }

    pub fn category_label(self) -> &'static str {
        match self {
            Self::Welcome => "Welcome",
            Self::RecipeComment => "Comment",
            Self::CommentReply => "Reply",
            Self::CookingAttempt => "Cooking attempt",
            Self::RecipeFork => "Fork",
            Self::RecipeLike | Self::CommentLike => "Like",
            Self::AchievementUnlocked => "Achievement",
            Self::UnfamiliarSignIn => "Security",
            Self::ModerationNotice => "Moderation",
            Self::AppUpdate => "App update",
        }
    }

    pub fn icon(self) -> &'static str {
        match self {
            Self::Welcome => "👋",
            Self::RecipeComment | Self::CommentReply => "💬",
            Self::CookingAttempt => "🍳",
            Self::RecipeFork => "🍴",
            Self::RecipeLike | Self::CommentLike => "❤️",
            Self::AchievementUnlocked => "🏆",
            Self::UnfamiliarSignIn => "🛡️",
            Self::ModerationNotice => "⚖️",
            Self::AppUpdate => "📣",
        }
    }

    /// Whether this notification kind is formatted as `<Actor> <action…>` (e.g. "Maya Chen forked …").
    pub fn expects_actor(self) -> bool {
        matches!(
            self,
            Self::RecipeComment
                | Self::CommentReply
                | Self::CookingAttempt
                | Self::RecipeFork
                | Self::RecipeLike
                | Self::CommentLike
        )
    }

    /// Safe generic title shown when a linked recipe or comment is no longer accessible.
    #[cfg(any(feature = "server", test))]
    pub fn unavailable_title(self) -> &'static str {
        match self {
            Self::Welcome => "Welcome to Noms!",
            Self::RecipeComment => "Comment on a recipe",
            Self::CommentReply => "Reply to your comment",
            Self::CookingAttempt => "Cooking attempt on a recipe",
            Self::RecipeFork => "Fork of a recipe",
            Self::RecipeLike => "Like on a recipe",
            Self::CommentLike => "Like on your comment",
            Self::AchievementUnlocked => "Achievement unlocked",
            Self::UnfamiliarSignIn => "Unfamiliar sign-in alert",
            Self::ModerationNotice => "Moderation notice",
            Self::AppUpdate => "App update",
        }
    }

    /// Whether this notification kind is always delivered regardless of user toggles.
    #[cfg(any(feature = "server", test))]
    pub fn is_always_enabled(self) -> bool {
        matches!(
            self,
            Self::Welcome | Self::UnfamiliarSignIn | Self::ModerationNotice
        )
    }

    /// Whether this notification kind is controlled by a user's in-app preference toggle.
    #[cfg(any(feature = "server", test))]
    pub fn is_in_app_enabled(self, prefs: &NotificationPreferences) -> bool {
        match self {
            Self::Welcome | Self::UnfamiliarSignIn | Self::ModerationNotice => true,
            Self::RecipeComment | Self::CommentReply | Self::CookingAttempt => {
                prefs.in_app_recipe_comments
            }
            Self::RecipeFork => prefs.in_app_recipe_forks,
            Self::RecipeLike | Self::CommentLike => prefs.in_app_likes,
            Self::AchievementUnlocked => prefs.in_app_achievements,
            Self::AppUpdate => prefs.in_app_app_updates,
        }
    }

    /// Whether this notification kind should also enqueue an outbound email for the user.
    #[cfg(any(feature = "server", test))]
    pub fn is_email_enabled(self, prefs: &NotificationPreferences) -> bool {
        match self {
            Self::Welcome | Self::UnfamiliarSignIn | Self::ModerationNotice => true,
            Self::RecipeComment | Self::CommentReply | Self::CookingAttempt => {
                prefs.email_recipe_comments
            }
            Self::RecipeFork => prefs.email_recipe_forks,
            Self::RecipeLike | Self::CommentLike => prefs.email_likes,
            Self::AchievementUnlocked | Self::AppUpdate => false,
        }
    }

    /// Optional unsubscribe category attached to emails of this kind (None for always-on security/account emails).
    #[cfg(any(feature = "server", test))]
    pub fn email_unsubscribe_category(self) -> Option<EmailUnsubscribeCategory> {
        match self {
            Self::RecipeComment | Self::CommentReply | Self::CookingAttempt => {
                Some(EmailUnsubscribeCategory::RecipeComments)
            }
            Self::RecipeFork => Some(EmailUnsubscribeCategory::RecipeForks),
            Self::RecipeLike | Self::CommentLike => Some(EmailUnsubscribeCategory::Likes),
            Self::Welcome
            | Self::UnfamiliarSignIn
            | Self::ModerationNotice
            | Self::AchievementUnlocked
            | Self::AppUpdate => None,
        }
    }
}

/// Optional email categories that users can unsubscribe from via one-click email links or settings.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum EmailUnsubscribeCategory {
    RecipeComments,
    RecipeForks,
    Likes,
    Newsletter,
}

impl EmailUnsubscribeCategory {
    #[cfg(any(feature = "server", test))]
    pub fn as_str(self) -> &'static str {
        match self {
            Self::RecipeComments => "recipe_comments",
            Self::RecipeForks => "recipe_forks",
            Self::Likes => "likes",
            Self::Newsletter => "newsletter",
        }
    }

    #[cfg(any(feature = "server", test))]
    pub fn from_db(raw: &str) -> Option<Self> {
        match raw {
            "recipe_comments" => Some(Self::RecipeComments),
            "recipe_forks" => Some(Self::RecipeForks),
            "likes" => Some(Self::Likes),
            "newsletter" => Some(Self::Newsletter),
            _ => None,
        }
    }

    pub fn label(self) -> &'static str {
        match self {
            Self::RecipeComments => "Recipe comments, replies & cooking attempt emails",
            Self::RecipeForks => "Recipe fork emails",
            Self::Likes => "Like notification emails",
            Self::Newsletter => "Noms newsletter emails",
        }
    }

    pub fn description(self) -> &'static str {
        match self {
            Self::RecipeComments => {
                "You will stop receiving emails when someone comments on your recipes, replies to you, or shares a cooking attempt. Your in-app alerts are unchanged."
            }
            Self::RecipeForks => {
                "You will stop receiving emails when someone forks your recipes. Your in-app alerts are unchanged."
            }
            Self::Likes => {
                "You will stop receiving emails when someone likes your recipes or comments. Your in-app alerts are unchanged."
            }
            Self::Newsletter => {
                "You will be unsubscribed from future Noms newsletter emails. Essential account and security notices remain active."
            }
        }
    }

    #[cfg(any(feature = "server", test))]
    pub fn is_enabled(self, prefs: &NotificationPreferences) -> bool {
        match self {
            Self::RecipeComments => prefs.email_recipe_comments,
            Self::RecipeForks => prefs.email_recipe_forks,
            Self::Likes => prefs.email_likes,
            Self::Newsletter => prefs.email_newsletter,
        }
    }
}

/// Preview payload returned to the `/unsubscribe` confirmation page without mutating state on GET.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct UnsubscribePreview {
    pub category: EmailUnsubscribeCategory,
    pub already_unsubscribed: bool,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum NotificationFilter {
    #[default]
    All,
    Unread,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct NotificationItem {
    pub id: i64,
    pub kind: NotificationKind,
    pub actor_id: Option<Uuid>,
    pub actor_display_name: Option<String>,
    pub actor_username: Option<String>,
    pub title: String,
    pub body: String,
    /// Relative in-app destination URL when the linked target is currently accessible.
    pub target_url: Option<String>,
    /// False if the linked recipe or comment is no longer accessible (deleted or private).
    pub target_available: bool,
    pub is_read: bool,
    pub created_at: DateTime<Utc>,
}

impl NotificationItem {
    pub fn actor_label(&self) -> Option<&str> {
        if !self.target_available {
            return None;
        }
        self.actor_display_name
            .as_deref()
            .filter(|s| !s.trim().is_empty())
            .or(self.actor_username.as_deref())
            .or_else(|| self.kind.expects_actor().then_some("Someone"))
    }
}

#[derive(Clone, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct NotificationPage {
    pub items: Vec<NotificationItem>,
    pub unread_count: i64,
    pub has_more: bool,
    pub next_before_id: Option<i64>,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct NotificationPreferences {
    pub in_app_recipe_comments: bool,
    pub in_app_recipe_forks: bool,
    pub in_app_likes: bool,
    pub in_app_achievements: bool,
    pub in_app_app_updates: bool,
    pub email_recipe_comments: bool,
    pub email_recipe_forks: bool,
    pub email_likes: bool,
    pub email_newsletter: bool,
}

impl Default for NotificationPreferences {
    fn default() -> Self {
        Self {
            in_app_recipe_comments: true,
            in_app_recipe_forks: true,
            in_app_likes: true,
            in_app_achievements: true,
            in_app_app_updates: true,
            email_recipe_comments: true,
            email_recipe_forks: true,
            email_likes: false,
            email_newsletter: false,
        }
    }
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct AppAnnouncement {
    pub id: i64,
    pub title: String,
    pub body: String,
    pub target_url: Option<String>,
    pub recipient_count: i32,
    pub created_at: DateTime<Utc>,
}

pub const MAX_ANNOUNCEMENT_TITLE_CHARS: usize = 160;
pub const MAX_ANNOUNCEMENT_BODY_CHARS: usize = 500;

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct ValidatedAnnouncement {
    pub title: String,
    pub body: String,
    pub target_url: Option<String>,
}

/// Validate and normalize announcement form inputs shared by client and server.
pub fn validate_announcement_input(
    title: &str,
    body: &str,
    target_url: Option<&str>,
) -> Result<ValidatedAnnouncement, String> {
    let clean_title = title.trim();
    if clean_title.is_empty() || clean_title.chars().count() > MAX_ANNOUNCEMENT_TITLE_CHARS {
        return Err(format!(
            "Title must be between 1 and {MAX_ANNOUNCEMENT_TITLE_CHARS} characters."
        ));
    }
    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > MAX_ANNOUNCEMENT_BODY_CHARS {
        return Err(format!(
            "Message must be between 1 and {MAX_ANNOUNCEMENT_BODY_CHARS} characters."
        ));
    }
    let trimmed_url = target_url.map(str::trim).filter(|s| !s.is_empty());
    let clean_url = match trimmed_url {
        Some(raw) => Some(sanitize_target_url(Some(raw)).ok_or_else(|| {
            "Destination link must be an internal path starting with '/'.".to_string()
        })?),
        None => None,
    };
    Ok(ValidatedAnnouncement {
        title: clean_title.to_string(),
        body: clean_body.to_string(),
        target_url: clean_url,
    })
}

pub const MAX_NEWSLETTER_SUBJECT_CHARS: usize = 160;
pub const MAX_NEWSLETTER_HEADING_CHARS: usize = 160;
pub const MAX_NEWSLETTER_BODY_CHARS: usize = 8000;
pub const MAX_NEWSLETTER_ACTION_LABEL_CHARS: usize = 60;

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct NewsletterSummary {
    pub id: i64,
    pub subject: String,
    pub heading: String,
    pub body: String,
    pub action_label: Option<String>,
    pub target_url: Option<String>,
    pub recipient_count: i32,
    pub sent_count: i64,
    pub pending_count: i64,
    pub failed_count: i64,
    pub skipped_count: i64,
    pub created_at: DateTime<Utc>,
}

#[derive(Clone, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct NewsletterDashboard {
    pub subscriber_count: i64,
    pub newsletters: Vec<NewsletterSummary>,
}

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct ValidatedNewsletter {
    pub subject: String,
    pub heading: String,
    pub body: String,
    pub action_label: Option<String>,
    pub target_url: Option<String>,
}

fn clean_single_line_input(raw: &str) -> String {
    let cleaned: String = raw
        .chars()
        .map(|c| {
            if c == '\r' || c == '\n' || c == '\t' {
                ' '
            } else {
                c
            }
        })
        .filter(|c| !c.is_control())
        .collect();
    cleaned.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn clean_multiline_input(raw: &str) -> String {
    let normalized = raw.replace("\r\n", "\n").replace('\r', "\n");
    let cleaned: String = normalized
        .chars()
        .filter(|c| *c == '\n' || *c == '\t' || !c.is_control())
        .collect();
    cleaned.trim().to_string()
}

/// Validate and normalize newsletter composer inputs shared by client and server.
pub fn validate_newsletter_input(
    subject: &str,
    heading: Option<&str>,
    body: &str,
    action_label: Option<&str>,
    target_url: Option<&str>,
) -> Result<ValidatedNewsletter, String> {
    let clean_subject = clean_single_line_input(subject);
    if clean_subject.is_empty() || clean_subject.chars().count() > MAX_NEWSLETTER_SUBJECT_CHARS {
        return Err(format!(
            "Subject must be between 1 and {MAX_NEWSLETTER_SUBJECT_CHARS} characters."
        ));
    }

    let raw_heading = heading.map(clean_single_line_input).unwrap_or_default();
    let clean_heading = if raw_heading.is_empty() {
        clean_subject.clone()
    } else if raw_heading.chars().count() > MAX_NEWSLETTER_HEADING_CHARS {
        return Err(format!(
            "Heading must be at most {MAX_NEWSLETTER_HEADING_CHARS} characters."
        ));
    } else {
        raw_heading
    };

    let clean_body = clean_multiline_input(body);
    if clean_body.is_empty() || clean_body.chars().count() > MAX_NEWSLETTER_BODY_CHARS {
        return Err(format!(
            "Message must be between 1 and {MAX_NEWSLETTER_BODY_CHARS} characters."
        ));
    }

    let trimmed_url = target_url.map(str::trim).filter(|s| !s.is_empty());
    let clean_url = match trimmed_url {
        Some(raw) => Some(sanitize_target_url(Some(raw)).ok_or_else(|| {
            "Destination link must be an internal path starting with '/'.".to_string()
        })?),
        None => None,
    };

    let clean_label = action_label
        .map(clean_single_line_input)
        .filter(|s| !s.is_empty());
    if let Some(ref label) = clean_label {
        if label.chars().count() > MAX_NEWSLETTER_ACTION_LABEL_CHARS {
            return Err(format!(
                "Button label must be at most {MAX_NEWSLETTER_ACTION_LABEL_CHARS} characters."
            ));
        }
        if clean_url.is_none() {
            return Err(
                "Add a destination link starting with '/' when setting a button label.".to_string(),
            );
        }
    }

    Ok(ValidatedNewsletter {
        subject: clean_subject,
        heading: clean_heading,
        body: clean_body,
        action_label: clean_label,
        target_url: clean_url,
    })
}

/// Privacy-preserving network prefix: `/24` for IPv4 (including IPv4-mapped IPv6), `/48` for IPv6.
#[cfg(any(feature = "server", test))]
pub fn ip_network_prefix(ip: std::net::IpAddr) -> String {
    match ip {
        std::net::IpAddr::V4(v4) => {
            let [a, b, c, _] = v4.octets();
            format!("{a}.{b}.{c}.0/24")
        }
        std::net::IpAddr::V6(v6) => {
            if let Some(v4) = v6.to_ipv4_mapped() {
                let [a, b, c, _] = v4.octets();
                return format!("{a}.{b}.{c}.0/24");
            }
            let s = v6.segments();
            format!("{:x}:{:x}:{:x}::/48", s[0], s[1], s[2])
        }
    }
}

/// Normalize a proxy geo-country header (e.g. `CF-IPCountry`, `X-AppEngine-Country`),
/// ignoring placeholder values like `XX`, `ZZ`, or non-alphabetic codes like `T1` (Tor).
#[cfg(any(feature = "server", test))]
pub fn normalize_country_code(raw: Option<&str>) -> Option<String> {
    let code = raw?.trim().to_ascii_uppercase();
    if code.len() == 2
        && code.bytes().all(|b| b.is_ascii_uppercase())
        && !matches!(code.as_str(), "XX" | "ZZ")
    {
        Some(code)
    } else {
        None
    }
}

/// Extract a coarse, human-readable browser + OS family from `User-Agent`.
#[cfg(any(feature = "server", test))]
pub fn parse_device_family(user_agent: Option<&str>) -> String {
    let ua = user_agent.unwrap_or("").trim();
    if ua.is_empty() {
        return "Unknown device".into();
    }
    let lower = ua.to_ascii_lowercase();
    let browser = if lower.contains("edg/")
        || lower.contains("edge/")
        || lower.contains("edgios/")
        || lower.contains("edga/")
    {
        "Edge"
    } else if lower.contains("firefox/") || lower.contains("fxios/") {
        "Firefox"
    } else if lower.contains("chrome/") || lower.contains("crios/") {
        "Chrome"
    } else if lower.contains("safari/") {
        "Safari"
    } else {
        "Browser"
    };
    let os = if lower.contains("iphone")
        || lower.contains("ipad")
        || lower.contains("cpu os ")
        || lower.contains("crios/")
        || lower.contains("fxios/")
        || lower.contains("edgios/")
    {
        "iOS"
    } else if lower.contains("android") {
        "Android"
    } else if lower.contains("mac os x") || lower.contains("macintosh") {
        "macOS"
    } else if lower.contains("windows") {
        "Windows"
    } else if lower.contains("linux") {
        "Linux"
    } else {
        return browser.into();
    };
    format!("{browser} on {os}")
}

/// Only allow internal relative paths starting with `/` and never `//`, `/\`, or control chars.
pub fn sanitize_target_url(raw: Option<&str>) -> Option<String> {
    let trimmed = raw?.trim();
    if trimmed.starts_with('/')
        && !trimmed.starts_with("//")
        && !trimmed.starts_with("/\\")
        && !trimmed.chars().any(|c| c.is_control())
    {
        Some(trimmed.to_string())
    } else {
        None
    }
}

/// Truncate text cleanly at `max_chars` characters, appending `…` when clipped.
#[cfg(any(feature = "server", test))]
pub fn truncate_chars(text: &str, max_chars: usize) -> String {
    let trimmed = text.trim();
    if max_chars == 0 {
        return String::new();
    }
    let count = trimmed.chars().count();
    if count <= max_chars {
        trimmed.to_string()
    } else if max_chars == 1 {
        "…".to_string()
    } else {
        let mut out: String = trimmed.chars().take(max_chars - 1).collect();
        out.push('…');
        out
    }
}

/// Format a compact relative timestamp like "Just now", "5m ago", "2h ago", "3d ago", or "Dec 26".
pub fn format_relative_time(created_at: DateTime<Utc>, now: DateTime<Utc>) -> String {
    let secs = (now - created_at).num_seconds().max(0);
    if secs < 60 {
        "Just now".into()
    } else if secs < 3600 {
        format!("{}m ago", secs / 60)
    } else if secs < 86_400 {
        format!("{}h ago", secs / 3600)
    } else if secs < 7 * 86_400 {
        format!("{}d ago", secs / 86_400)
    } else {
        created_at.format("%b %-d").to_string()
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use chrono::Duration;

    #[test]
    fn sanitize_target_url_allows_only_internal_paths() {
        assert_eq!(
            sanitize_target_url(Some("/recipes/abc")),
            Some("/recipes/abc".into())
        );
        assert_eq!(sanitize_target_url(Some("https://evil.test")), None);
        assert_eq!(sanitize_target_url(Some("//evil.test/path")), None);
        assert_eq!(sanitize_target_url(Some("/\\evil.test/path")), None);
        assert_eq!(sanitize_target_url(Some("/recipes/abc\r\nfoo")), None);
        assert_eq!(sanitize_target_url(Some("/recipes/\0abc")), None);
        assert_eq!(sanitize_target_url(Some("  ")), None);
        assert_eq!(sanitize_target_url(None), None);
    }

    #[test]
    fn truncate_chars_preserves_utf8_boundaries() {
        assert_eq!(truncate_chars("  hello  ", 10), "hello");
        assert_eq!(truncate_chars("abcdef", 4), "abc…");
        assert_eq!(truncate_chars("🍳🔥🍲🥗", 3), "🍳🔥…");
    }

    #[test]
    fn preferences_gate_optional_kinds_but_keep_security_and_welcome_always_on() {
        let off = NotificationPreferences {
            in_app_recipe_comments: false,
            in_app_recipe_forks: false,
            in_app_likes: false,
            in_app_achievements: false,
            in_app_app_updates: false,
            ..Default::default()
        };
        assert!(NotificationKind::Welcome.is_in_app_enabled(&off));
        assert!(NotificationKind::UnfamiliarSignIn.is_in_app_enabled(&off));
        assert!(NotificationKind::ModerationNotice.is_in_app_enabled(&off));
        assert!(!NotificationKind::RecipeComment.is_in_app_enabled(&off));
        assert!(!NotificationKind::CommentReply.is_in_app_enabled(&off));
        assert!(!NotificationKind::CookingAttempt.is_in_app_enabled(&off));
        assert!(!NotificationKind::RecipeFork.is_in_app_enabled(&off));
        assert!(!NotificationKind::RecipeLike.is_in_app_enabled(&off));
        assert!(!NotificationKind::CommentLike.is_in_app_enabled(&off));
        assert!(!NotificationKind::AchievementUnlocked.is_in_app_enabled(&off));
        assert!(!NotificationKind::AppUpdate.is_in_app_enabled(&off));
    }

    #[test]
    fn format_relative_time_formats_buckets() {
        let now = Utc::now();
        assert_eq!(
            format_relative_time(now - Duration::seconds(15), now),
            "Just now"
        );
        assert_eq!(
            format_relative_time(now - Duration::minutes(7), now),
            "7m ago"
        );
        assert_eq!(
            format_relative_time(now - Duration::hours(3), now),
            "3h ago"
        );
        assert_eq!(format_relative_time(now - Duration::days(2), now), "2d ago");
    }

    #[test]
    fn ip_network_prefix_masks_v4_to_24_and_v6_to_48() {
        use std::net::IpAddr;
        assert_eq!(
            ip_network_prefix("203.0.113.42".parse::<IpAddr>().unwrap()),
            "203.0.113.0/24"
        );
        assert_eq!(
            ip_network_prefix("::ffff:198.51.100.77".parse::<IpAddr>().unwrap()),
            "198.51.100.0/24"
        );
        assert_eq!(
            ip_network_prefix("2001:db8:abcd:1234::1".parse::<IpAddr>().unwrap()),
            "2001:db8:abcd::/48"
        );
    }

    #[test]
    fn normalize_country_code_filters_placeholders_and_invalid_values() {
        assert_eq!(normalize_country_code(Some("ca")), Some("CA".into()));
        assert_eq!(normalize_country_code(Some("  US  ")), Some("US".into()));
        assert_eq!(normalize_country_code(Some("XX")), None);
        assert_eq!(normalize_country_code(Some("ZZ")), None);
        assert_eq!(normalize_country_code(Some("T1")), None);
        assert_eq!(normalize_country_code(Some("USA")), None);
        assert_eq!(normalize_country_code(Some("12")), None);
        assert_eq!(normalize_country_code(None), None);
    }

    #[test]
    fn parse_device_family_extracts_coarse_browser_and_os() {
        assert_eq!(
            parse_device_family(Some(
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36"
            )),
            "Chrome on macOS"
        );
        assert_eq!(
            parse_device_family(Some(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0"
            )),
            "Edge on Windows"
        );
        assert_eq!(
            parse_device_family(Some(
                "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Version/17.5 Mobile/15E148 Safari/604.1"
            )),
            "Safari on iOS"
        );
        assert_eq!(
            parse_device_family(Some(
                "Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0"
            )),
            "Firefox on Linux"
        );
        assert_eq!(
            parse_device_family(Some(
                "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 EdgiOS/126.0.0.0"
            )),
            "Edge on iOS"
        );
        assert_eq!(
            parse_device_family(Some(
                "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36 EdgA/126.0.0.0"
            )),
            "Edge on Android"
        );
        assert_eq!(parse_device_family(Some("axios/1.7.2")), "Browser");
        assert_eq!(parse_device_family(None), "Unknown device");
        assert_eq!(parse_device_family(Some("   ")), "Unknown device");
    }

    #[test]
    fn validate_announcement_input_enforces_bounds_and_internal_url() {
        assert_eq!(
            validate_announcement_input("  Hello  ", "  World  ", Some("  /about  ")),
            Ok(ValidatedAnnouncement {
                title: "Hello".into(),
                body: "World".into(),
                target_url: Some("/about".into()),
            })
        );
        assert_eq!(
            validate_announcement_input("Hello", "World", Some("   ")),
            Ok(ValidatedAnnouncement {
                title: "Hello".into(),
                body: "World".into(),
                target_url: None,
            })
        );
        assert!(validate_announcement_input("   ", "World", None).is_err());
        assert!(validate_announcement_input("Hello", "", None).is_err());
        assert!(
            validate_announcement_input("Hello", "World", Some("https://evil.example")).is_err()
        );
    }

    #[test]
    fn validate_newsletter_input_validates_fields_and_cta_pairing() {
        // Heading defaults to subject when omitted/blank; single-line inputs strip CR/LF;
        // multiline body normalizes CRLF and strips NUL/non-whitespace control chars.
        assert_eq!(
            validate_newsletter_input(
                "  Winter\r\nPicks  ",
                Some("   "),
                "  Paragraph one.\r\n\r\nParagraph\0 two.  ",
                Some("  Browse recipes  "),
                Some("  /explore  "),
            ),
            Ok(ValidatedNewsletter {
                subject: "Winter Picks".into(),
                heading: "Winter Picks".into(),
                body: "Paragraph one.\n\nParagraph two.".into(),
                action_label: Some("Browse recipes".into()),
                target_url: Some("/explore".into()),
            })
        );
        // Destination link without an explicit button label is allowed (falls back to default CTA).
        assert_eq!(
            validate_newsletter_input("Winter Picks", None, "Hello cooks!", None, Some("/explore"),),
            Ok(ValidatedNewsletter {
                subject: "Winter Picks".into(),
                heading: "Winter Picks".into(),
                body: "Hello cooks!".into(),
                action_label: None,
                target_url: Some("/explore".into()),
            })
        );
        // Button label without a destination URL is rejected.
        assert!(validate_newsletter_input(
            "Winter Picks",
            None,
            "Hello cooks!",
            Some("Click here"),
            None,
        )
        .is_err());
        // External URL is rejected.
        assert!(validate_newsletter_input(
            "Winter Picks",
            None,
            "Hello cooks!",
            None,
            Some("https://evil.example"),
        )
        .is_err());
        // Blank subject or body is rejected.
        assert!(validate_newsletter_input("   ", None, "Hello", None, None).is_err());
        assert!(validate_newsletter_input("Subject", None, "   ", None, None).is_err());
        // Max-length boundaries are enforced on subject, heading, body, and button label.
        let long_subject = "a".repeat(MAX_NEWSLETTER_SUBJECT_CHARS + 1);
        let long_heading = "b".repeat(MAX_NEWSLETTER_HEADING_CHARS + 1);
        let long_body = "c".repeat(MAX_NEWSLETTER_BODY_CHARS + 1);
        let long_label = "d".repeat(MAX_NEWSLETTER_ACTION_LABEL_CHARS + 1);
        assert!(validate_newsletter_input(&long_subject, None, "Body", None, None).is_err());
        assert!(
            validate_newsletter_input("Subject", Some(&long_heading), "Body", None, None).is_err()
        );
        assert!(validate_newsletter_input("Subject", None, &long_body, None, None).is_err());
        assert!(validate_newsletter_input(
            "Subject",
            None,
            "Body",
            Some(&long_label),
            Some("/explore"),
        )
        .is_err());
    }
}

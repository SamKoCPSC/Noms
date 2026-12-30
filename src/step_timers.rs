//! Step timers: duration formatting, text detection, publish validation, and
//! active countdown state.
use crate::types::{
    RecipeStep, StepTimer, MAX_STEP_TIMERS, MAX_STEP_TIMER_LABEL_CHARS, MAX_STEP_TIMER_SECONDS,
};
use std::collections::HashSet;

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct DetectedTimer {
    pub duration_seconds: u32,
    pub max_duration_seconds: Option<u32>,
}

pub(crate) fn format_duration(seconds: u32) -> String {
    if seconds == 0 {
        return "0 sec".into();
    }
    let hours = seconds / 3600;
    let minutes = (seconds % 3600) / 60;
    let secs = seconds % 60;
    let mut parts = Vec::with_capacity(3);
    if hours > 0 {
        parts.push(format!("{hours} hr"));
    }
    if minutes > 0 {
        parts.push(format!("{minutes} min"));
    }
    if secs > 0 {
        parts.push(format!("{secs} sec"));
    }
    parts.join(" ")
}

pub(crate) fn format_timer_range(min_seconds: u32, max_seconds: Option<u32>) -> String {
    let Some(max) = max_seconds.filter(|&max| max > min_seconds) else {
        return format_duration(min_seconds);
    };
    if min_seconds >= 3600 && min_seconds.is_multiple_of(3600) && max.is_multiple_of(3600) {
        return format!("{}–{} hr", min_seconds / 3600, max / 3600);
    }
    if (60..3600).contains(&min_seconds)
        && (60..3600).contains(&max)
        && min_seconds.is_multiple_of(60)
        && max.is_multiple_of(60)
    {
        return format!("{}–{} min", min_seconds / 60, max / 60);
    }
    if min_seconds < 60 && max < 60 {
        return format!("{min_seconds}–{max} sec");
    }
    format!("{}–{}", format_duration(min_seconds), format_duration(max))
}

fn format_labeled_range(label: &str, min_seconds: u32, max_seconds: Option<u32>) -> String {
    let range = format_timer_range(min_seconds, max_seconds);
    let label = label.trim();
    if label.is_empty() {
        range
    } else {
        format!("{label} · {range}")
    }
}

pub(crate) fn format_timer_badge(timer: &StepTimer) -> String {
    format_labeled_range(
        &timer.label,
        timer.duration_seconds,
        timer.max_duration_seconds,
    )
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
enum TimeUnit {
    Seconds = 1,
    Minutes = 60,
    Hours = 3600,
}

impl TimeUnit {
    fn parse(word: &str, attached: bool) -> Option<Self> {
        match word {
            "hr" | "hrs" | "hour" | "hours" => Some(Self::Hours),
            "h" if attached => Some(Self::Hours),
            "min" | "mins" | "minute" | "minutes" => Some(Self::Minutes),
            "m" if attached => Some(Self::Minutes),
            "sec" | "secs" | "second" | "seconds" => Some(Self::Seconds),
            "s" if attached => Some(Self::Seconds),
            _ => None,
        }
    }

    fn seconds(self, amount: f64) -> Option<u32> {
        let secs = (amount * f64::from(self as u32)).round();
        if !secs.is_finite() || secs <= 0.0 || secs > f64::from(MAX_STEP_TIMER_SECONDS) {
            return None;
        }
        Some(secs as u32)
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum NumberKind {
    Integer,
    Decimal,
    Fraction,
}

#[derive(Debug)]
enum Token {
    Number {
        value: f64,
        kind: NumberKind,
        end: usize,
    },
    Word {
        lower: String,
        start: usize,
    },
    Dash,
    Comma,
    Other,
}

fn parse_number_cluster(slice: &str, end: usize) -> Token {
    if slice.contains(':') {
        return Token::Other;
    }
    if let Some((num_s, den_s)) = slice.split_once('/') {
        if !slice.contains('.')
            && !num_s.is_empty()
            && !den_s.is_empty()
            && num_s.bytes().all(|b| b.is_ascii_digit())
            && den_s.bytes().all(|b| b.is_ascii_digit())
        {
            if let (Ok(num), Ok(den)) = (num_s.parse::<u32>(), den_s.parse::<u32>()) {
                if num > 0 && den > 0 {
                    return Token::Number {
                        value: f64::from(num) / f64::from(den),
                        kind: NumberKind::Fraction,
                        end,
                    };
                }
            }
        }
        return Token::Other;
    }
    if let Some((whole_s, frac_s)) = slice.split_once('.') {
        if !whole_s.is_empty()
            && !frac_s.is_empty()
            && whole_s.bytes().all(|b| b.is_ascii_digit())
            && frac_s.bytes().all(|b| b.is_ascii_digit())
        {
            if let Ok(value) = slice.parse::<f64>() {
                if value.is_finite() {
                    return Token::Number {
                        value,
                        kind: NumberKind::Decimal,
                        end,
                    };
                }
            }
        }
        return Token::Other;
    }
    if let Ok(value) = slice.parse::<u32>() {
        Token::Number {
            value: f64::from(value),
            kind: NumberKind::Integer,
            end,
        }
    } else {
        Token::Other
    }
}

fn tokenize(text: &str) -> Vec<Token> {
    let mut tokens = Vec::new();
    let mut chars = text.char_indices().peekable();
    while let Some(&(start, ch)) = chars.peek() {
        if ch.is_whitespace() {
            chars.next();
            continue;
        }
        if ch.is_ascii_digit() {
            let mut end = start + ch.len_utf8();
            chars.next();
            while let Some(&(idx, next)) = chars.peek() {
                if next.is_ascii_digit() || matches!(next, '/' | ':') {
                    end = idx + next.len_utf8();
                    chars.next();
                } else if next == '.' {
                    // Only include '.' inside a numeric cluster if followed by another
                    // digit or numeric separator (so sentence-ending "10." stays clean).
                    let rest = &text[idx + 1..];
                    if rest
                        .chars()
                        .next()
                        .is_some_and(|c| c.is_ascii_digit() || matches!(c, '.' | '/' | ':'))
                    {
                        end = idx + 1;
                        chars.next();
                    } else {
                        break;
                    }
                } else {
                    break;
                }
            }
            tokens.push(parse_number_cluster(&text[start..end], end));
        } else if matches!(ch, '.' | '/' | ':') {
            chars.next();
            // Suppress numbers immediately attached to leading '.', '/', or ':' (e.g. ".5", ":30").
            while let Some(&(_, next)) = chars.peek() {
                if next.is_ascii_digit() || matches!(next, '.' | '/' | ':') {
                    chars.next();
                } else {
                    break;
                }
            }
            tokens.push(Token::Other);
        } else if ch.is_ascii_alphabetic() {
            let mut end = start + ch.len_utf8();
            chars.next();
            while let Some(&(idx, next)) = chars.peek() {
                if next.is_ascii_alphabetic() {
                    end = idx + next.len_utf8();
                    chars.next();
                } else {
                    break;
                }
            }
            tokens.push(Token::Word {
                lower: text[start..end].to_ascii_lowercase(),
                start,
            });
        } else if matches!(ch, '-' | '–' | '—') {
            chars.next();
            tokens.push(Token::Dash);
        } else if ch == ',' {
            chars.next();
            tokens.push(Token::Comma);
        } else {
            chars.next();
            tokens.push(Token::Other);
        }
    }
    tokens
}

fn is_range_connector(token: &Token) -> bool {
    matches!(token, Token::Dash) || matches!(token, Token::Word { lower, .. } if lower == "to")
}

fn parse_amount(tokens: &[Token], idx: usize) -> Option<(f64, usize)> {
    let Token::Number { value, kind, .. } = tokens.get(idx)? else {
        return None;
    };
    if *kind == NumberKind::Integer {
        if let Some(Token::Number {
            value: frac,
            kind: NumberKind::Fraction,
            ..
        }) = tokens.get(idx + 1)
        {
            return Some((*value + *frac, idx + 1));
        }
    }
    Some((*value, idx))
}

fn unit_after(tokens: &[Token], num_idx: usize) -> Option<(TimeUnit, usize)> {
    let Token::Number { end: num_end, .. } = tokens.get(num_idx)? else {
        return None;
    };
    let Token::Word { lower, start } = tokens.get(num_idx + 1)? else {
        return None;
    };
    let unit = TimeUnit::parse(lower, *start == *num_end)?;
    Some((unit, num_idx + 1))
}

fn parse_compound(tokens: &[Token], start_idx: usize) -> Option<(u32, usize)> {
    let (amount, amount_end) = parse_amount(tokens, start_idx)?;
    let (mut last_unit, mut idx) = unit_after(tokens, amount_end)?;
    let mut total = last_unit.seconds(amount)?;
    loop {
        let mut next = idx + 1;
        if matches!(tokens.get(next), Some(Token::Comma)) {
            next += 1;
        }
        if matches!(tokens.get(next), Some(Token::Word { lower, .. }) if lower == "and") {
            next += 1;
        }
        let Some((part, part_end)) = parse_amount(tokens, next) else {
            break;
        };
        let Some((unit, unit_idx)) = unit_after(tokens, part_end) else {
            break;
        };
        if unit >= last_unit {
            break;
        }
        total = total.checked_add(unit.seconds(part)?)?;
        last_unit = unit;
        idx = unit_idx;
    }
    Some((total, idx))
}

pub(crate) fn detect_timers(text: &str) -> Vec<DetectedTimer> {
    let tokens = tokenize(text);
    let mut found = Vec::new();
    let mut seen = HashSet::new();
    let mut push = |min_s: u32, max_s: Option<u32>| {
        if found.len() >= MAX_STEP_TIMERS {
            return;
        }
        let valid = match max_s {
            Some(max) => min_s > 0 && max > min_s && max <= MAX_STEP_TIMER_SECONDS,
            None => min_s > 0 && min_s <= MAX_STEP_TIMER_SECONDS,
        };
        if valid && seen.insert((min_s, max_s)) {
            found.push(DetectedTimer {
                duration_seconds: min_s,
                max_duration_seconds: max_s,
            });
        }
    };

    let mut i = 0;
    while i < tokens.len() {
        let Some((first_num, first_num_end)) = parse_amount(&tokens, i) else {
            i += 1;
            continue;
        };

        // Case 1: "<n1> (-|to) <n2> <unit>" (e.g. "15–20 minutes", "1.5–2 hours", "1 1/2 to 2 hours").
        if tokens
            .get(first_num_end + 1)
            .is_some_and(is_range_connector)
        {
            if let Some((second_num, second_num_end)) = parse_amount(&tokens, first_num_end + 2) {
                if let Some((unit, end_idx)) = unit_after(&tokens, second_num_end) {
                    if let (Some(min_s), Some(max_s)) =
                        (unit.seconds(first_num), unit.seconds(second_num))
                    {
                        push(min_s, Some(max_s));
                    }
                    i = end_idx + 1;
                    continue;
                }
            }
        }

        // Case 2: "<compound1> [(-|to) <compound2>]" (e.g. "45 min–1 hr", "1 hr 30 min", "1.5 hours").
        if let Some((min_s, first_end_idx)) = parse_compound(&tokens, i) {
            if tokens
                .get(first_end_idx + 1)
                .is_some_and(is_range_connector)
            {
                if let Some((max_s, second_end_idx)) = parse_compound(&tokens, first_end_idx + 2) {
                    push(min_s, Some(max_s));
                    i = second_end_idx + 1;
                    continue;
                }
            }
            push(min_s, None);
            i = first_end_idx + 1;
            continue;
        }

        i = first_num_end + 1;
    }

    found
}

#[cfg_attr(not(feature = "server"), allow(dead_code))]
pub(crate) fn valid_timers(steps: &[RecipeStep]) -> bool {
    let mut ids = HashSet::new();
    for item in crate::recipe_flow::numbered_steps(steps) {
        let step = item.step;
        if step.timers.len() > MAX_STEP_TIMERS {
            return false;
        }
        for timer in &step.timers {
            if timer.id.0.is_nil()
                || !ids.insert(timer.id)
                || timer.label.chars().count() > MAX_STEP_TIMER_LABEL_CHARS
                || timer.duration_seconds > MAX_STEP_TIMER_SECONDS
                || timer
                    .max_duration_seconds
                    .is_some_and(|max| max > MAX_STEP_TIMER_SECONDS)
            {
                return false;
            }
        }
    }
    true
}

pub(crate) fn publish_error(steps: &[RecipeStep]) -> Option<String> {
    for item in crate::recipe_flow::numbered_steps(steps) {
        if item.step.timers.len() > MAX_STEP_TIMERS {
            return Some(format!(
                "Check the timers for step {}. A step can have at most {} timers.",
                item.label, MAX_STEP_TIMERS
            ));
        }
        for timer in &item.step.timers {
            if timer.duration_seconds == 0 {
                return Some(format!(
                    "Check the timers for step {}. Enter a duration greater than zero.",
                    item.label
                ));
            }
            if timer.duration_seconds > MAX_STEP_TIMER_SECONDS
                || timer
                    .max_duration_seconds
                    .is_some_and(|max| max > MAX_STEP_TIMER_SECONDS)
            {
                return Some(format!(
                    "Check the timers for step {}. Timers cannot exceed 24 hours.",
                    item.label
                ));
            }
            if timer
                .max_duration_seconds
                .is_some_and(|max| max <= timer.duration_seconds)
            {
                return Some(format!(
                    "Check the timers for step {}. The maximum time must be greater than the minimum.",
                    item.label
                ));
            }
        }
    }
    None
}

#[derive(Debug, Clone, PartialEq, Eq, Hash, serde::Serialize, serde::Deserialize)]
pub(crate) struct TimerKey {
    pub recipe_id: uuid::Uuid,
    pub step_id: crate::types::RecipeNodeId,
    pub timer_id: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct ReaderTimer {
    pub key: TimerKey,
    pub duration_seconds: u32,
    pub max_duration_seconds: Option<u32>,
    pub label: String,
    pub detected: bool,
}

impl ReaderTimer {
    pub(crate) fn badge(&self) -> String {
        format_labeled_range(
            &self.label,
            self.duration_seconds,
            self.max_duration_seconds,
        )
    }
}

const MAX_ACTIVE_TIMERS: usize = 20;
const ONE_MINUTE_MS: i64 = 60_000;

pub(crate) fn step_timers_for_reader(recipe_id: uuid::Uuid, step: &RecipeStep) -> Vec<ReaderTimer> {
    if !step.timers.is_empty() {
        return step
            .timers
            .iter()
            .filter(|timer| timer.duration_seconds > 0)
            .map(|timer| ReaderTimer {
                key: TimerKey {
                    recipe_id,
                    step_id: step.id,
                    timer_id: timer.id.0.to_string(),
                },
                duration_seconds: timer.duration_seconds,
                max_duration_seconds: timer
                    .max_duration_seconds
                    .filter(|&max| max > timer.duration_seconds),
                label: timer.label.trim().to_string(),
                detected: false,
            })
            .collect();
    }
    detect_timers(&step.text)
        .into_iter()
        .enumerate()
        .map(|(idx, detected)| ReaderTimer {
            key: TimerKey {
                recipe_id,
                step_id: step.id,
                timer_id: format!(
                    "detected:{idx}:{}:{}",
                    detected.duration_seconds,
                    detected.max_duration_seconds.unwrap_or(0)
                ),
            },
            duration_seconds: detected.duration_seconds,
            max_duration_seconds: detected.max_duration_seconds,
            label: String::new(),
            detected: true,
        })
        .collect()
}

pub(crate) fn format_countdown(ms: i64) -> String {
    let total_secs = (ms.max(0) + 999) / 1000;
    let hours = total_secs / 3600;
    let minutes = (total_secs % 3600) / 60;
    let seconds = total_secs % 60;
    if hours > 0 {
        format!("{hours}:{minutes:02}:{seconds:02}")
    } else {
        format!("{minutes}:{seconds:02}")
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum TimerPhase {
    Running,
    CheckNow,
    Paused,
    Finished,
}

impl TimerPhase {
    pub(crate) fn as_str(self) -> &'static str {
        match self {
            Self::Running => "running",
            Self::CheckNow => "check_now",
            Self::Paused => "paused",
            Self::Finished => "finished",
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum AlertKind {
    CheckNow,
    Finished,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct TimerAlert {
    pub key: TimerKey,
    pub kind: AlertKind,
    pub title: String,
    pub body: String,
}

#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub(crate) enum ActiveTimerState {
    Running {
        lower_end_ms: i64,
        upper_end_ms: Option<i64>,
        check_announced: bool,
    },
    Paused {
        remaining_lower_ms: i64,
        remaining_upper_ms: Option<i64>,
        check_announced: bool,
    },
    Finished {
        finished_at_ms: i64,
    },
}

#[derive(Debug, Clone, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
pub(crate) struct ActiveTimer {
    pub key: TimerKey,
    pub recipe_title: String,
    pub step_label: String,
    pub label: String,
    pub duration_seconds: u32,
    pub max_duration_seconds: Option<u32>,
    pub state: ActiveTimerState,
}

impl ActiveTimer {
    pub(crate) fn display_title(&self) -> String {
        let label = self.label.trim();
        if label.is_empty() {
            format!(
                "{} · {}",
                self.step_label,
                format_timer_range(self.duration_seconds, self.max_duration_seconds)
            )
        } else {
            format!("{} · {label}", self.step_label)
        }
    }

    pub(crate) fn phase(&self, now_ms: i64) -> TimerPhase {
        match self.state {
            ActiveTimerState::Running {
                lower_end_ms,
                upper_end_ms,
                check_announced,
            } => {
                let final_end = upper_end_ms.unwrap_or(lower_end_ms);
                if now_ms >= final_end {
                    TimerPhase::Finished
                } else if upper_end_ms.is_some() && (check_announced || now_ms >= lower_end_ms) {
                    TimerPhase::CheckNow
                } else {
                    TimerPhase::Running
                }
            }
            ActiveTimerState::Paused { .. } => TimerPhase::Paused,
            ActiveTimerState::Finished { .. } => TimerPhase::Finished,
        }
    }

    pub(crate) fn remaining_ms(&self, now_ms: i64) -> i64 {
        match self.state {
            ActiveTimerState::Running {
                lower_end_ms,
                upper_end_ms,
                check_announced,
            } => {
                if let Some(upper) = upper_end_ms {
                    if check_announced || now_ms >= lower_end_ms {
                        return (upper - now_ms).max(0);
                    }
                }
                (lower_end_ms - now_ms).max(0)
            }
            ActiveTimerState::Paused {
                remaining_lower_ms,
                remaining_upper_ms,
                check_announced,
            } => {
                if check_announced {
                    if let Some(upper) = remaining_upper_ms {
                        return upper.max(0);
                    }
                }
                remaining_lower_ms.max(0)
            }
            ActiveTimerState::Finished { .. } => 0,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct StartTimer {
    pub key: TimerKey,
    pub recipe_title: String,
    pub step_label: String,
    pub label: String,
    pub duration_seconds: u32,
    pub max_duration_seconds: Option<u32>,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, serde::Serialize, serde::Deserialize)]
pub(crate) struct ActiveTimerStore {
    pub timers: Vec<ActiveTimer>,
    #[serde(default)]
    pub muted: bool,
    #[serde(default)]
    pub notifications_enabled: bool,
}

impl ActiveTimerStore {
    pub(crate) fn start(&mut self, request: StartTimer, now_ms: i64) {
        if request.duration_seconds == 0 {
            return;
        }
        let lower_ms = i64::from(request.duration_seconds) * 1000;
        let max_duration_seconds = request
            .max_duration_seconds
            .filter(|&max| max > request.duration_seconds);
        let upper_end_ms =
            max_duration_seconds.map(|max| now_ms.saturating_add(i64::from(max) * 1000));
        let timer = ActiveTimer {
            key: request.key.clone(),
            recipe_title: request.recipe_title,
            step_label: request.step_label,
            label: request.label,
            duration_seconds: request.duration_seconds,
            max_duration_seconds,
            state: ActiveTimerState::Running {
                lower_end_ms: now_ms.saturating_add(lower_ms),
                upper_end_ms,
                check_announced: false,
            },
        };
        if let Some(existing) = self.timers.iter_mut().find(|item| item.key == request.key) {
            *existing = timer;
            return;
        }
        if self.timers.len() >= MAX_ACTIVE_TIMERS {
            self.timers.remove(0);
        }
        self.timers.push(timer);
    }

    pub(crate) fn pause(&mut self, key: &TimerKey, now_ms: i64) {
        let Some(timer) = self.timers.iter_mut().find(|item| &item.key == key) else {
            return;
        };
        if let ActiveTimerState::Running {
            lower_end_ms,
            upper_end_ms,
            check_announced,
        } = timer.state
        {
            let in_upper = upper_end_ms.is_some() && (check_announced || now_ms >= lower_end_ms);
            timer.state = ActiveTimerState::Paused {
                remaining_lower_ms: (lower_end_ms - now_ms).max(0),
                remaining_upper_ms: upper_end_ms.map(|upper| (upper - now_ms).max(0)),
                check_announced: in_upper,
            };
        }
    }

    pub(crate) fn resume(&mut self, key: &TimerKey, now_ms: i64) {
        let Some(timer) = self.timers.iter_mut().find(|item| &item.key == key) else {
            return;
        };
        if let ActiveTimerState::Paused {
            remaining_lower_ms,
            remaining_upper_ms,
            check_announced,
        } = timer.state
        {
            let lower_end_ms = now_ms.saturating_add(remaining_lower_ms.max(0));
            let upper_end_ms = remaining_upper_ms.map(|rem| now_ms.saturating_add(rem.max(0)));
            timer.state = ActiveTimerState::Running {
                lower_end_ms,
                upper_end_ms,
                check_announced,
            };
        }
    }

    pub(crate) fn add_minute(&mut self, key: &TimerKey, now_ms: i64) {
        let Some(timer) = self.timers.iter_mut().find(|item| &item.key == key) else {
            return;
        };
        match &mut timer.state {
            ActiveTimerState::Running {
                lower_end_ms,
                upper_end_ms,
                check_announced,
            } => {
                if now_ms >= upper_end_ms.unwrap_or(*lower_end_ms) {
                    timer.state = ActiveTimerState::Running {
                        lower_end_ms: now_ms.saturating_add(ONE_MINUTE_MS),
                        upper_end_ms: None,
                        check_announced: false,
                    };
                } else if let Some(upper) = upper_end_ms {
                    if *check_announced || now_ms >= *lower_end_ms {
                        *upper = upper.saturating_add(ONE_MINUTE_MS);
                        *check_announced = true;
                    } else {
                        *lower_end_ms = lower_end_ms.saturating_add(ONE_MINUTE_MS);
                        *upper = upper.saturating_add(ONE_MINUTE_MS);
                    }
                } else {
                    *lower_end_ms = lower_end_ms.saturating_add(ONE_MINUTE_MS);
                }
            }
            ActiveTimerState::Paused {
                remaining_lower_ms,
                remaining_upper_ms,
                check_announced,
            } => {
                if let Some(upper) = remaining_upper_ms {
                    if *check_announced {
                        *upper = upper.saturating_add(ONE_MINUTE_MS);
                    } else {
                        *remaining_lower_ms = remaining_lower_ms.saturating_add(ONE_MINUTE_MS);
                        *upper = upper.saturating_add(ONE_MINUTE_MS);
                    }
                } else {
                    *remaining_lower_ms = remaining_lower_ms.saturating_add(ONE_MINUTE_MS);
                }
            }
            ActiveTimerState::Finished { .. } => {
                timer.state = ActiveTimerState::Running {
                    lower_end_ms: now_ms.saturating_add(ONE_MINUTE_MS),
                    upper_end_ms: None,
                    check_announced: false,
                };
            }
        }
    }

    pub(crate) fn reset(&mut self, key: &TimerKey) {
        let Some(timer) = self.timers.iter_mut().find(|item| &item.key == key) else {
            return;
        };
        timer.state = ActiveTimerState::Paused {
            remaining_lower_ms: i64::from(timer.duration_seconds) * 1000,
            remaining_upper_ms: timer
                .max_duration_seconds
                .filter(|&max| max > timer.duration_seconds)
                .map(|max| i64::from(max) * 1000),
            check_announced: false,
        };
    }

    pub(crate) fn dismiss(&mut self, key: &TimerKey) {
        self.timers.retain(|item| &item.key != key);
    }

    #[cfg_attr(not(any(target_arch = "wasm32", test)), allow(dead_code))]
    pub(crate) fn has_running(&self) -> bool {
        self.timers
            .iter()
            .any(|item| matches!(item.state, ActiveTimerState::Running { .. }))
    }

    #[cfg_attr(not(any(target_arch = "wasm32", test)), allow(dead_code))]
    pub(crate) fn needs_tick(&self, now_ms: i64) -> bool {
        self.timers.iter().any(|timer| match timer.state {
            ActiveTimerState::Running {
                lower_end_ms,
                upper_end_ms,
                check_announced,
            } => {
                now_ms >= upper_end_ms.unwrap_or(lower_end_ms)
                    || (upper_end_ms.is_some() && !check_announced && now_ms >= lower_end_ms)
            }
            ActiveTimerState::Paused { .. } | ActiveTimerState::Finished { .. } => false,
        })
    }

    pub(crate) fn tick(&mut self, now_ms: i64) -> Vec<TimerAlert> {
        let mut alerts = Vec::new();
        for timer in &mut self.timers {
            let ActiveTimerState::Running {
                lower_end_ms,
                upper_end_ms,
                check_announced,
            } = &mut timer.state
            else {
                continue;
            };
            let final_end = upper_end_ms.unwrap_or(*lower_end_ms);
            if now_ms >= final_end {
                let title = timer.display_title();
                let body = format!("{} timer is done.", timer.recipe_title);
                let key = timer.key.clone();
                timer.state = ActiveTimerState::Finished {
                    finished_at_ms: now_ms,
                };
                alerts.push(TimerAlert {
                    key,
                    kind: AlertKind::Finished,
                    title,
                    body,
                });
            } else if let Some(upper) = *upper_end_ms {
                if now_ms >= *lower_end_ms && !*check_announced {
                    *check_announced = true;
                    let remaining_secs = ((upper - now_ms).max(0).saturating_add(999) / 1000)
                        .min(i64::from(u32::MAX)) as u32;
                    let left = format_duration(remaining_secs);
                    alerts.push(TimerAlert {
                        key: timer.key.clone(),
                        kind: AlertKind::CheckNow,
                        title: format!("Check now · {}", timer.display_title()),
                        body: format!(
                            "{}: minimum time reached ({left} remaining until maximum).",
                            timer.recipe_title
                        ),
                    });
                }
            }
        }
        alerts
    }

    pub(crate) fn to_storage_json(&self) -> String {
        serde_json::to_string(self).unwrap_or_default()
    }

    #[cfg_attr(not(any(target_arch = "wasm32", test)), allow(dead_code))]
    pub(crate) fn from_storage_json(raw: &str) -> Self {
        let mut store: Self = serde_json::from_str(raw).unwrap_or_default();
        store.timers.truncate(MAX_ACTIVE_TIMERS);
        store
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::types::{
        Allocation, RecipeEditorState, RecipeIngredient, RecipeNodeId, StepInput,
        MAX_STEP_INPUT_NOTE_CHARS, MAX_STEP_TIMERS, MAX_STEP_TIMER_LABEL_CHARS,
        MAX_STEP_TIMER_SECONDS,
    };

    fn timer(duration_seconds: u32, max_duration_seconds: Option<u32>, label: &str) -> StepTimer {
        StepTimer {
            id: RecipeNodeId::default(),
            duration_seconds,
            max_duration_seconds,
            label: label.into(),
        }
    }

    #[test]
    fn step_timer_and_input_note_serialize_compactly_and_reject_unknown_fields() {
        let bare_timer = timer(900, None, "");
        let value = serde_json::to_value(&bare_timer).unwrap();
        assert_eq!(value["duration_seconds"], 900);
        assert!(value.get("max_duration_seconds").is_none());
        assert!(value.get("label").is_none());
        let decoded: StepTimer = serde_json::from_value(value).unwrap();
        assert_eq!(decoded, bare_timer);

        let unknown = serde_json::json!({
            "id": bare_timer.id,
            "duration_seconds": 60,
            "extra": true
        });
        assert!(serde_json::from_value::<StepTimer>(unknown).is_err());

        let ing_id = RecipeNodeId::default();
        let plain = StepInput::ingredient(ing_id);
        let plain_val = serde_json::to_value(&plain).unwrap();
        assert!(plain_val.get("note").is_none());

        let noted = StepInput::Ingredient {
            id: ing_id,
            allocation: Some(Allocation::Amount { value: "75".into() }),
            note: Some("melted".into()),
        };
        let noted_val = serde_json::to_value(&noted).unwrap();
        assert_eq!(noted_val["note"], "melted");
        assert_eq!(
            serde_json::from_value::<StepInput>(noted_val).unwrap(),
            noted
        );
    }

    #[test]
    fn formats_durations_ranges_and_labeled_badges() {
        assert_eq!(format_duration(45), "45 sec");
        assert_eq!(format_duration(90), "1 min 30 sec");
        assert_eq!(format_duration(900), "15 min");
        assert_eq!(format_duration(3600), "1 hr");
        assert_eq!(format_duration(5400), "1 hr 30 min");

        assert_eq!(format_timer_range(900, None), "15 min");
        assert_eq!(format_timer_range(900, Some(1200)), "15–20 min");
        assert_eq!(format_timer_range(3600, Some(7200)), "1–2 hr");
        assert_eq!(format_timer_range(2700, Some(3600)), "45 min–1 hr");
        assert_eq!(format_timer_range(30, Some(45)), "30–45 sec");

        let unlabeled = timer(900, Some(1200), "");
        assert_eq!(format_timer_badge(&unlabeled), "15–20 min");
        let labeled = timer(900, Some(1200), "Bake");
        assert_eq!(format_timer_badge(&labeled), "Bake · 15–20 min");
    }

    #[test]
    fn detects_exact_compound_and_range_timers_while_ignoring_non_durations() {
        let detected = detect_timers("Bake at 160°C for 15–20 minutes, then rest 5 min.");
        assert_eq!(
            detected
                .iter()
                .map(|t| (t.duration_seconds, t.max_duration_seconds))
                .collect::<Vec<_>>(),
            vec![(900, Some(1200)), (300, None)]
        );

        let compound = detect_timers("Braise for 1 hr 30 min or 1 hour and 15 minutes.");
        assert_eq!(
            compound
                .iter()
                .map(|t| (t.duration_seconds, t.max_duration_seconds))
                .collect::<Vec<_>>(),
            vec![(5400, None), (4500, None)]
        );

        let mixed = detect_timers("Whisk 45 sec, chill 1 to 2 hours, repeat 45 seconds.");
        assert_eq!(
            mixed
                .iter()
                .map(|t| (t.duration_seconds, t.max_duration_seconds))
                .collect::<Vec<_>>(),
            vec![(45, None), (3600, Some(7200))]
        );

        assert!(detect_timers(
            "Heat oven to 350°F, measure 200 g butter and 500 ml milk, wait 0 min or 30 hours."
        )
        .is_empty());
    }

    #[test]
    fn validates_step_timers_and_input_notes_across_draft_and_publish() {
        let butter = RecipeIngredient {
            name: "Butter".into(),
            amount: "200".into(),
            unit: "g".into(),
            ..Default::default()
        };
        let base_editor = || RecipeEditorState {
            title: "Cake".into(),
            ingredients: vec![butter.clone()],
            instructions: vec![RecipeStep {
                text: "Melt butter and bake.".into(),
                inputs: vec![StepInput::Ingredient {
                    id: butter.id,
                    allocation: None,
                    note: Some("melted".into()),
                }],
                timers: vec![timer(900, Some(1200), "Bake")],
                ..Default::default()
            }],
            visibility: "private".into(),
            ..Default::default()
        };

        // Valid timer and note pass both Draft and Publish.
        assert!(crate::security::validate_recipe_editor(
            &base_editor(),
            crate::security::RecipeValidationMode::Draft
        )
        .is_ok());
        assert!(crate::security::validate_recipe_editor(
            &base_editor(),
            crate::security::RecipeValidationMode::Publish
        )
        .is_ok());

        // Zero duration is allowed in drafts, blocked on publish.
        let mut zero = base_editor();
        zero.instructions[0].timers = vec![timer(0, None, "Draft timer")];
        assert!(crate::security::validate_recipe_editor(
            &zero,
            crate::security::RecipeValidationMode::Draft
        )
        .is_ok());
        assert!(crate::security::validate_recipe_editor(
            &zero,
            crate::security::RecipeValidationMode::Publish
        )
        .is_err());
        assert!(publish_error(&zero.instructions).is_some());

        // Range where max <= min is allowed in drafts, blocked on publish.
        let mut bad_range = base_editor();
        bad_range.instructions[0].timers = vec![timer(600, Some(600), "Bad range")];
        assert!(crate::security::validate_recipe_editor(
            &bad_range,
            crate::security::RecipeValidationMode::Draft
        )
        .is_ok());
        assert!(crate::security::validate_recipe_editor(
            &bad_range,
            crate::security::RecipeValidationMode::Publish
        )
        .is_err());
        assert!(publish_error(&bad_range.instructions).is_some());

        // Exceeding 24h, >5 timers/step, >80 char label, duplicate/nil IDs, or >120 char note fail even in Draft.
        let mut over_max = base_editor();
        over_max.instructions[0].timers = vec![timer(MAX_STEP_TIMER_SECONDS + 1, None, "")];
        assert!(crate::security::validate_recipe_editor(
            &over_max,
            crate::security::RecipeValidationMode::Draft
        )
        .is_err());

        let mut too_many = base_editor();
        too_many.instructions[0].timers =
            (0..=MAX_STEP_TIMERS).map(|_| timer(60, None, "")).collect();
        assert!(crate::security::validate_recipe_editor(
            &too_many,
            crate::security::RecipeValidationMode::Draft
        )
        .is_err());

        let mut long_label = base_editor();
        long_label.instructions[0].timers =
            vec![timer(60, None, &"a".repeat(MAX_STEP_TIMER_LABEL_CHARS + 1))];
        assert!(crate::security::validate_recipe_editor(
            &long_label,
            crate::security::RecipeValidationMode::Draft
        )
        .is_err());

        let mut dup_id = base_editor();
        let shared = dup_id.instructions[0].timers[0].id;
        dup_id.instructions[0].timers.push(StepTimer {
            id: shared,
            duration_seconds: 120,
            max_duration_seconds: None,
            label: String::new(),
        });
        assert!(!valid_timers(&dup_id.instructions));
        assert!(crate::security::validate_recipe_editor(
            &dup_id,
            crate::security::RecipeValidationMode::Draft
        )
        .is_err());

        let mut long_note = base_editor();
        long_note.instructions[0].inputs = vec![StepInput::Ingredient {
            id: butter.id,
            allocation: None,
            note: Some("x".repeat(MAX_STEP_INPUT_NOTE_CHARS + 1)),
        }];
        assert!(crate::security::validate_recipe_editor(
            &long_note,
            crate::security::RecipeValidationMode::Draft
        )
        .is_err());

        let mut blank_note = base_editor();
        blank_note.instructions[0].inputs = vec![StepInput::Ingredient {
            id: butter.id,
            allocation: None,
            note: Some("   ".into()),
        }];
        assert!(crate::security::validate_recipe_editor(
            &blank_note,
            crate::security::RecipeValidationMode::Draft
        )
        .is_err());
    }

    #[test]
    fn renders_per_step_ingredient_notes_in_input_labels_and_written_method_labels() {
        let butter = RecipeIngredient {
            name: "Butter".into(),
            amount: "200".into(),
            unit: "g".into(),
            ..Default::default()
        };
        let vanilla = RecipeIngredient {
            name: "Vanilla".into(),
            amount: "10".into(),
            unit: "g".into(),
            ..Default::default()
        };
        let steps = vec![
            RecipeStep {
                text: "Make crust.".into(),
                inputs: vec![StepInput::Ingredient {
                    id: butter.id,
                    allocation: Some(Allocation::Amount { value: "75".into() }),
                    note: Some("melted".into()),
                }],
                ..Default::default()
            },
            RecipeStep {
                text: "Mix filling.".into(),
                inputs: vec![
                    StepInput::Ingredient {
                        id: butter.id,
                        allocation: Some(Allocation::Remaining),
                        note: Some("softened".into()),
                    },
                    StepInput::Ingredient {
                        id: vanilla.id,
                        allocation: None,
                        note: Some("room temp".into()),
                    },
                ],
                ..Default::default()
            },
            RecipeStep {
                text: "Finish.".into(),
                inputs: vec![StepInput::ingredient(vanilla.id)],
                ..Default::default()
            },
        ];
        let ingredients = vec![butter.clone(), vanilla.clone()];
        let ordered = crate::recipe_flow::numbered_steps(&steps);
        let amounts = crate::portions::display_amounts(&ingredients, &ordered, 1.0);

        let first = crate::recipe_flow::input_label(
            &steps[0].inputs[0],
            &ingredients,
            &ordered,
            1.0,
            amounts.get(&(steps[0].id, butter.id)).map(String::as_str),
        );
        assert_eq!(first, "75 g Butter · melted");

        let unallocated_noted =
            crate::recipe_flow::input_label(&steps[1].inputs[1], &ingredients, &ordered, 1.0, None);
        assert_eq!(unallocated_noted, "10 g Vanilla · room temp");

        let written = crate::portions::labels(&ingredients, &steps, 1.0);
        assert_eq!(
            written.get(&steps[0].id).map(String::as_str),
            Some("75 g Butter · melted")
        );
        assert_eq!(
            written.get(&steps[1].id).map(String::as_str),
            Some("125 g Butter · softened · 10 g Vanilla · room temp")
        );
        // Unallocated note-less links still stay out of written method labels.
        assert!(!written.contains_key(&steps[2].id));
    }

    #[test]
    fn reader_timers_prefer_structured_and_fall_back_to_detected_when_empty() {
        let recipe_id = uuid::Uuid::new_v4();
        let structured = RecipeStep {
            text: "Bake 15–20 minutes, then rest 5 min.".into(),
            timers: vec![timer(900, Some(1200), "Bake")],
            ..Default::default()
        };
        let from_structured = step_timers_for_reader(recipe_id, &structured);
        assert_eq!(from_structured.len(), 1);
        assert!(!from_structured[0].detected);
        assert_eq!(from_structured[0].label, "Bake");

        let unstructured = RecipeStep {
            text: "Simmer 10 minutes.".into(),
            ..Default::default()
        };
        let from_detected = step_timers_for_reader(recipe_id, &unstructured);
        assert_eq!(from_detected.len(), 1);
        assert!(from_detected[0].detected);
        assert_eq!(from_detected[0].duration_seconds, 600);
    }

    #[test]
    fn active_timer_store_runs_two_stage_range_pause_resume_add_minute_reset_and_persistence() {
        let key = TimerKey {
            recipe_id: uuid::Uuid::new_v4(),
            step_id: RecipeNodeId::default(),
            timer_id: "t1".into(),
        };
        let req = StartTimer {
            key: key.clone(),
            recipe_title: "Cheesecake".into(),
            step_label: "Step 6".into(),
            label: "Bake".into(),
            duration_seconds: 900,
            max_duration_seconds: Some(1200),
        };
        let mut store = ActiveTimerStore::default();
        store.start(req.clone(), 1_000);
        assert!(store.has_running());
        assert_eq!(store.timers.len(), 1);
        assert_eq!(store.timers[0].phase(1_000), TimerPhase::Running);
        assert_eq!(
            format_countdown(store.timers[0].remaining_ms(1_000)),
            "15:00"
        );

        // Starting the same key again deduplicates instead of adding a second row.
        store.start(req, 2_000);
        assert_eq!(store.timers.len(), 1);

        // Reaching lower bound fires CheckNow once and counts remaining 5 min to upper bound.
        let alerts = store.tick(2_000 + 900_000);
        assert_eq!(alerts.len(), 1);
        assert_eq!(alerts[0].kind, AlertKind::CheckNow);
        assert_eq!(store.timers[0].phase(2_000 + 900_000), TimerPhase::CheckNow);
        assert_eq!(
            format_countdown(store.timers[0].remaining_ms(2_000 + 900_000)),
            "5:00"
        );
        assert!(store.tick(2_000 + 901_000).is_empty());

        // +1 min during CheckNow extends upper bound by 60s without re-firing CheckNow.
        store.add_minute(&key, 2_000 + 901_000);
        assert_eq!(
            format_countdown(store.timers[0].remaining_ms(2_000 + 901_000)),
            "5:59"
        );

        // Pause & resume preserve remaining time cleanly.
        store.pause(&key, 2_000 + 960_000);
        assert_eq!(store.timers[0].phase(2_000 + 960_000), TimerPhase::Paused);
        assert!(!store.has_running());
        store.resume(&key, 2_000 + 1_000_000);
        assert_eq!(
            format_countdown(store.timers[0].remaining_ms(2_000 + 1_000_000)),
            "5:00"
        );

        // Finishing emits one Finished alert.
        let done = store.tick(2_000 + 1_300_000);
        assert_eq!(done.len(), 1);
        assert_eq!(done[0].kind, AlertKind::Finished);
        assert_eq!(
            store.timers[0].phase(2_000 + 1_300_000),
            TimerPhase::Finished
        );

        // +1 min on Finished restarts for 60s.
        store.add_minute(&key, 2_000 + 1_305_000);
        assert_eq!(
            store.timers[0].phase(2_000 + 1_305_000),
            TimerPhase::Running
        );
        assert_eq!(
            format_countdown(store.timers[0].remaining_ms(2_000 + 1_305_000)),
            "1:00"
        );

        // Reset restores initial duration in Paused state.
        store.reset(&key);
        assert_eq!(store.timers[0].phase(2_000 + 1_306_000), TimerPhase::Paused);
        assert_eq!(
            format_countdown(store.timers[0].remaining_ms(2_000 + 1_306_000)),
            "15:00"
        );

        // Storage round-trip and corrupt JSON fallback.
        let json = store.to_storage_json();
        assert_eq!(ActiveTimerStore::from_storage_json(&json), store);
        assert_eq!(
            ActiveTimerStore::from_storage_json("{broken"),
            ActiveTimerStore::default()
        );

        // Backgrounded tab jumping past both bounds emits only a single Finished alert.
        let mut bg = ActiveTimerStore::default();
        bg.start(
            StartTimer {
                key: key.clone(),
                recipe_title: "Cheesecake".into(),
                step_label: "Step 6".into(),
                label: "Bake".into(),
                duration_seconds: 60,
                max_duration_seconds: Some(120),
            },
            0,
        );
        let bg_alerts = bg.tick(200_000);
        assert_eq!(bg_alerts.len(), 1);
        assert_eq!(bg_alerts[0].kind, AlertKind::Finished);

        store.dismiss(&key);
        assert!(store.timers.is_empty());
    }

    #[test]
    fn detect_timers_parses_decimals_fractions_and_suppresses_colon_or_malformed_numbers() {
        assert_eq!(
            detect_timers("Bake for 1.5 hours until golden."),
            vec![DetectedTimer {
                duration_seconds: 5400,
                max_duration_seconds: None,
            }]
        );
        assert_eq!(
            detect_timers("Simmer 2.5 minutes."),
            vec![DetectedTimer {
                duration_seconds: 150,
                max_duration_seconds: None,
            }]
        );
        assert_eq!(
            detect_timers("Chill 1/2 hour before slicing."),
            vec![DetectedTimer {
                duration_seconds: 1800,
                max_duration_seconds: None,
            }]
        );
        assert_eq!(
            detect_timers("Bake 1 1/2 hours or 1.5–2 hours."),
            vec![
                DetectedTimer {
                    duration_seconds: 5400,
                    max_duration_seconds: None,
                },
                DetectedTimer {
                    duration_seconds: 5400,
                    max_duration_seconds: Some(7200),
                },
            ]
        );
        // Colon times, malformed numeric clusters, and over-24h mixed numbers must never fabricate stray durations.
        assert!(detect_timers(
            "Blend 2:30 min, check at 10:30, see 1.2.3 min or .5 min. Cold proof 36 1/2 hours."
        )
        .is_empty());
        // Sentence-ending period after a step number must not break a later duration.
        assert_eq!(
            detect_timers("Step 1. Rest 10 min."),
            vec![DetectedTimer {
                duration_seconds: 600,
                max_duration_seconds: None,
            }]
        );
        // Cap auto-detected timers per step at MAX_STEP_TIMERS.
        assert_eq!(
            detect_timers("1 min, 2 min, 3 min, 4 min, 5 min, 6 min, 7 min").len(),
            MAX_STEP_TIMERS
        );
    }

    #[test]
    fn check_now_rounds_remaining_up_and_add_minute_recovers_expired_running_timer() {
        let key = TimerKey {
            recipe_id: uuid::Uuid::new_v4(),
            step_id: RecipeNodeId::default(),
            timer_id: "range".into(),
        };
        let mut store = ActiveTimerStore::default();
        store.start(
            StartTimer {
                key: key.clone(),
                recipe_title: "Brioche".into(),
                step_label: "Step 1".into(),
                label: "Bake".into(),
                duration_seconds: 900,
                max_duration_seconds: Some(1200),
            },
            0,
        );
        assert!(!store.needs_tick(899_999));
        assert!(store.needs_tick(900_050));

        // 50 ms past 15:00 should still report 5 min remaining, matching format_countdown("5:00").
        let alerts = store.tick(900_050);
        assert_eq!(alerts.len(), 1);
        assert_eq!(alerts[0].kind, AlertKind::CheckNow);
        assert!(
            alerts[0].body.contains("5 min remaining"),
            "unexpected body: {}",
            alerts[0].body
        );
        assert!(!store.needs_tick(900_100));

        // If the timer already passed its final end before tick ran, +1 min grants 60s from now_ms.
        store.add_minute(&key, 1_500_000);
        assert_eq!(store.timers[0].phase(1_500_000), TimerPhase::Running);
        assert_eq!(
            format_countdown(store.timers[0].remaining_ms(1_500_000)),
            "1:00"
        );
    }
}

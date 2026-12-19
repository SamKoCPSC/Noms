use crate::components::base::{PageIcon, PageIconKind};
use crate::components::informational::PageMeta;
use dioxus::prelude::*;

const CSS: Asset = asset!("/assets/terms.css");

struct Topic {
    id: &'static str,
    title: &'static str,
    paragraphs: &'static [&'static str],
}

struct Chapter {
    id: &'static str,
    title: &'static str,
    intro: &'static [&'static str],
    topics: &'static [Topic],
    closing: Option<&'static str>,
}

// The contents and the article share one set of titles and fragment IDs.
const CHAPTERS: &[Chapter] = &[
    Chapter {
        id: "terms",
        title: "Terms of Service",
        intro: &[],
        topics: &[
            Topic {
                id: "account",
                title: "Using Noms",
                paragraphs: &[
                    "These terms cover browsing Noms, keeping a personal recipe library, and sharing recipes, photos, collections, and comments. The usage guidelines below are part of these terms.",
                    "You must be able to enter into this agreement under the laws where you live. If you need a parent or guardian’s permission, get it before using Noms.",
                    "Use an account you control. Keep your linked sign-in accounts secure. Don’t access another person’s private information, disrupt the service, or work around an account restriction.",
                ],
            },
            Topic {
                id: "ownership",
                title: "Your recipes and photos",
                paragraphs: &[
                    "You keep the rights you have in your work. Only upload material you have permission to use. Importing a recipe from a website doesn’t automatically give you permission to publish the author’s text or photos.",
                    "You give Noms a nonexclusive, worldwide, royalty-free license to store, copy, format, and display your contributions to operate and moderate the service. This lets us resize a photo, show your recipe to the people you share it with, or keep a copy of reported content for review. Our service providers may do this work on our behalf.",
                    "This permission ends when you remove the content, except as needed to keep moderation records, meet legal obligations, and allow routine backups to expire.",
                ],
            },
            Topic {
                id: "sharing",
                title: "Sharing and copies",
                paragraphs: &[
                    "People can view your public profile and public recipes without signing in. Anyone with an unlisted recipe link can read it and forward the link. Choose Private for recipes you want to keep to yourself.",
                    "When you make a recipe available to fork, members with access can save and adapt a copy for their own cooking. They still need permission to republish protected material. Changing visibility or deleting a recipe can’t recall copies that people have already saved or exported.",
                ],
            },
            Topic {
                id: "food-safety",
                title: "Cooking safely",
                paragraphs: &[
                    "Check ingredient labels, allergens, and reliable food safety guidance before cooking. Member recipes, substitutions, and serving calculations can contain mistakes. Doubling a recipe may change the pan size or cooking time you need.",
                    "If you’re cooking for someone with allergies, check for cross-contact as well as ingredients. Ask a qualified professional about medical or dietary needs.",
                ],
            },
            Topic {
                id: "moderation",
                title: "Moderation and appeals",
                paragraphs: &[
                    "Moderators consider context, severity, and repeated behavior when reviewing reports. They can hide a comment or recipe, restrict commenting or publishing, or suspend an account temporarily or permanently. Upholding a report does not automatically restrict an account.",
                    "If you think a decision was mistaken, contact the site administrator privately. Include your username, a link to the affected content if available, and any context we missed. We may need to verify account ownership. Never send a password or sign-in code.",
                ],
            },
            Topic {
                id: "deletion",
                title: "Account deletion",
                paragraphs: &[
                    "You can delete your account in Profile settings. If you can’t sign in, contact the site administrator. Save any recipes you want to keep before deleting your account.",
                    "Moderation records may retain reports, decisions, and previously reported content after deletion, even for a dismissed report. A profile report can include your public username, display name, bio, and the avatar as it appeared on your profile.",
                ],
            },
            Topic {
                id: "changes",
                title: "Changes and contact",
                paragraphs: &[
                    "Noms may change or be temporarily unavailable. Keep a separate copy of recipes you rely on. We’ll publish revised terms with an effective date and give notice of material changes as required by law. You keep all rights that the law guarantees you.",
                    "Contact the site administrator with questions about these terms, your data, or copyright. For a copyright concern, identify your work, the relevant Noms page, and a way to reach you privately.",
                ],
            },
        ],
        closing: None,
    },
    Chapter {
        id: "guidelines",
        title: "Usage Guidelines",
        intro: &[
            "At Noms, we aim to provide a community experience where everyone feels welcome to participate. We encourage everyone to express themselves as freely as possible, while recognizing that some discussions are better suited to other platforms. This allows Noms to stay focused on its goal of making cooking easier.",
            "We ask that everyone use common sense when interacting with other community members and keep conversations constructive.",
        ],
        topics: &[
            Topic {
                id: "feedback",
                title: "Treat everyone with respect",
                paragraphs: &[
                    "Be considerate of people with different backgrounds, traditions, abilities, and circumstances. When you disagree, explain your perspective and give others room to do the same. Respect people’s boundaries if they ask you to stop interacting with them.",
                    "Don’t insult, threaten, or harass anyone. Hate speech, sexual harassment, and encouraging others to target someone are unacceptable anywhere on Noms.",
                ],
            },
            Topic {
                id: "relevance",
                title: "Keep discussions relevant",
                paragraphs: &[
                    "Noms is a community centered around cooking, food, and sharing knowledge. Conversations can naturally wander, but avoid deliberately derailing discussions or using Noms as a platform for unrelated debates, campaigning, or personal disputes.",
                ],
            },
            Topic {
                id: "appropriate-content",
                title: "Keep content appropriate",
                paragraphs: &[
                    "Help make Noms a comfortable place for a broad audience. Don’t share sexually explicit content, graphic violence, or material intended to shock or disturb others. Use appropriate judgment when sharing images related to food preparation.",
                ],
            },
            Topic {
                id: "credit",
                title: "Give credit",
                paragraphs: &[
                    "Link to the original recipe when you adapt it and describe what you changed. Keep the attribution when you fork a recipe. Use your own words and photos or get permission to share someone else’s work.",
                ],
            },
            Topic {
                id: "advice",
                title: "Share advice responsibly",
                paragraphs: &[
                    "Call out hazards and distinguish personal experience from tested guidance. Don’t conceal allergens, encourage unsafe food handling, or claim a recipe cures an illness. If an instruction looks dangerous, identify the step and explain the risk.",
                ],
            },
            Topic {
                id: "ai-content",
                title: "Be transparent about AI-generated content",
                paragraphs: &[
                    "If you use AI to create recipes, images, or cooking advice, take responsibility for what you share. Verify the information for accuracy and safety, and avoid presenting generated content as personally tested or experienced when it hasn’t been.",
                ],
            },
            Topic {
                id: "privacy",
                title: "Protect people’s privacy",
                paragraphs: &[
                    "Check what’s visible in the background of a kitchen photo. Don’t share someone else’s address, private messages, contact details, or identifying photos without permission. Don’t impersonate another person, organization, or Noms staff member.",
                ],
            },
            Topic {
                id: "promotion",
                title: "Keep recommendations honest",
                paragraphs: &[
                    "Disclose any financial connection when recommending a product. Don’t post scams, fake giveaways, misleading links, or repeated unsolicited promotions. Don’t use bots or coordinated accounts to manipulate likes, comments, or reports.",
                ],
            },
            Topic {
                id: "platform-integrity",
                title: "Respect the integrity of the platform",
                paragraphs: &[
                    "Don’t interfere with other members’ experience, exploit features, evade moderation decisions, or create multiple accounts to circumvent restrictions. Report technical issues responsibly.",
                ],
            },
            Topic {
                id: "reporting",
                title: "Report a concern",
                paragraphs: &[
                    "Sign in and use the report option on the comment, reply, recipe, or profile involved. Describe what you saw and where it appears. Leave out unrelated personal details. Moderators can see your username when you report a profile.",
                    "A report asks a moderator to look into a concern. A good-faith report can be dismissed without you having done anything wrong. Don’t submit knowingly false reports or organize mass reporting.",
                ],
            },
        ],
        closing: Some("These guidelines are intended to help everyone understand the kind of community we aim to build. They cannot anticipate every situation. We may take action against behavior that undermines the safety, integrity, or purpose of Noms, even when it is not explicitly addressed above."),
    },
];

#[component]
pub fn Terms() -> Element {
    rsx! {
        document::Link { rel: "stylesheet", href: CSS }
        document::Meta { name: "robots", content: "noindex" }
        PageMeta {
            title: "Terms of Service & Usage Guidelines | Noms",
            description: "Draft terms and guidelines for sharing recipes, cooking safely, and taking part in discussions on Noms.",
            path: "/terms",
        }
        article { class: "terms-page", aria_labelledby: "terms-title",
            header { id: "terms-top", tabindex: "-1",
                div {
                    p { class: "terms-draft", "Draft for review · Not in effect" }
                    h1 { id: "terms-title", "Terms of Service & Usage Guidelines" }
                    p { "How we look after your recipes and what we ask of everyone who shares our kitchen." }
                }
                PageIcon { kind: PageIconKind::HowTo }
            }
            div { class: "terms-layout",
                nav { aria_label: "On this page",
                    for chapter in CHAPTERS {
                        div {
                            a { href: "#{chapter.id}", "{chapter.title}" }
                            for topic in chapter.topics {
                                a { href: "#{topic.id}", "{topic.title}" }
                            }
                        }
                    }
                }
                div { class: "terms-reading",
                    for chapter in CHAPTERS {
                        section { aria_labelledby: chapter.id,
                            h2 { id: chapter.id, tabindex: "-1", "{chapter.title}" }
                            for paragraph in chapter.intro {
                                p { "{paragraph}" }
                            }
                            for topic in chapter.topics {
                                h3 { id: topic.id, tabindex: "-1", "{topic.title}" }
                                for paragraph in topic.paragraphs {
                                    p { "{paragraph}" }
                                }
                            }
                            if let Some(closing) = chapter.closing {
                                p { class: "terms-closing", "{closing}" }
                            }
                            a { href: "#terms-top", "Back to top ↑" }
                        }
                    }
                }
            }
        }
    }
}

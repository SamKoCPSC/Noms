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
        intro: &[
            "Noms is an independent project built to make saving, evolving, and sharing recipes easier. Nobody enjoys wading through pages of legalese, so these terms are written in plain language to explain how the site works, how your recipes are handled, and what we expect from each other.",
        ],
        topics: &[
            Topic {
                id: "account",
                title: "Using Noms",
                paragraphs: &[
                    "These terms apply whenever you browse Noms, keep a personal recipe library, or share recipes, photos, collections, and comments. The usage guidelines further down this page are part of these terms too.",
                    "To use Noms, you need to be old enough to agree to these terms where you live, or have a parent or guardian’s permission first. Please stick to your own account, keep your linked sign-in accounts secure, and don’t try to access anyone else’s private recipes, disrupt the site, or get around an account restriction.",
                ],
            },
            Topic {
                id: "ownership",
                title: "Your recipes and photos",
                paragraphs: &[
                    "Everything you create and upload remains yours. Just make sure you actually have permission to share what you post. Using the recipe importer on a website is convenient for personal reference, for example, but it doesn’t automatically give you permission to republish someone else’s wording or photos publicly.",
                    "To actually run Noms, we need permission from you to store, process, format, and display what you upload, such as resizing photos, showing public recipes to visitors, or keeping a copy of reported content while it is reviewed. You grant Noms a nonexclusive, worldwide, royalty-free license to do this, including through the hosting and infrastructure providers that keep the site running.",
                    "That permission ends when you delete your content, aside from copies kept for moderation records, legal obligations, or routine backups that age out over time.",
                ],
            },
            Topic {
                id: "sharing",
                title: "Sharing, visibility, and forks",
                paragraphs: &[
                    "You decide who can see each recipe. Public recipes and your public profile are visible to anyone, even without an account. Unlisted recipes aren’t listed publicly, but anyone who has the link can view them and pass the link along. If you want a recipe strictly for yourself, set it to Private.",
                    "If you allow a recipe to be forked, anyone who can view it can save their own copy and adapt it from there. Forking doesn’t override copyright, so people still need permission before republishing protected text or photos. Also keep in mind that making a recipe private or deleting it later won’t remove copies other people have already forked or exported.",
                    "Recipes and comments on Noms may include links to other websites, and you can import recipes from external pages. Noms doesn’t control or endorse those outside sites, and we aren’t responsible for their content, accuracy, or privacy practices.",
                ],
            },
            Topic {
                id: "data-privacy",
                title: "Your data and privacy",
                paragraphs: &[
                    "Noms only collects what it needs to make the app work. When you sign in with Google or GitHub, we store your linked account information and email address along with whatever profile details you set, such as your username, display name, bio, and avatar. We also store the recipes, photos, collections, pantry items, grocery lists, and comments you save to your account.",
                    "We use a session cookie to keep you signed in and basic browser storage for preferences like dark mode. There are no ad trackers, and we never sell your data or share it for advertising. The hosting, database, and storage providers that run Noms only process your data to keep the service operating.",
                ],
            },
            Topic {
                id: "food-safety",
                title: "Cooking safely",
                paragraphs: &[
                    "Recipes on Noms come from everyday cooks, and mistakes happen. Ingredients, substitutions, and automatically scaled serving amounts aren’t guaranteed to be right for every kitchen, and scaling a dish up or down can change things like pan size or cooking time.",
                    "Please use your own judgment in the kitchen, check ingredient labels and food safety guidance, and be careful about allergens and cross-contact. Noms isn’t a substitute for medical or dietary advice from a qualified professional.",
                ],
            },
            Topic {
                id: "moderation",
                title: "Moderation and appeals",
                paragraphs: &[
                    "When something is reported, moderators look at the context, how serious the issue is, and whether it’s part of a pattern. Depending on the situation, they may hide a comment or recipe, limit commenting or publishing for a while, or suspend an account temporarily or permanently. Taking action on a single reported post doesn’t automatically mean your account will be restricted.",
                    "We’re human and can get calls wrong. If you think a moderation decision was a mistake, reach out to the site administrator privately with your username, a link to the content if you have it, and any context we might have missed. We may ask to verify that the account is yours, though we will never ask for a password or sign-in code.",
                ],
            },
            Topic {
                id: "deletion",
                title: "Deleting your account",
                paragraphs: &[
                    "You can delete your account anytime from Profile settings, or contact the site administrator if you’re locked out. Make sure to export or save any recipes you want to keep before you go.",
                    "Even after an account is deleted, moderation logs may hold on to past reports, decisions, and snapshots of reported content so we can keep a reliable record, including for reports that were dismissed. For profile reports, that snapshot can include the username, display name, bio, and avatar that were shown at the time.",
                ],
            },
            Topic {
                id: "changes",
                title: "Availability, liability, and contact",
                paragraphs: &[
                    "Noms is an evolving independent project, so features may change and the site may occasionally be down for maintenance or fixes. Because of that, it’s always a good idea to keep your own backup of recipes you really rely on.",
                    "Noms is free to use and provided “as-is.” We do our best to keep the site reliable, accurate, and secure, but we can’t promise uninterrupted service or guarantee that everything will always work without bugs. To the extent the law allows, Noms and its creator aren’t responsible for indirect losses, lost data, or problems resulting from using the site or following a recipe posted here. Nothing in these terms takes away rights that the law already guarantees you.",
                    "If these terms change in a meaningful way, we’ll post the updated version with an effective date and give notice where required by law. If you have questions about these terms, your data, or a copyright concern, reach out to the site administrator. For copyright requests, please let us know which work is affected, which Noms page it appears on, and how to reply to you privately.",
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
                    "People come to cooking with different backgrounds, traditions, budgets, and skill levels. Disagreements and honest feedback are fine, as long as you explain your point calmly and give others room to share theirs. If someone asks you to leave them alone, respect that.",
                    "Insults, threats, harassment, hate speech, sexual harassment, and encouraging others to go after someone have no place on Noms.",
                ],
            },
            Topic {
                id: "relevance",
                title: "Keep discussions relevant",
                paragraphs: &[
                    "Noms is a space centered around cooking, food, and sharing what you’ve learned in the kitchen. Conversations will naturally wander a little, and that’s fine, just don’t derail threads on purpose or use Noms for unrelated arguments, campaigning, or personal drama.",
                ],
            },
            Topic {
                id: "appropriate-content",
                title: "Keep content appropriate",
                paragraphs: &[
                    "We want Noms to feel comfortable for a wide audience. Don’t post sexually explicit material, graphic violence, or anything meant to shock or disturb people. Use common sense with food-prep photos too, especially when they involve raw ingredients or butchering that some cooks might find graphic.",
                ],
            },
            Topic {
                id: "credit",
                title: "Give credit where it’s due",
                paragraphs: &[
                    "Recipes build on each other all the time. If you adapt someone else’s recipe, link back to the original and mention what you changed, and keep the attribution intact when you fork a recipe. Write instructions in your own words and use your own photos unless you have permission to share someone else’s.",
                ],
            },
            Topic {
                id: "advice",
                title: "Share advice responsibly",
                paragraphs: &[
                    "If you’re sharing cooking tips or substitutions, be upfront about what you’ve actually tried versus what you’re guessing. Don’t hide allergens, encourage unsafe food handling, or claim a recipe can cure an illness. If you spot a step in someone’s recipe that looks genuinely unsafe, point out the step and explain why.",
                ],
            },
            Topic {
                id: "ai-content",
                title: "Be honest about AI-generated content",
                paragraphs: &[
                    "If you use AI tools to help draft a recipe, generate an image, or write cooking notes, you’re still responsible for what you post. Double-check it so it actually makes sense and is safe to cook, and don’t pass off AI-generated recipes or photos as something you personally cooked and tested if you haven’t.",
                ],
            },
            Topic {
                id: "privacy",
                title: "Respect people’s privacy",
                paragraphs: &[
                    "Don’t share someone else’s address, contact details, private messages, or identifying photos without their permission, and take a quick look at what’s in the background of your own photos before uploading. Don’t pretend to be another person, an organization, or part of the Noms team.",
                ],
            },
            Topic {
                id: "promotion",
                title: "Keep recommendations honest",
                paragraphs: &[
                    "Recommending a pan, ingredient, or cookbook you genuinely like is welcome, just be transparent if you’re affiliated with it or getting paid to promote it. Don’t post scams, fake giveaways, misleading links, or repetitive self-promotion, and don’t use bots or extra accounts to game likes, comments, or reports.",
                ],
            },
            Topic {
                id: "platform-integrity",
                title: "Play fair with the site",
                paragraphs: &[
                    "Don’t try to break Noms, abuse its features, interfere with other people using the site, or spin up extra accounts to get around a moderation decision. If you run into a bug or a security issue, please report it responsibly instead of exploiting it.",
                ],
            },
            Topic {
                id: "reporting",
                title: "Reporting a concern",
                paragraphs: &[
                    "If something looks wrong, sign in and use the report button on the comment, reply, recipe, or profile. Tell us briefly what happened and where you saw it, and leave out unrelated personal details. Moderators can see your username when you report a recipe or profile.",
                    "Reporting just flags something for a moderator to take a look. If a report ends up being dismissed, that doesn’t mean you did anything wrong, as long as you reported it in good faith. Please don’t file false reports on purpose or coordinate mass reporting.",
                ],
            },
        ],
        closing: Some("No list of guidelines can cover every situation, and we’d rather not write a giant rulebook. These are here to set clear expectations for the kind of community we want Noms to be, and we may still step in if someone’s behavior goes against the spirit of the site or puts other people’s safety or experience at risk."),
    },
];

#[component]
pub fn Terms() -> Element {
    rsx! {
        document::Link { rel: "stylesheet", href: CSS }
        document::Meta { name: "robots", content: "noindex" }
        PageMeta {
            title: "Terms of Service & Usage Guidelines | Noms",
            description: "Draft terms and community guidelines for using Noms, sharing recipes, and taking part in discussions.",
            path: "/terms",
        }
        article { class: "terms-page", aria_labelledby: "terms-title",
            header { id: "terms-top", tabindex: "-1",
                div {
                    p { class: "terms-draft", "Draft for review · Not in effect" }
                    h1 { id: "terms-title", "Terms of Service & Usage Guidelines" }
                    p { "Plain-language ground rules for using Noms, looking after your recipes, and keeping the community welcoming." }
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

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

export const pageContent = {
  "about": {
    "title": "About Fishdom",
    "seoTitle": "About Fishdom - Free Online Aquarium Game",
    "description": "Learn about Fishdom, a free browser game page for ocean survival, fish-growth gameplay, aquarium puzzle fans, and related Playgama games.",
    "keywords": [
      "about Fishdom",
      "fish game online",
      "aquarium game"
    ],
    "schemaType": "AboutPage",
    "intro": "A focused browser home for fish-growth play and aquarium-themed game discovery.",
    "sections": [
      {
        "heading": "What This Site Offers",
        "body": "Fishdom gives players a fast way to open a Playgama fish game, read practical tips, and discover related Playgama fishing, ocean, and casual puzzle games without installing an app."
      },
      {
        "heading": "Why Ocean Games Work",
        "body": "The loop is easy to understand: start small, choose safe targets, dodge stronger threats, and grow into a bigger ocean presence through quick decisions."
      },
      {
        "heading": "Core Features",
        "items": [
          "Free browser play.",
          "No account required.",
          "Desktop and mobile-friendly iframe.",
          "Related Playgama ocean and puzzle games.",
          "Helpful guides for movement, target choice, and safe routes."
        ]
      }
    ]
  },
  "accessibility": {
    "title": "Accessibility Statement",
    "seoTitle": "Accessibility Statement | Fishdom",
    "description": "Fishdom is committed to clear pages, readable layouts, and accessible information around browser fish games.",
    "keywords": [
      "Fishdom accessibility",
      "accessible browser game",
      "web accessibility statement"
    ],
    "updated": "July 9, 2026",
    "intro": "Our commitment to making Fishdom easier to use.",
    "sections": [
      {
        "heading": "Website Accessibility",
        "items": [
          "Semantic HTML for document structure.",
          "Responsive layouts for mobile and desktop.",
          "Readable contrast and visible focus states.",
          "Plain-language gameplay and strategy information."
        ]
      },
      {
        "heading": "Game Accessibility",
        "body": "The embedded Playgama game is visual and interactive, so some players may need browser zoom, fullscreen mode, or device accessibility settings."
      },
      {
        "heading": "Feedback",
        "body": "If you encounter an accessibility barrier, contact us at contact@fishdom.xyz."
      }
    ]
  },
  "blog": {
    "title": "Blog",
    "seoTitle": "Fishdom Blog - Aquarium Game Guides",
    "description": "Read Fishdom guides about fish survival, aquarium games, match-3 alternatives, quick browser play, and related Playgama picks.",
    "keywords": [
      "Fishdom blog",
      "fish game tips",
      "aquarium game guide"
    ],
    "schemaType": "Blog",
    "intro": "Guides for safer swims, better target choices, and quick ocean-themed sessions.",
    "sections": [
      {
        "heading": "What We Cover",
        "items": [
          "Fish-growth strategy.",
          "Movement and avoidance.",
          "Aquarium puzzle habits.",
          "Related Playgama game picks."
        ]
      }
    ]
  },
  "contact": {
    "title": "Contact Us",
    "seoTitle": "Contact Fishdom Support",
    "description": "Contact Fishdom for support, feedback, corrections, partnerships, accessibility concerns, or policy questions.",
    "keywords": [
      "contact Fishdom",
      "Fishdom support",
      "fish game contact"
    ],
    "schemaType": "ContactPage",
    "intro": "Send feedback, bug reports, corrections, or partnership notes.",
    "sections": [
      {
        "heading": "Contact Details",
        "items": [
          "Email: contact@fishdom.xyz",
          "Response time: usually within 48 hours.",
          "Availability: players worldwide."
        ]
      },
      {
        "heading": "Helpful Details",
        "items": [
          "The page you were using.",
          "Your browser and device.",
          "What happened and what you expected."
        ]
      }
    ]
  },
  "cookie-policy": {
    "title": "Cookie Policy",
    "seoTitle": "Fishdom Cookie Policy",
    "description": "Learn about cookies, local storage, ads, analytics choices, and browser preferences on Fishdom.",
    "keywords": [
      "Fishdom cookies",
      "cookie policy",
      "browser game privacy"
    ],
    "updated": "July 9, 2026",
    "intro": "This Cookie Policy explains how cookies and similar technologies may be used.",
    "sections": [
      {
        "heading": "Essential Storage",
        "body": "The website may use essential browser storage for preferences and technical operation."
      },
      {
        "heading": "Analytics and Advertising",
        "body": "Analytics or advertising partners may use cookies if enabled on the deployed site."
      },
      {
        "heading": "Embedded Game Storage",
        "body": "The Playgama iframe may use its own storage or cookies to operate the embedded game."
      },
      {
        "heading": "Questions",
        "body": "Cookie questions can be sent to contact@fishdom.xyz."
      }
    ]
  },
  "disclaimer": {
    "title": "Disclaimer",
    "seoTitle": "Fishdom Disclaimer",
    "description": "Read the Fishdom disclaimer about browser game availability, information accuracy, external links, and general use.",
    "keywords": [
      "Fishdom disclaimer",
      "browser game disclaimer",
      "fish game terms"
    ],
    "updated": "July 9, 2026",
    "intro": "Fishdom is provided for general information and entertainment.",
    "sections": [
      {
        "heading": "Game Availability",
        "body": "The browser game is embedded from Playgama and may change as assets, hosting, or technical requirements are updated."
      },
      {
        "heading": "No Professional Advice",
        "body": "Articles about focus, habits, or family play are informational entertainment, not medical, educational, or professional advice."
      },
      {
        "heading": "External Links",
        "body": "External websites may have their own policies, availability, and content standards."
      }
    ]
  },
  "faq": {
    "title": "Frequently Asked Questions",
    "seoTitle": "Fishdom FAQ - Fish Growth, Controls and Browser Play",
    "description": "Find answers about Fishdom, including free browser play, controls, mobile support, downloads, accounts, and safety.",
    "keywords": [
      "Fishdom FAQ",
      "fish game questions",
      "online fish game help"
    ],
    "schemaType": "FAQPage",
    "intro": "Quick answers before you start swimming.",
    "sections": [
      {
        "heading": "Is Fishdom free?",
        "body": "Yes. Fishdom is free to play in the browser with no download and no account required."
      },
      {
        "heading": "What game is embedded?",
        "body": "This site uses Eat a smaller fish from Playgama as the closest available Playgama match for the Fishdom ocean and aquarium identity."
      },
      {
        "heading": "How do I play?",
        "body": "Eat smaller fish, avoid larger threats, dodge hazards, and grow stronger as your fish survives longer."
      },
      {
        "heading": "Does it work on mobile?",
        "body": "Yes. The site is responsive and the Playgama frame is designed for modern mobile, tablet, and desktop browsers."
      },
      {
        "heading": "Is it safe for children?",
        "body": "The surrounding site has no chat or account system. Parents should still supervise general browser use and any third-party iframe environment."
      }
    ]
  },
  "how-to-play": {
    "title": "How To Play",
    "seoTitle": "How to Play Fishdom - Fish Growth Game Guide",
    "description": "Learn how to play Fishdom: eat smaller fish, avoid hazards, choose safe routes, grow bigger, and use quick browser controls.",
    "keywords": [
      "how to play Fishdom",
      "Fishdom guide",
      "fish game tutorial"
    ],
    "schemaType": "HowTo",
    "intro": "Eat smaller fish, avoid danger, and grow into the biggest swimmer in the reef.",
    "sections": [
      {
        "heading": "Step 1: Start With Safe Targets",
        "body": "Look for fish clearly smaller than yours. Early safe bites build size without risking a quick loss."
      },
      {
        "heading": "Step 2: Avoid Bigger Fish",
        "body": "Larger fish, hooks, nets, and sea hazards can end a run. Turn away early instead of squeezing past danger."
      },
      {
        "heading": "Step 3: Use Smooth Movement",
        "body": "Arrow keys, WASD, or mobile joystick controls work best when you make small route corrections instead of sharp panic moves."
      },
      {
        "heading": "Step 4: Grow Before Taking Risks",
        "body": "As you grow, more targets become safe. Take the ocean in stages and only chase risky fish when your size advantage is clear."
      }
    ]
  },
  "parents": {
    "title": "Parents & Safety Guide",
    "seoTitle": "Fishdom Parents Guide - Safe Online Fish Play",
    "description": "Fishdom is a browser fish game site with no site account requirement, no site chat, and simple ocean-themed play.",
    "keywords": [
      "Fishdom for kids",
      "safe fish game",
      "parents guide"
    ],
    "intro": "What parents should know about the fish game experience.",
    "sections": [
      {
        "heading": "Content",
        "body": "The site focuses on ocean survival gameplay, fishing and aquarium-themed related games, and practical game guides."
      },
      {
        "heading": "Privacy and Social Features",
        "body": "The site does not require registration, public profiles, or user-to-user chat. The embedded Playgama game may have separate third-party systems."
      },
      {
        "heading": "Healthy Screen Time",
        "body": "Short sessions work well because each run creates a natural stopping point after a clear success or loss."
      }
    ]
  },
  "strategy": {
    "title": "Fishdom Strategy",
    "seoTitle": "Fishdom Strategy - Eat Smaller Fish and Survive Longer",
    "description": "Improve Fishdom sessions with practical advice for target selection, movement, hazard avoidance, and quick ocean survival decisions.",
    "keywords": [
      "Fishdom strategy",
      "fish game tips",
      "eat smaller fish"
    ],
    "schemaType": "Article",
    "intro": "Better runs come from safe targets, early turns, and calm path choices.",
    "sections": [
      {
        "heading": "Choose Safe Bites",
        "body": "Do not chase every fish. Pick targets that are clearly smaller and close enough to catch without crossing a hazard."
      },
      {
        "heading": "Turn Away Early",
        "body": "Most losses happen because danger is recognized too late. If a bigger fish enters your lane, turn before it closes the gap."
      },
      {
        "heading": "Use the Edges Carefully",
        "body": "Edges can protect one side, but they also reduce escape choices. Leave a way out before chasing food along a wall."
      },
      {
        "heading": "Grow in Phases",
        "body": "Play small, medium, and large phases differently. Early survival matters more than speed; later size lets you take bigger rewards."
      }
    ]
  },
  "difficulty-guide": {
    "title": "Beginner Guide",
    "seoTitle": "Fishdom Beginner Guide - Easy Ocean Survival Tips",
    "description": "Learn how beginners can survive longer in Fishdom-style fish games, avoid hazards, and build confidence with simple target choices.",
    "keywords": [
      "Fishdom beginner",
      "fish game beginner",
      "easy aquarium game"
    ],
    "schemaType": "Article",
    "intro": "Start with small targets, keep space around your fish, and avoid unnecessary risk.",
    "sections": [
      {
        "heading": "Stay Near Open Water",
        "body": "Beginners should avoid tight corners until movement feels natural."
      },
      {
        "heading": "Skip Risky Food",
        "body": "A fish that is near a bigger threat is not worth chasing. Let it pass and take the next safe one."
      },
      {
        "heading": "Practice Smooth Turns",
        "body": "Small route corrections keep your fish under control and make hazards easier to dodge."
      }
    ]
  },
  "game-mechanics": {
    "title": "Game Mechanics",
    "seoTitle": "Fishdom Mechanics - Growth, Hazards and Controls",
    "description": "Learn how Fishdom-style gameplay works, including fish size, eating rules, hazards, movement, scoring, and browser controls.",
    "keywords": [
      "Fishdom mechanics",
      "fish growth game",
      "ocean hazards",
      "browser fish controls"
    ],
    "schemaType": "Article",
    "intro": "The game is built around size, target choice, movement, and ocean hazards.",
    "sections": [
      {
        "heading": "Size Rules",
        "body": "Smaller fish are food. Larger threats can catch you. Growth changes which targets are safe."
      },
      {
        "heading": "Hazards",
        "body": "Hooks, nets, octopuses, and large sea creatures create pressure and force route changes."
      },
      {
        "heading": "Controls",
        "body": "Desktop players can use arrow keys or WASD. Mobile players use the on-screen joystick inside the Playgama game."
      },
      {
        "heading": "Session Flow",
        "body": "A run starts cautiously, becomes faster as you grow, and rewards players who keep choosing safe lanes."
      }
    ]
  },
  "privacy-policy": {
    "title": "Privacy Policy",
    "seoTitle": "Fishdom Privacy Policy",
    "description": "Read the Fishdom Privacy Policy covering contact data, browser information, cookies, ads, analytics, and game storage.",
    "keywords": [
      "Fishdom privacy policy",
      "browser game privacy",
      "fish game data"
    ],
    "updated": "July 9, 2026",
    "intro": "We aim to keep privacy information clear and practical.",
    "sections": [
      {
        "heading": "Information You Provide",
        "body": "If you contact us, you may provide an email address and message content."
      },
      {
        "heading": "Technical Information",
        "body": "Hosting, analytics, or advertising services may process browser, device, page, and region-level information."
      },
      {
        "heading": "Game Storage",
        "body": "The embedded Playgama game may use browser storage for settings, progress, or session behavior."
      },
      {
        "heading": "Questions",
        "body": "Privacy questions can be sent to contact@fishdom.xyz."
      }
    ]
  },
  "terms": {
    "title": "Terms of Service",
    "seoTitle": "Terms of Service | Fishdom",
    "description": "Read the Fishdom Terms of Service for free browser play, acceptable use, content, ads, and site availability.",
    "keywords": [
      "Fishdom terms",
      "terms of service",
      "browser game terms"
    ],
    "updated": "July 9, 2026",
    "intro": "By using Fishdom, you agree to these terms.",
    "sections": [
      {
        "heading": "Service",
        "body": "Fishdom provides a free browser game page, guides, articles, and related Playgama game links."
      },
      {
        "heading": "Acceptable Use",
        "items": [
          "Do not attack or disrupt the site.",
          "Do not scrape or misuse content at scale.",
          "Do not use the site for unlawful purposes."
        ]
      },
      {
        "heading": "Availability",
        "body": "The site and embedded game may change, pause, or become unavailable due to hosting, browser, Playgama, or maintenance requirements."
      },
      {
        "heading": "Contact",
        "body": "Questions about these terms can be sent to contact@fishdom.xyz."
      }
    ]
  }
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;

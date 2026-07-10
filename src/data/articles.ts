export type ArticleSection = {
  heading: string;
  body: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  sections: ArticleSection[];
};

export const articles = [
  {
    "slug": "fishdom-online-guide",
    "title": "Fishdom Online Guide: Eat Small, Grow Fast, Stay Safe",
    "description": "A clear beginner guide to Fishdom online, covering safe targets, route choice, hazards, and when to take bigger risks.",
    "category": "Guide",
    "readTime": "5 min read",
    "datePublished": "2026-07-09",
    "dateModified": "2026-07-09",
    "keywords": [
      "Fishdom online guide",
      "fish growth game",
      "eat smaller fish"
    ],
    "sections": [
      {
        "heading": "Start With Safe Food",
        "body": "The first part of a run is about certainty. Eat fish that are clearly smaller, avoid crossing paths with larger swimmers, and build size before chasing difficult targets."
      },
      {
        "heading": "Treat Hazards as Walls",
        "body": "Hooks, nets, and large sea creatures should shape your route. Turn early, keep space on both sides, and avoid getting trapped along the edge of the play area."
      },
      {
        "heading": "Grow Before You Gamble",
        "body": "Once your fish is larger, more targets become safe. That is the right time to move faster, score more, and use your size advantage."
      }
    ]
  },
  {
    "slug": "best-playgama-fishing-games",
    "title": "Best Playgama Fishing Games Near Fishdom",
    "description": "A focused list of related Playgama fishing and ocean games for players who want more water-themed browser play.",
    "category": "Playgama Picks",
    "readTime": "4 min read",
    "datePublished": "2026-07-09",
    "dateModified": "2026-07-09",
    "keywords": [
      "Playgama fishing games",
      "fish games online",
      "aquarium browser games"
    ],
    "sections": [
      {
        "heading": "Fishing Games for Quick Sessions",
        "body": "Fishing Frenzy and Fun fishing work well when you want short rounds and simple catch loops instead of a longer survival run."
      },
      {
        "heading": "Adventure Picks",
        "body": "Catch a Fish Obby and Mavy The Fish Mom keep the water theme while adding movement, exploration, and safer puzzle-like decision making."
      },
      {
        "heading": "Puzzle Alternatives",
        "body": "Diamant: Match 3 Sky Story and Bubble Shooter Classic are useful side picks for players who associate Fishdom with bright puzzle boards."
      }
    ]
  },
  {
    "slug": "fish-game-survival-tips",
    "title": "Fish Game Survival Tips for Longer Runs",
    "description": "Use these practical movement and avoidance tips to survive longer in Fishdom-style browser fish games.",
    "category": "Strategy",
    "readTime": "6 min read",
    "datePublished": "2026-07-09",
    "dateModified": "2026-07-09",
    "keywords": [
      "fish game survival",
      "Fishdom tips",
      "ocean survival game"
    ],
    "sections": [
      {
        "heading": "Keep Escape Space",
        "body": "A safe target can become dangerous if it pulls you into a corner. Keep enough room to turn away from bigger fish before they close in."
      },
      {
        "heading": "Use Small Corrections",
        "body": "Smooth movement beats panic turns. Small corrections keep your fish centered and make incoming threats easier to dodge."
      },
      {
        "heading": "Read the Whole Lane",
        "body": "Do not focus only on the next fish to eat. Read what is behind it, above it, and below it before committing to the chase."
      }
    ]
  },
  {
    "slug": "aquarium-puzzle-browser-games",
    "title": "Aquarium Puzzle Browser Games Without Downloads",
    "description": "Why fish, bubble, and match-3 games work well in the browser, and how to choose the right short-session game.",
    "category": "Browser Games",
    "readTime": "5 min read",
    "datePublished": "2026-07-09",
    "dateModified": "2026-07-09",
    "keywords": [
      "aquarium puzzle games",
      "browser games no download",
      "match 3 aquarium"
    ],
    "sections": [
      {
        "heading": "Why Browser Play Fits",
        "body": "Aquarium games are easy to understand quickly, which makes them a strong fit for instant browser play with no app store or installer."
      },
      {
        "heading": "Pick by Mood",
        "body": "Choose fish-growth games for tension, fishing games for relaxed collecting, and match-3 or bubble games for calmer puzzle boards."
      },
      {
        "heading": "Use the Games Library",
        "body": "The Fishdom games route keeps related Playgama games nearby so players can switch from survival to puzzle or fishing without leaving the site."
      }
    ]
  }
] satisfies Article[];

export const getArticleBySlug = (slug: string) => articles.find((article) => article.slug === slug);

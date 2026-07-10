export type GameLevel = {
  id: number;
  title: string;
  gridSize: string;
  difficulty: string;
  image: string;
  thumbnail: string;
};

export type GameCategory = {
  slug: string;
  name: string;
  color: string;
  description: string;
  longDescription: string;
  levels: GameLevel[];
};

export const categories = [
  {
    "slug": "fish-growth",
    "name": "Fish Growth",
    "color": "#06b6d4",
    "description": "Eat smaller fish and keep growing while avoiding bigger threats.",
    "longDescription": "Fish-growth play rewards safe target choice, clean movement, and smart avoidance.",
    "levels": []
  },
  {
    "slug": "ocean-survival",
    "name": "Ocean Survival",
    "color": "#2563eb",
    "description": "Read hazards early, keep escape space, and survive longer in the reef.",
    "longDescription": "Ocean survival adds pressure through larger enemies, traps, and route choices.",
    "levels": []
  },
  {
    "slug": "aquarium-puzzles",
    "name": "Aquarium Puzzles",
    "color": "#8b5cf6",
    "description": "Enjoy bright casual puzzle games that match the aquarium mood.",
    "longDescription": "Aquarium puzzle picks give players a calmer alternative to survival runs.",
    "levels": []
  }
] satisfies GameCategory[];

export const allLevels = categories.flatMap((category) => category.levels.map((level) => ({ category, level })));
export const getCategoryBySlug = (slug: string) => categories.find((category) => category.slug === slug);

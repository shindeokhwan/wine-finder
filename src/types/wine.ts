// Wine Types and Enums

export type WineType = "Red" | "White" | "Sparkling";
export type AcidityLevel = "High" | "Medium" | "Low";
export type PairingType = "Meat" | "Seafood" | "Cheese";
export type SweetnessLevel = "Dry" | "Off-Dry" | "Sweet";
export type BodyLevel = "Light" | "Medium" | "Full";
export type PriceRange = "Budget" | "Mid" | "Premium" | "Luxury";
export type AromaProfile = "Fruity" | "Floral" | "Spicy" | "Earthy" | "Oaky";

// Step in the wizard
export type WizardStep =
  | "wineType"
  | "acidity"
  | "pairing"
  | "sweetness"
  | "body"
  | "priceRange"
  | "aroma"
  | "result";

// User preferences collected during wizard
export interface UserPreferences {
  wineType: WineType | null;
  acidity: AcidityLevel | null;
  pairing: PairingType | null;
  sweetness: SweetnessLevel | null;
  body: BodyLevel | null;
  priceRange: PriceRange | null;
  aroma: AromaProfile | null;
}

// Complete wine data structure
export interface Wine {
  id: string;
  name: string;
  englishName: string;
  type: WineType;
  acidity: AcidityLevel;
  pairing: PairingType[];
  sweetness: SweetnessLevel;
  body: BodyLevel;
  priceRange: PriceRange;
  aroma: AromaProfile[];

  // Detailed info
  description: string;
  origin: string;
  region: string;
  grape: string;
  alcoholContent: string;
  servingTemp: string;
  decantingTime?: string;
  vintage?: string;

  // Tasting notes
  tastingNotes: {
    nose: string[];
    palate: string[];
    finish: string;
  };

  // Visual
  image?: string;
  emoji: string;
  color: string; // hex color representing the wine
}

// Recommendation result with matching score
export interface WineRecommendation {
  wine: Wine;
  matchScore: number; // 0-100
  matchReasons: string[];
}

// Selection option for cards
export interface SelectionOption<T> {
  value: T;
  label: string;
  sublabel?: string;
  icon: string;
  description: string;
}

// Step configuration
export interface StepConfig {
  step: WizardStep;
  title: string;
  subtitle: string;
  icon: string;
}

// Animation variants for framer-motion
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

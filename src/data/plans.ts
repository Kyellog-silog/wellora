export interface Plan {
  id: string;
  name: string;
  description: string;
  originalPrice: number;
  price: number;
  features: string[];
  recipeCount: number;
  bgColor: string;
  recommended?: boolean;
}

// Colors match the reference funnel's exact tier backgrounds (.silver/.gold/.platinum).
export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Wellora STARTER',
    description: 'Personalized diet & training plan for 2 weeks',
    originalPrice: 22,
    price: 11,
    recipeCount: 56,
    features: ['Lose about 5 kg'],
    bgColor: '#E9ECEF',
  },
  {
    id: 'core',
    name: 'Wellora CORE',
    description: 'Personalized diet & training plan for 30 days',
    originalPrice: 32,
    price: 16,
    recipeCount: 120,
    features: ['Lose about 10 kg'],
    bgColor: '#F1C306',
  },
  {
    id: 'complete',
    name: 'Wellora COMPLETE',
    description: 'Personalized diet & training plan for 60 days',
    originalPrice: 48,
    price: 24,
    recipeCount: 240,
    features: ['Lose about 20 kg'],
    bgColor: '#CEDAF1',
    recommended: true,
  },
];

export function getPlan(id: string | null): Plan {
  return PLANS.find((p) => p.id === id) ?? PLANS[1];
}

export const PROMO_END_DATE = 'July 14, 2026';

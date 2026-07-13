export interface Plan {
  id: string;
  name: string;
  description: string;
  originalPrice: number;
  price: number;
  features: string[];
  highlighted?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Wellora STARTER',
    description: 'Personalized diet & training plan for 2 weeks',
    originalPrice: 22,
    price: 11,
    features: ['42 tasty recipes with exact ingredient weights', 'Lose about 5 kg'],
  },
  {
    id: 'core',
    name: 'Wellora CORE',
    description: 'Personalized diet & training plan for 30 days',
    originalPrice: 32,
    price: 16,
    features: ['90 tasty recipes with exact ingredient weights', 'Lose about 10 kg'],
    highlighted: true,
  },
  {
    id: 'complete',
    name: 'Wellora COMPLETE',
    description: 'Personalized diet & training plan for 60 days',
    originalPrice: 48,
    price: 24,
    features: ['180 tasty recipes with exact ingredient weights', 'Lose about 20 kg'],
  },
];

export function getPlan(id: string | null): Plan {
  return PLANS.find((p) => p.id === id) ?? PLANS[1];
}

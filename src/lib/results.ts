export interface ResultsInput {
  age: number;
  height: number; // cm
  weight: number; // kg
  targetWeight: number;
  activityLevel?: string;
}

export function calcBmi(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function bmiCategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Healthy range';
  if (bmi < 30) return 'Overweight';
  if (bmi < 35) return 'Obese (class I)';
  if (bmi < 40) return 'Obese (class II)';
  return 'Obese (class III)';
}

export function bmiCategoryColor(bmi: number): string {
  if (bmi < 18.5) return '#eab308';
  if (bmi < 25) return '#22c55e';
  if (bmi < 30) return '#f97316';
  return '#dc2626';
}

export function healthyWeightRange(heightCm: number): [number, number] {
  const heightM = heightCm / 100;
  return [Math.round(18.5 * heightM * heightM * 10) / 10, Math.round(24.9 * heightM * heightM * 10) / 10];
}

export function metabolicAge(realAge: number, activityLevel?: string): number {
  const delta = activityLevel === 'regular' ? -3 : activityLevel === 'sometimes' ? 3 : 6;
  return Math.max(18, realAge + delta);
}

export function dailyCalorieTarget(input: ResultsInput): number {
  // Simplified Mifflin-St Jeor-style estimate, activity-adjusted.
  const base = 10 * input.weight + 6.25 * input.height - 5 * input.age;
  const factor = input.activityLevel === 'regular' ? 1.4 : input.activityLevel === 'sometimes' ? 1.25 : 1.15;
  const deficit = input.weight > input.targetWeight ? 0.85 : 1;
  return Math.round((base * factor * deficit) / 10) * 10;
}

export function dailyWaterTargetMl(weightKg: number): number {
  return Math.round((weightKg * 33) / 10) * 10;
}

export function projectedGoalDate(currentWeight: number, targetWeight: number): Date {
  const diff = Math.max(currentWeight - targetWeight, 2);
  const weeks = Math.max(4, Math.round((diff / 0.6) * 1)); // ~0.6kg/week healthy pace
  const d = new Date();
  d.setDate(d.getDate() + weeks * 7);
  return d;
}

export function lifestyleScore(answers: Record<string, unknown>): number {
  let score = 5;
  if (answers.activityLevel === 'regular') score += 2;
  if (answers.activityLevel === 'never') score -= 1;
  if (answers.waterIntake === 'high' || answers.waterIntake === 'medium') score += 1;
  if (answers.sleepHours === '7' || answers.sleepHours === '9') score += 1;
  if (answers.emotionalEating === 'yes') score -= 1;
  if (answers.regularMealTimes === 'yes') score += 1;
  return Math.max(1, Math.min(10, score));
}

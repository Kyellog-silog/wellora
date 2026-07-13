export type StepKind =
  | 'choice' // single-select, auto-advance
  | 'multiChoice' // checkboxes + explicit continue button
  | 'agree' // "do you agree with this statement" yes/no card with image
  | 'info' // interstitial / educational card, single continue button
  | 'testimonials' // social proof block
  | 'numbers' // grouped numeric inputs (age/height/weight/target)
  | 'textInput' // free-text (food exclusions)
  | 'loading' // fake analysis animation, delayed continue
  | 'leadCapture'; // name + email form, submits quiz

export interface QuizOption {
  text: string;
  value: string;
  emoji?: string;
}

export interface QuizStep {
  id: string;
  kind: StepKind;
  field?: string; // answers[field] = value, for choice/agree/numbers/textInput
  heading?: string;
  subtext?: string;
  options?: QuizOption[]; // choice / multiChoice
  testimonials?: { name: string; result: string; quote: string }[];
  placeholder?: string; // textInput
}

export type Answers = Record<string, unknown>;

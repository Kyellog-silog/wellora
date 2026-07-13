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
  icon?: import('../components/Icon').IconKey;
  subtext?: string; // secondary detail line (e.g. "(never or once a year)")
}

export interface QuizStep {
  id: string;
  kind: StepKind;
  field?: string; // answers[field] = value, for choice/agree/numbers/textInput
  heading?: string;
  headingColor?: 'navy' | 'red'; // info-step heading color; red = warning/caution screens
  illustration?: import('../components/Illustration').IllustrationKey; // decorative hero image above choice options
  mixedLayout?: boolean; // first 2 options render as a 2-col grid, remaining options stack full-width below
  compact?: boolean; // multiChoice: compact 16px checkbox style instead of the default btn-lg 20px style
  subtext?: string; // supports **bold** and __underline__ spans, rendered via <RichText>
  subtext2?: string; // second paragraph, for info steps with multiple <p> blocks
  subtext3?: string; // third paragraph
  redCaption?: string; // small red caption line (e.g. above the BMI chart)
  showBmiChart?: boolean; // renders the dynamic BMI-vs-risk chart using the user's own answers
  options?: QuizOption[]; // choice / multiChoice
  testimonials?: { name: string; quote: string }[];
  list?: { bold: string; text: string }[]; // info-step bullet facts (bold lead-in + plain rest)
  placeholder?: string; // textInput
}

export type Answers = Record<string, unknown>;

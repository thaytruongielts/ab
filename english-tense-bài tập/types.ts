export enum Time {
  Past = 'Past',
  Present = 'Present',
  Future = 'Future'
}

export enum Aspect {
  Simple = 'Simple',
  Continuous = 'Continuous',
  Perfect = 'Perfect',
  PerfectContinuous = 'Perfect Continuous'
}

export enum Voice {
  Active = 'Active',
  Passive = 'Passive'
}

export interface TenseConfig {
  time: Time;
  aspect: Aspect;
  voice: Voice;
}

export interface MathRow {
  label: string;
  color: string;
  cells: string[]; // e.g., ["Time", "Have", "PII"]
}

export interface IntersectionExplanation {
  title: string;
  formula: string;
  description: string;
}

export interface TenseResult {
  name: string;
  matrix: MathRow[]; // The vertical addition table rows
  resultRow: string[]; // The final calculated row
  intersections: IntersectionExplanation[]; // Explanations for "Giao thoa"
  finalFormula: string;
  example: string;
  conceptNotes: { // Specific notes requested by user (E definition, D interaction)
    eDefinition: string;
    dInteraction?: string;
  }
}

// --- NEW TYPES FOR EXERCISES ---

export type ExerciseType = 'fill-in' | 'multiple-choice' | 'error-correction';

export interface Exercise {
  id: number;
  question: string; // The sentence with blank or underlined parts
  options?: string[]; // For MC or Error Correction (A, B, C, D)
  answer: string; // Correct answer string or key (A/B/C/D)
  explanation: {
    stepA?: string; // Identify Time
    stepB?: string; // Identify Aspect
    stepD?: string; // Identify Voice
    stepE?: string; // The Calculation
    result: string;
  };
}

export interface ExerciseSectionData {
  id: string;
  title: string;
  description: string;
  exercises: Exercise[];
}
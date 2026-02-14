export interface Exercise {
  name: string;
  setsReps: string;
  weight: string;
  rest: string;
  notes: string;
}

export interface WorkoutDay {
  id: string;
  day: string;
  title: string;
  subtitle?: string;
  exercises: Exercise[];
  extraContent?: string;
  colSpan?: string;
}

export interface InfoSection {
  title: string;
  content: string[];
}
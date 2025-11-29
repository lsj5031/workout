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
  theme: 'purple' | 'blue' | 'pink' | 'green' | 'orange';
  colSpan?: string; // Tailwind class for grid span
}

export interface InfoSection {
  title: string;
  content: string[];
  theme: 'gray' | 'red' | 'blue';
}
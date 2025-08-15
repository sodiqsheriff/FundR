// app/features/steps/types.ts
export interface Step {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  action: string;
}

export interface StepsState {
  steps: Step[];
  loading: boolean;
  error: string | null;
  progress: number;
}
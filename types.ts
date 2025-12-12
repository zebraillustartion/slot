export interface AppState {
  step: 'setup' | 'options' | 'machine';
  question: string;
  totalOptions: number;
  pickCount: number;
  options: string[];
  results: string[];
}

export interface SetupData {
  question: string;
  totalOptions: number;
  pickCount: number;
}

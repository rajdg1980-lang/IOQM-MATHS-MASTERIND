export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  level: number;
  difficulty: Difficulty;
  question: string;
  correctAnswer: string;
  explanation: string;
}

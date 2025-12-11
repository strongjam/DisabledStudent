export interface Category {
  id: string;
  name: string;
  icon: string;
  correctAnswers: string[];
}

export interface GameState {
  selectedCategory: Category | null;
  userAnswer: string;
  score: number;
  totalAttempts: number;
  feedback: {
    show: boolean;
    isCorrect: boolean;
    message: string;
  };
}

export enum GameMode {
  TwoNumbers = 'TWO_NUMBERS', // 20以内的两个数字加减法
  ThreeNumbers = 'THREE_NUMBERS', // 10以内的三位数字加减法
}

export enum Operator {
  Add = '+',
  Subtract = '-',
}

export interface MathProblem {
  id: string;
  numbers: number[];
  operators: Operator[];
  answer: number;
  text: string;
}

export interface GameState {
  currentProblem: MathProblem | null;
  score: number;
  streak: number;
  isCorrect: boolean | null; // null = waiting, true = correct, false = wrong
  mascotMessage: string;
  isLoadingMessage: boolean;
}

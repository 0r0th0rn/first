export interface User {
  id: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  streak: number;
  achievements: Achievement[];
  completedLessons: string[];
  currentUnit: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface PhilosophyUnit {
  id: string;
  name: string;
  description: string;
  era: 'Ancient' | 'Medieval' | 'Modern' | 'Contemporary';
  color: string;
  icon: string;
  lessons: Lesson[];
  isLocked: boolean;
  progress: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  unitId: string;
  exercises: Exercise[];
  isCompleted: boolean;
  xpReward: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface Exercise {
  id: string;
  type: 'multiple-choice' | 'fill-blank' | 'matching' | 'true-false' | 'essay';
  question: string;
  explanation?: string;
  options?: string[];
  correctAnswer: string | string[];
  userAnswer?: string | string[];
  isCorrect?: boolean;
}

export interface QuizResult {
  lessonId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  xpEarned: number;
  completedAt: Date;
}
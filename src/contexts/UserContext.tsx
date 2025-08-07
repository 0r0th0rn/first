import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Achievement, QuizResult } from '../types';

interface UserContextType {
  user: User | null;
  updateUser: (updates: Partial<User>) => void;
  addXP: (amount: number) => void;
  completeLesson: (lessonId: string, xpEarned: number) => void;
  addAchievement: (achievement: Achievement) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  saveQuizResult: (result: QuizResult) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const defaultUser: User = {
  id: 'user-1',
  name: 'Philosophy Student',
  email: 'student@philolingo.com',
  level: 1,
  xp: 0,
  streak: 0,
  achievements: [],
  completedLessons: [],
  currentUnit: 'ancient'
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Load user data from localStorage or initialize with default
    const savedUser = localStorage.getItem('philolingo-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser(defaultUser);
    }
  }, []);

  useEffect(() => {
    // Save user data to localStorage whenever it changes
    if (user) {
      localStorage.setItem('philolingo-user', JSON.stringify(user));
    }
  }, [user]);

  const updateUser = (updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  const addXP = (amount: number) => {
    setUser(prev => {
      if (!prev) return null;
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 1000) + 1; // Level up every 1000 XP
      return {
        ...prev,
        xp: newXP,
        level: newLevel
      };
    });
  };

  const completeLesson = (lessonId: string, xpEarned: number) => {
    setUser(prev => {
      if (!prev) return null;
      const newXP = prev.xp + xpEarned;
      const newLevel = Math.floor(newXP / 1000) + 1;
      return {
        ...prev,
        xp: newXP,
        level: newLevel,
        completedLessons: [...prev.completedLessons, lessonId]
      };
    });
  };

  const addAchievement = (achievement: Achievement) => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        achievements: [...prev.achievements, achievement]
      };
    });
  };

  const incrementStreak = () => {
    setUser(prev => prev ? { ...prev, streak: prev.streak + 1 } : null);
  };

  const resetStreak = () => {
    setUser(prev => prev ? { ...prev, streak: 0 } : null);
  };

  const saveQuizResult = (result: QuizResult) => {
    // In a real app, this would save to a database
    console.log('Quiz result saved:', result);
  };

  const value: UserContextType = {
    user,
    updateUser,
    addXP,
    completeLesson,
    addAchievement,
    incrementStreak,
    resetStreak,
    saveQuizResult
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Flame, Star, Trophy, User, Settings } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import ProgressBar from './ProgressBar';

interface HeaderProps {
  currentPage?: string;
}

const Header: React.FC<HeaderProps> = ({ currentPage = 'Learn' }) => {
  const { user } = useUser();

  const getXPForNextLevel = () => {
    if (!user) return 1000;
    return (user.level * 1000) - user.xp;
  };

  const getLevelProgress = () => {
    if (!user) return 0;
    const currentLevelXP = user.xp % 1000;
    return (currentLevelXP / 1000) * 100;
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and title */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Brain className="w-8 h-8 text-philosophy-600" />
              <h1 className="text-2xl font-bold text-gray-900">Philolingo</h1>
            </div>
            <div className="hidden md:block text-gray-400">|</div>
            <div className="hidden md:block text-lg font-medium text-gray-700">
              {currentPage}
            </div>
          </div>

          {/* User stats */}
          {user && (
            <div className="flex items-center space-x-6">
              {/* Streak */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 bg-orange-50 px-3 py-2 rounded-lg"
              >
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-orange-600">{user.streak}</span>
              </motion.div>

              {/* XP */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 bg-yellow-50 px-3 py-2 rounded-lg"
              >
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-bold text-yellow-600">{user.xp.toLocaleString()}</span>
              </motion.div>

              {/* Level progress */}
              <div className="hidden lg:flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-philosophy-600" />
                  <span className="font-bold text-philosophy-600">Level {user.level}</span>
                </div>
                <div className="w-24">
                  <ProgressBar 
                    progress={getLevelProgress()} 
                    size="sm"
                    color="philosophy"
                  />
                </div>
                <span className="text-xs text-gray-500">
                  {getXPForNextLevel()} XP to next level
                </span>
              </div>

              {/* User menu */}
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-philosophy-600 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="hidden md:block font-medium text-gray-700">
                    {user.name.split(' ')[0]}
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Settings className="w-5 h-5 text-gray-600" />
                </motion.button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile level progress */}
        {user && (
          <div className="lg:hidden pb-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Trophy className="w-4 h-4 text-philosophy-600" />
                <span className="text-sm font-bold text-philosophy-600">Level {user.level}</span>
              </div>
              <span className="text-xs text-gray-500">
                {getXPForNextLevel()} XP to next level
              </span>
            </div>
            <ProgressBar 
              progress={getLevelProgress()} 
              size="sm"
              color="philosophy"
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
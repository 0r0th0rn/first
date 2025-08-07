import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { philosophyUnits } from '../data/curriculum';
import { useUser } from '../contexts/UserContext';
import Header from '../components/Header';
import UnitCard from '../components/UnitCard';
import LessonListPage from './LessonListPage';

const HomePage: React.FC = () => {
  const { user } = useUser();
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);

  if (selectedUnit) {
    const unit = philosophyUnits.find(u => u.id === selectedUnit);
    if (unit) {
      return (
        <LessonListPage
          unit={unit}
          onBack={() => setSelectedUnit(null)}
        />
      );
    }
  }

  const handleUnitClick = (unitId: string) => {
    const unit = philosophyUnits.find(u => u.id === unitId);
    if (unit && !unit.isLocked) {
      setSelectedUnit(unitId);
    }
  };

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';

    return `${greeting}, ${user?.name.split(' ')[0] || 'Philosopher'}!`;
  };

  const getTotalProgress = () => {
    if (!user) return 0;
    const totalLessons = philosophyUnits.reduce((sum, unit) => sum + unit.lessons.length, 0);
    const completedLessons = user.completedLessons.length;
    return totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="Learn" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {getWelcomeMessage()}
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Continue your philosophical journey through the ages
          </p>
          
          {user && (
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                <span className="text-sm font-medium text-gray-900">
                  {Math.round(getTotalProgress())}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-philosophy-500 to-philosophy-600 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${getTotalProgress()}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>
          )}
        </motion.div>

        {/* Daily streak section */}
        {user && user.streak > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 mb-8 text-white text-center"
          >
            <div className="flex items-center justify-center space-x-2 mb-2">
              <span className="text-2xl">🔥</span>
              <h3 className="text-xl font-bold">
                {user.streak} Day Streak!
              </h3>
            </div>
            <p className="text-orange-100">
              Keep it going! Complete a lesson today to maintain your streak.
            </p>
          </motion.div>
        )}

        {/* Units grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {philosophyUnits.map((unit, index) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              index={index}
              onClick={() => handleUnitClick(unit.id)}
            />
          ))}
        </div>

        {/* Getting started section for new users */}
        {user && user.completedLessons.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 bg-philosophy-50 border border-philosophy-200 rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-philosophy-900 mb-4">
              Welcome to Your Philosophy Journey! 🎓
            </h3>
            <p className="text-philosophy-700 mb-6 max-w-2xl mx-auto">
              Start with Ancient Philosophy to learn the foundational concepts that shaped 
              Western thought. Each lesson builds upon the previous one, guiding you through 
              thousands of years of philosophical wisdom.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleUnitClick('ancient')}
              className="btn-primary text-lg px-8 py-3"
            >
              Start with Ancient Philosophy
            </motion.button>
          </motion.div>
        )}

        {/* Philosophy quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <blockquote className="text-lg italic text-gray-600 max-w-2xl mx-auto">
            "The unexamined life is not worth living."
          </blockquote>
          <cite className="text-philosophy-600 font-medium mt-2 block">
            — Socrates
          </cite>
        </motion.div>
      </main>
    </div>
  );
};

export default HomePage;
import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Trophy, BookOpen } from 'lucide-react';
import { PhilosophyUnit } from '../types';
import ProgressBar from './ProgressBar';
import { useUser } from '../contexts/UserContext';

interface UnitCardProps {
  unit: PhilosophyUnit;
  onClick: () => void;
  index: number;
}

const UnitCard: React.FC<UnitCardProps> = ({ unit, onClick, index }) => {
  const { user } = useUser();
  
  const completedLessons = unit.lessons.filter(lesson => 
    user?.completedLessons.includes(lesson.id)
  ).length;
  
  const progressPercentage = unit.lessons.length > 0 
    ? (completedLessons / unit.lessons.length) * 100 
    : 0;

  const isCompleted = completedLessons === unit.lessons.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: unit.isLocked ? 1 : 1.02 }}
      whileTap={{ scale: unit.isLocked ? 1 : 0.98 }}
      className={`card cursor-pointer relative overflow-hidden ${
        unit.isLocked 
          ? 'opacity-60 cursor-not-allowed' 
          : 'hover:shadow-lg'
      }`}
      onClick={unit.isLocked ? undefined : onClick}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${unit.color} opacity-10`} />
      
      {/* Lock overlay */}
      {unit.isLocked && (
        <div className="absolute inset-0 bg-gray-100 bg-opacity-50 flex items-center justify-center z-10">
          <Lock className="w-8 h-8 text-gray-400" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-0">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="text-4xl">{unit.icon}</div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{unit.name}</h3>
              <p className="text-sm text-gray-600 font-medium">{unit.era}</p>
            </div>
          </div>
          
          {isCompleted && (
            <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 rounded-full">
              <Trophy className="w-5 h-5 text-yellow-600" />
            </div>
          )}
        </div>

        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {unit.description}
        </p>

        {/* Progress section */}
        <div className="space-y-3">
          <ProgressBar 
            progress={progressPercentage} 
            size="sm"
            className="mb-2"
          />
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-gray-600">
              <BookOpen className="w-4 h-4" />
              <span>{completedLessons}/{unit.lessons.length} lessons</span>
            </div>
            
            <div className="text-philosophy-600 font-medium">
              {Math.round(progressPercentage)}% complete
            </div>
          </div>
        </div>

        {/* Difficulty badges */}
        <div className="flex flex-wrap gap-1 mt-4">
          {Array.from(new Set(unit.lessons.map(l => l.difficulty))).map(difficulty => (
            <span
              key={difficulty}
              className={`px-2 py-1 text-xs font-medium rounded-full ${
                difficulty === 'beginner' 
                  ? 'bg-green-100 text-green-700'
                  : difficulty === 'intermediate'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {difficulty}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default UnitCard;
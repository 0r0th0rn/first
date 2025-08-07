import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, Star, Clock } from 'lucide-react';
import { Lesson } from '../types';
import { useUser } from '../contexts/UserContext';

interface LessonCardProps {
  lesson: Lesson;
  onClick: () => void;
  index: number;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onClick, index }) => {
  const { user } = useUser();
  const isCompleted = user?.completedLessons.includes(lesson.id) || false;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-600 bg-green-100';
      case 'intermediate':
        return 'text-yellow-600 bg-yellow-100';
      case 'advanced':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getEstimatedTime = () => {
    const exerciseCount = lesson.exercises.length;
    return `${Math.max(5, exerciseCount * 2)} min`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="card cursor-pointer hover:shadow-lg relative overflow-hidden"
      onClick={onClick}
    >
      {/* Completion indicator */}
      {isCompleted && (
        <div className="absolute top-4 right-4 z-10">
          <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
        </div>
      )}

      <div className="flex items-start space-x-4">
        {/* Play button */}
        <div className="flex-shrink-0">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
            isCompleted 
              ? 'bg-green-100 text-green-600' 
              : 'bg-philosophy-100 text-philosophy-600'
          }`}>
            {isCompleted ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {lesson.title}
            </h3>
          </div>

          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {lesson.description}
          </p>

          {/* Meta information */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Difficulty badge */}
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(lesson.difficulty)}`}>
                {lesson.difficulty}
              </span>

              {/* Time estimate */}
              <div className="flex items-center space-x-1 text-gray-500">
                <Clock className="w-3 h-3" />
                <span className="text-xs">{getEstimatedTime()}</span>
              </div>

              {/* Exercise count */}
              <div className="flex items-center space-x-1 text-gray-500">
                <span className="text-xs">{lesson.exercises.length} exercises</span>
              </div>
            </div>

            {/* XP reward */}
            <div className="flex items-center space-x-1 text-philosophy-600">
              <Star className="w-4 h-4" />
              <span className="text-sm font-medium">+{lesson.xpReward} XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar for partially completed lessons */}
      {!isCompleted && lesson.exercises.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Ready to start</span>
            <span>0/{lesson.exercises.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div className="bg-philosophy-600 h-1 rounded-full w-0" />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default LessonCard;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Clock, Star } from 'lucide-react';
import { PhilosophyUnit } from '../types';
import { useUser } from '../contexts/UserContext';
import LessonCard from '../components/LessonCard';
import LessonInterface from '../components/LessonInterface';
import ProgressBar from '../components/ProgressBar';

interface LessonListPageProps {
  unit: PhilosophyUnit;
  onBack: () => void;
}

const LessonListPage: React.FC<LessonListPageProps> = ({ unit, onBack }) => {
  const { user } = useUser();
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const selectedLesson = selectedLessonId 
    ? unit.lessons.find(l => l.id === selectedLessonId)
    : null;

  if (selectedLesson) {
    return (
      <LessonInterface
        lesson={selectedLesson}
        onComplete={() => setSelectedLessonId(null)}
        onExit={() => setSelectedLessonId(null)}
      />
    );
  }

  const completedLessons = unit.lessons.filter(lesson => 
    user?.completedLessons.includes(lesson.id)
  ).length;

  const progressPercentage = unit.lessons.length > 0 
    ? (completedLessons / unit.lessons.length) * 100 
    : 0;

  const totalXP = unit.lessons.reduce((sum, lesson) => sum + lesson.xpReward, 0);
  const earnedXP = unit.lessons
    .filter(lesson => user?.completedLessons.includes(lesson.id))
    .reduce((sum, lesson) => sum + lesson.xpReward, 0);

  const estimatedTime = unit.lessons.reduce((sum, lesson) => {
    return sum + Math.max(5, lesson.exercises.length * 2);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Units</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-4 mb-6 lg:mb-0">
              <div className="text-5xl">{unit.icon}</div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{unit.name}</h1>
                <p className="text-gray-600 text-lg">{unit.description}</p>
                <div className="flex items-center space-x-1 mt-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium">
                    {unit.era}
                  </span>
                </div>
              </div>
            </div>

            {/* Unit stats */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="text-center lg:text-right">
                <div className="text-2xl font-bold text-gray-900">
                  {completedLessons}/{unit.lessons.length}
                </div>
                <div className="text-sm text-gray-600">Lessons Complete</div>
              </div>
              <div className="text-center lg:text-right">
                <div className="text-2xl font-bold text-philosophy-600">
                  {earnedXP}/{totalXP}
                </div>
                <div className="text-sm text-gray-600">XP Earned</div>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <ProgressBar 
              progress={progressPercentage} 
              showLabel 
              size="md"
            />
          </div>
        </div>
      </div>

      {/* Unit overview */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-5 h-5 text-philosophy-600" />
              <div>
                <div className="font-semibold text-gray-900">{unit.lessons.length} Lessons</div>
                <div className="text-sm text-gray-600">In this unit</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <div className="font-semibold text-gray-900">~{estimatedTime} minutes</div>
                <div className="text-sm text-gray-600">Estimated time</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3">
              <Star className="w-5 h-5 text-yellow-600" />
              <div>
                <div className="font-semibold text-gray-900">{totalXP} XP</div>
                <div className="text-sm text-gray-600">Total possible</div>
              </div>
            </div>
          </div>
        </div>

        {/* Completion celebration */}
        {progressPercentage === 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 mb-8 text-white text-center"
          >
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl font-bold mb-2">Unit Complete!</h3>
            <p className="text-green-100">
              Congratulations! You've mastered {unit.name}. The next unit is now unlocked!
            </p>
          </motion.div>
        )}

        {/* Lessons list */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Lessons</h2>
          
          {unit.lessons.map((lesson, index) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              index={index}
              onClick={() => setSelectedLessonId(lesson.id)}
            />
          ))}
        </div>

        {/* Unit completion reward */}
        {progressPercentage > 0 && progressPercentage < 100 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-philosophy-50 border border-philosophy-200 rounded-2xl p-6 text-center"
          >
            <h3 className="text-lg font-bold text-philosophy-900 mb-2">
              Keep Going! 💪
            </h3>
            <p className="text-philosophy-700 mb-4">
              Complete {unit.lessons.length - completedLessons} more lesson{unit.lessons.length - completedLessons !== 1 ? 's' : ''} to unlock the next unit and earn bonus XP!
            </p>
            <div className="text-sm text-philosophy-600">
              Bonus: +{Math.round(totalXP * 0.1)} XP for unit completion
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LessonListPage;
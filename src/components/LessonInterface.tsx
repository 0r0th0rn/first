import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Trophy, Star } from 'lucide-react';
import { Lesson, Exercise } from '../types';
import { useUser } from '../contexts/UserContext';
import ProgressBar from './ProgressBar';
import MultipleChoiceExercise from './exercises/MultipleChoiceExercise';
import FillBlankExercise from './exercises/FillBlankExercise';
import TrueFalseExercise from './exercises/TrueFalseExercise';

interface LessonInterfaceProps {
  lesson: Lesson;
  onComplete: () => void;
  onExit: () => void;
}

const LessonInterface: React.FC<LessonInterfaceProps> = ({
  lesson,
  onComplete,
  onExit
}) => {
  const { completeLesson, incrementStreak } = useUser();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, { answer: string | string[], isCorrect: boolean }>>({});
  const [showResult, setShowResult] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentExercise = lesson.exercises[currentExerciseIndex];
  const progress = ((currentExerciseIndex + 1) / lesson.exercises.length) * 100;
  const correctAnswers = Object.values(exerciseAnswers).filter(a => a.isCorrect).length;
  const totalAnswered = Object.keys(exerciseAnswers).length;

  useEffect(() => {
    if (totalAnswered === lesson.exercises.length) {
      setIsCompleted(true);
    }
  }, [totalAnswered, lesson.exercises.length]);

  const handleAnswer = (answer: string | string[], isCorrect: boolean) => {
    setExerciseAnswers(prev => ({
      ...prev,
      [currentExercise.id]: { answer, isCorrect }
    }));
    setShowResult(true);

    // Auto-advance after a delay
    setTimeout(() => {
      if (currentExerciseIndex < lesson.exercises.length - 1) {
        handleNext();
      }
    }, 2000);
  };

  const handleNext = () => {
    if (currentExerciseIndex < lesson.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setShowResult(false);
    }
  };

  const handlePrevious = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
      setShowResult(false);
    }
  };

  const handleComplete = () => {
    const score = (correctAnswers / lesson.exercises.length) * 100;
    
    if (score >= 70) { // Pass threshold
      completeLesson(lesson.id, lesson.xpReward);
      incrementStreak();
    }
    
    onComplete();
  };

  const handleRestart = () => {
    setCurrentExerciseIndex(0);
    setExerciseAnswers({});
    setShowResult(false);
    setIsCompleted(false);
  };

  const renderExercise = () => {
    if (!currentExercise) return null;

    const commonProps = {
      exercise: currentExercise,
      onAnswer: handleAnswer,
      showResult
    };

    switch (currentExercise.type) {
      case 'multiple-choice':
        return <MultipleChoiceExercise {...commonProps} />;
      case 'fill-blank':
        return <FillBlankExercise {...commonProps} />;
      case 'true-false':
        return <TrueFalseExercise {...commonProps} />;
      default:
        return <div>Unsupported exercise type</div>;
    }
  };

  if (isCompleted) {
    const score = (correctAnswers / lesson.exercises.length) * 100;
    const passed = score >= 70;

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="mb-6">
            {passed ? (
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-green-600" />
              </div>
            ) : (
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-10 h-10 text-yellow-600" />
              </div>
            )}
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {passed ? 'Lesson Complete!' : 'Keep Practicing!'}
            </h2>
            
            <p className="text-gray-600">
              You scored {correctAnswers}/{lesson.exercises.length} ({Math.round(score)}%)
            </p>
          </div>

          {passed && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-center space-x-2 text-green-700">
                <Star className="w-5 h-5" />
                <span className="font-medium">+{lesson.xpReward} XP earned!</span>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {passed ? (
              <button
                onClick={handleComplete}
                className="btn-primary w-full"
              >
                Continue Learning
              </button>
            ) : (
              <button
                onClick={handleRestart}
                className="btn-primary w-full"
              >
                Try Again
              </button>
            )}
            
            <button
              onClick={onExit}
              className="btn-secondary w-full"
            >
              Back to Lessons
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onExit}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Exit</span>
            </button>
            
            <h1 className="text-lg font-semibold text-gray-900">
              {lesson.title}
            </h1>
            
            <div className="text-sm text-gray-500">
              {currentExerciseIndex + 1} / {lesson.exercises.length}
            </div>
          </div>
          
          <ProgressBar progress={progress} size="sm" />
        </div>
      </div>

      {/* Exercise content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExerciseIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
          >
            {renderExercise()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentExerciseIndex === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={currentExerciseIndex === lesson.exercises.length - 1 || !exerciseAnswers[currentExercise?.id]}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonInterface;
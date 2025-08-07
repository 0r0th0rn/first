import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Exercise } from '../../types';

interface TrueFalseExerciseProps {
  exercise: Exercise;
  onAnswer: (answer: string, isCorrect: boolean) => void;
  showResult: boolean;
}

const TrueFalseExercise: React.FC<TrueFalseExerciseProps> = ({
  exercise,
  onAnswer,
  showResult
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleOptionClick = (answer: string) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(answer);
    setHasAnswered(true);
    const isCorrect = answer.toLowerCase() === exercise.correctAnswer.toString().toLowerCase();
    onAnswer(answer, isCorrect);
  };

  const getOptionStyle = (option: string) => {
    if (!hasAnswered) {
      return 'border-gray-200 hover:border-philosophy-300 hover:bg-philosophy-50';
    }
    
    const correctAnswer = exercise.correctAnswer.toString().toLowerCase();
    if (option.toLowerCase() === correctAnswer) {
      return 'border-green-500 bg-green-50 text-green-700';
    }
    
    if (option.toLowerCase() === selectedAnswer.toLowerCase() && option.toLowerCase() !== correctAnswer) {
      return 'border-red-500 bg-red-50 text-red-700';
    }
    
    return 'border-gray-200 bg-gray-50 text-gray-500';
  };

  const getOptionIcon = (option: string) => {
    if (!hasAnswered) return null;
    
    const correctAnswer = exercise.correctAnswer.toString().toLowerCase();
    if (option.toLowerCase() === correctAnswer) {
      return <Check className="w-5 h-5 text-green-600" />;
    }
    
    if (option.toLowerCase() === selectedAnswer.toLowerCase() && option.toLowerCase() !== correctAnswer) {
      return <X className="w-5 h-5 text-red-600" />;
    }
    
    return null;
  };

  const options = ['True', 'False'];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {exercise.question}
        </h2>
        <p className="text-gray-600">Select True or False</p>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {options.map((option, index) => (
          <motion.button
            key={option}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={!hasAnswered ? { scale: 1.05 } : {}}
            whileTap={!hasAnswered ? { scale: 0.95 } : {}}
            onClick={() => handleOptionClick(option)}
            disabled={hasAnswered}
            className={`p-6 text-center border-2 rounded-xl transition-all duration-200 flex flex-col items-center justify-center space-y-2 ${getOptionStyle(option)}`}
          >
            <span className="text-2xl font-bold">{option}</span>
            <AnimatePresence>
              {getOptionIcon(option) && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  {getOptionIcon(option)}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {showResult && exercise.explanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-blue-50 border border-blue-200 rounded-xl p-4"
          >
            <h3 className="font-semibold text-blue-900 mb-2">Explanation</h3>
            <p className="text-blue-800">{exercise.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TrueFalseExercise;
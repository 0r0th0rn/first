import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Exercise } from '../../types';

interface FillBlankExerciseProps {
  exercise: Exercise;
  onAnswer: (answer: string, isCorrect: boolean) => void;
  showResult: boolean;
}

const FillBlankExercise: React.FC<FillBlankExerciseProps> = ({
  exercise,
  onAnswer,
  showResult
}) => {
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleSubmit = () => {
    if (hasAnswered || !userAnswer.trim()) return;
    
    setHasAnswered(true);
    const isCorrect = userAnswer.toLowerCase().trim() === exercise.correctAnswer.toString().toLowerCase().trim();
    onAnswer(userAnswer, isCorrect);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const renderQuestionWithBlank = () => {
    const questionParts = exercise.question.split('_______');
    if (questionParts.length === 2) {
      return (
        <div className="text-2xl font-bold text-gray-900 mb-6 text-center">
          {questionParts[0]}
          <span className="inline-block mx-2">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={hasAnswered}
              className={`border-b-2 bg-transparent text-center min-w-32 px-2 py-1 focus:outline-none transition-colors ${
                hasAnswered
                  ? userAnswer.toLowerCase().trim() === exercise.correctAnswer.toString().toLowerCase().trim()
                    ? 'border-green-500 text-green-700'
                    : 'border-red-500 text-red-700'
                  : 'border-philosophy-400 focus:border-philosophy-600'
              }`}
              placeholder="..."
            />
          </span>
          {questionParts[1]}
        </div>
      );
    }
    
    return <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{exercise.question}</h2>;
  };

  const getResultIcon = () => {
    if (!hasAnswered) return null;
    
    const isCorrect = userAnswer.toLowerCase().trim() === exercise.correctAnswer.toString().toLowerCase().trim();
    return isCorrect ? (
      <Check className="w-6 h-6 text-green-600" />
    ) : (
      <X className="w-6 h-6 text-red-600" />
    );
  };

  const getResultMessage = () => {
    if (!hasAnswered) return null;
    
    const isCorrect = userAnswer.toLowerCase().trim() === exercise.correctAnswer.toString().toLowerCase().trim();
    return isCorrect ? (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="flex items-center justify-center space-x-2 text-green-700 font-medium"
      >
        <Check className="w-5 h-5" />
        <span>Correct!</span>
      </motion.div>
    ) : (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="flex items-center justify-center space-x-2 text-red-700 font-medium"
      >
        <X className="w-5 h-5" />
        <span>The correct answer is: "{exercise.correctAnswer}"</span>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {renderQuestionWithBlank()}

      {/* Submit button */}
      {!hasAnswered && (
        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            disabled={!userAnswer.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Answer
          </motion.button>
        </div>
      )}

      {/* Result */}
      <AnimatePresence>
        {hasAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {getResultMessage()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Explanation */}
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

export default FillBlankExercise;
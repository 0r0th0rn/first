import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0-100
  className?: string;
  showLabel?: boolean;
  color?: 'primary' | 'philosophy' | 'success';
  size?: 'sm' | 'md' | 'lg';
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  className = '',
  showLabel = false,
  color = 'philosophy',
  size = 'md'
}) => {
  const getColorClasses = () => {
    switch (color) {
      case 'primary':
        return 'from-primary-500 to-primary-600';
      case 'success':
        return 'from-green-500 to-green-600';
      case 'philosophy':
      default:
        return 'from-philosophy-500 to-philosophy-600';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'h-2';
      case 'lg':
        return 'h-4';
      case 'md':
      default:
        return 'h-3';
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-900">{Math.round(progress)}%</span>
        </div>
      )}
      <div className={`progress-bar ${getSizeClasses()}`}>
        <motion.div
          className={`progress-fill bg-gradient-to-r ${getColorClasses()}`}
          initial={{ width: '0%' }}
          animate={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
import React from 'react';

interface ProgressBarProps {
  currentLevel: number;
  totalLevels: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentLevel, totalLevels }) => {
  const progressPercentage = (currentLevel / totalLevels) * 100;

  return (
    <div className="w-full mb-6">
      <div className="flex justify-between mb-1 text-sm font-medium text-cyan-300">
        <span>Progress</span>
        <span>{currentLevel} / {totalLevels}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div 
          className="bg-cyan-400 h-2.5 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};
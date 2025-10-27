import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cyan-400"></div>
      <p className="mt-4 text-lg text-gray-300 font-semibold">Generating Your Next Challenge...</p>
      <p className="mt-2 text-sm text-gray-500">Our AI Math Tutor is crafting a unique problem just for you.</p>
    </div>
  );
};

import React from 'react';
import { SparklesIcon } from './icons';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-auto">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
        <div className="absolute inset-0 border-t-4 border-indigo-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <SparklesIcon className="w-10 h-10 text-indigo-500 animate-pulse" />
        </div>
      </div>
      <h2 className="mt-6 text-2xl font-bold text-gray-800">Creating Your Look...</h2>
      <p className="mt-2 text-gray-500">
        Our AI stylist is analyzing your item and curating the perfect outfits. This may take a moment.
      </p>
    </div>
  );
};

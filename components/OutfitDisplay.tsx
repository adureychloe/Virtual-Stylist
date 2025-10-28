
import React from 'react';
import { OutfitStyle } from '../types';

interface OutfitDisplayProps {
  originalImage: string;
  generatedOutfits: string[];
  onReset: () => void;
}

const outfitStyles = [OutfitStyle.Casual, OutfitStyle.Business, OutfitStyle.NightOut];

const OutfitCard: React.FC<{ imageSrc: string; title: string; isOriginal?: boolean }> = ({ imageSrc, title, isOriginal = false }) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
    <div className="relative pt-[100%]">
      <img src={imageSrc} alt={title} className="absolute top-0 left-0 w-full h-full object-cover" />
    </div>
    <div className={`p-4 text-center ${isOriginal ? 'bg-gray-800 text-white' : 'bg-indigo-600 text-white'}`}>
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
  </div>
);

export const OutfitDisplay: React.FC<OutfitDisplayProps> = ({ originalImage, generatedOutfits, onReset }) => {
  return (
    <div className="w-full max-w-7xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Your AI-Styled Outfits</h2>
      <p className="text-gray-500 mb-8 md:mb-12">Here are three ways to wear your item.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
        <OutfitCard imageSrc={originalImage} title="Your Item" isOriginal />
        {generatedOutfits.map((outfit, index) => (
          <OutfitCard key={index} imageSrc={`data:image/png;base64,${outfit}`} title={outfitStyles[index]} />
        ))}
      </div>

      <button
        onClick={onReset}
        className="bg-gray-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
      >
        Try Another Item
      </button>
    </div>
  );
};

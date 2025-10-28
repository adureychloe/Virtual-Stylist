import React, { useState, useCallback } from 'react';
import { AppState } from './types';
import { generateAllOutfits } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import { ImageUploader } from './components/ImageUploader';
import { OutfitDisplay } from './components/OutfitDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.Idle);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedOutfits, setGeneratedOutfits] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (file: File) => {
    setAppState(AppState.Processing);
    setError(null);

    const fullDataUrl = URL.createObjectURL(file);
    setUploadedImage(fullDataUrl);

    try {
      const base64Data = await fileToBase64(file);
      const outfits = await generateAllOutfits(base64Data, file.type);
      setGeneratedOutfits(outfits);
      setAppState(AppState.Success);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(err);
      setError(errorMessage);
      setAppState(AppState.Error);
    }
  }, []);

  const handleReset = () => {
    setAppState(AppState.Idle);
    setUploadedImage(null);
    setGeneratedOutfits([]);
    setError(null);
  };
  
  const renderContent = () => {
    switch (appState) {
      case AppState.Processing:
        return <LoadingSpinner />;
      case AppState.Success:
        if (uploadedImage && generatedOutfits.length > 0) {
          return (
            <OutfitDisplay
              originalImage={uploadedImage}
              generatedOutfits={generatedOutfits}
              onReset={handleReset}
            />
          );
        }
        // Fallback to error if data is missing
        setAppState(AppState.Error);
        setError("Something went wrong displaying the results.");
        return null;
      case AppState.Error:
        return (
          <div className="text-center bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-red-600 mb-4">Oops! Something went wrong.</h3>
            <p className="text-gray-600 mb-6">{error || 'Could not generate outfits. Please try again.'}</p>
            <button
              onClick={handleReset}
              className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        );
      case AppState.Idle:
      default:
        // FIX: Hardcoded `isProcessing` to `false` in the `Idle` state to resolve a TypeScript error. The original comparison was redundant as the app is never processing while idle.
        return <ImageUploader onGenerate={handleGenerate} isProcessing={false} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
       <header className="text-center mb-10">
        <div className="inline-flex items-center mb-2">
            <SparklesIcon className="w-8 h-8 md:w-10 md:h-10 text-indigo-500 mr-3" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 tracking-tight">Virtual Stylist AI</h1>
        </div>
        <p className="text-lg text-gray-500 max-w-2xl">Can't figure out what to wear? Let AI be your personal stylist.</p>
      </header>
      <main className="w-full">
        {renderContent()}
      </main>
      <footer className="text-center mt-10 text-gray-400 text-sm">
        <p>Powered by Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;

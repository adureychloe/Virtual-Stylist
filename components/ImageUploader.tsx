
import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon, SparklesIcon } from './icons';

interface ImageUploaderProps {
  onGenerate: (file: File) => void;
  isProcessing: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onGenerate, isProcessing }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      alert("Please select a valid image file.");
    }
  };

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragOver(false);
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    } else {
        alert("Please drop a valid image file.");
    }
  }, []);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragOver(true);
  };
    
  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setDragOver(false);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleGenerateClick = () => {
    if (selectedFile) {
      onGenerate(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8 text-center transition-all duration-300">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Upload Your Item</h2>
      <p className="text-gray-500 mb-6">Let's find the perfect outfit for your clothing item.</p>

      <div
        onClick={!previewUrl ? triggerFileSelect : undefined}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative group w-full h-64 md:h-80 border-2 border-dashed rounded-xl flex items-center justify-center transition-all duration-300 ${dragOver ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'} ${!previewUrl ? 'cursor-pointer' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        {previewUrl ? (
          <>
            <img src={previewUrl} alt="Preview" className="w-full h-full object-contain rounded-xl p-2" />
            <button
              onClick={triggerFileSelect}
              className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white rounded-full p-2 text-sm font-semibold shadow transition-transform duration-200 hover:scale-105"
            >
              Change
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center text-gray-400 group-hover:text-indigo-500 transition-colors">
            <UploadIcon className="w-12 h-12 mb-2" />
            <span className="font-semibold">Click to upload or drag & drop</span>
            <span className="text-sm">PNG, JPG, WEBP, etc.</span>
          </div>
        )}
      </div>

      <button
        onClick={handleGenerateClick}
        disabled={!selectedFile || isProcessing}
        className="w-full mt-8 bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-300 transform hover:scale-105 disabled:scale-100"
      >
        <SparklesIcon className="w-5 h-5 mr-2" />
        {isProcessing ? 'Styling...' : 'Generate Outfits'}
      </button>
    </div>
  );
};

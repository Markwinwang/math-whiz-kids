import React from 'react';
import { Bot, Sparkles } from 'lucide-react';

interface MascotProps {
  message: string;
  emotion: 'happy' | 'neutral' | 'sad' | 'excited';
}

export const Mascot: React.FC<MascotProps> = ({ message, emotion }) => {
  const getColors = () => {
    switch (emotion) {
      case 'happy': return 'bg-green-100 text-green-600 border-green-200';
      case 'excited': return 'bg-yellow-100 text-yellow-600 border-yellow-200';
      case 'sad': return 'bg-red-100 text-red-600 border-red-200';
      default: return 'bg-blue-100 text-blue-600 border-blue-200';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* Speech Bubble */}
      <div className={`relative mb-4 p-4 rounded-2xl border-2 shadow-sm max-w-[250px] text-center transition-all duration-300 ${getColors()}`}>
        <p className="font-bold text-lg leading-snug">{message}</p>
        <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 border-b-2 border-r-2 bg-inherit border-inherit`}></div>
      </div>

      {/* Mascot Icon */}
      <div className={`relative w-24 h-24 transition-transform duration-500 ${emotion === 'excited' ? 'animate-bounce' : 'animate-bounce-slow'}`}>
        <div className={`w-full h-full rounded-full flex items-center justify-center shadow-lg border-4 bg-white ${emotion === 'sad' ? 'border-red-400' : 'border-blue-400'}`}>
           <Bot size={64} className={`${emotion === 'sad' ? 'text-red-400' : 'text-blue-500'}`} />
        </div>
        
        {/* Decorative elements */}
        {(emotion === 'happy' || emotion === 'excited') && (
          <>
            <Sparkles className="absolute -top-2 -right-2 text-yellow-400 animate-pulse" size={24} />
            <Sparkles className="absolute bottom-0 -left-2 text-yellow-400 animate-pulse delay-75" size={20} />
          </>
        )}
      </div>
    </div>
  );
};
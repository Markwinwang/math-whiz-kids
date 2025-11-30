import React from 'react';
import { Delete, Eraser } from 'lucide-react';

interface KeypadProps {
  onPress: (val: string) => void;
  onDelete: () => void;
  onClear: () => void;
  onSubmit: () => void;
  disabled: boolean;
}

export const Keypad: React.FC<KeypadProps> = ({ onPress, onDelete, onClear, onSubmit, disabled }) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  return (
    <div className="w-full max-w-sm grid grid-cols-3 gap-3 p-4 bg-white/50 rounded-3xl shadow-inner border border-white">
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => onPress(key)}
          disabled={disabled}
          className="h-16 rounded-2xl bg-white shadow-[0_4px_0_0_rgba(0,0,0,0.1)] active:shadow-none active:translate-y-[4px] border-2 border-slate-100 text-2xl font-bold text-slate-600 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {key}
        </button>
      ))}
      <button
        onClick={onDelete}
        disabled={disabled}
        className="h-16 rounded-2xl bg-orange-100 shadow-[0_4px_0_0_rgba(251,146,60,0.3)] active:shadow-none active:translate-y-[4px] border-2 border-orange-200 text-orange-600 flex items-center justify-center hover:bg-orange-200 transition-all disabled:opacity-50"
      >
        <Delete />
      </button>
      <button
        onClick={onSubmit}
        disabled={disabled}
        className="col-span-2 h-16 rounded-2xl bg-green-400 shadow-[0_4px_0_0_rgba(21,128,61,0.3)] active:shadow-none active:translate-y-[4px] border-2 border-green-500 text-white text-2xl font-bold flex items-center justify-center hover:bg-green-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        OK!
      </button>
    </div>
  );
};
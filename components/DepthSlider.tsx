import React from 'react';
import type { RewriteDepth } from '../App';

interface DepthSliderProps {
  value: RewriteDepth;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
}

const depthLevels: { value: RewriteDepth, label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'medium', label: 'Medium' },
  { value: 'full', label: 'Full Re-expression' },
];

const DepthSlider: React.FC<DepthSliderProps> = ({ value, onChange, disabled }) => {
  const valueMap: Record<RewriteDepth, number> = { 'light': 0, 'medium': 1, 'full': 2 };
  const numericValue = valueMap[value];
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const index = parseInt(e.target.value, 10);
    const selectedDepth = depthLevels[index].value;
    // Create a synthetic event to pass to the parent onChange
    const syntheticEvent = {
        ...e,
        target: { ...e.target, value: selectedDepth },
    };
    onChange(syntheticEvent as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <div className="space-y-3">
      <label htmlFor="depth-slider" className="block text-sm font-medium text-gray-300">
        Rewrite Depth: <span className="font-bold text-blue-400">{depthLevels[numericValue].label}</span>
      </label>
      <div className="relative">
        <input
          id="depth-slider"
          type="range"
          min="0"
          max="2"
          step="1"
          value={numericValue}
          onChange={handleSliderChange}
          disabled={disabled}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:cursor-not-allowed disabled:accent-blue-500/50"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1.5 px-1">
          {depthLevels.map((level) => (
            <span key={level.value} className="w-1/3 text-center">
                {level.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DepthSlider;
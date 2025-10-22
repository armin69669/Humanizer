import React from 'react';

interface TextAreaInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  disabled: boolean;
}

const TextAreaInput: React.FC<TextAreaInputProps> = ({ value, onChange, placeholder, disabled }) => {
  return (
    <div>
      <label htmlFor="ai-text-input" className="sr-only">
        AI Text Input
      </label>
      <textarea
        id="ai-text-input"
        rows={10}
        className="w-full p-4 bg-gray-900/50 text-gray-200 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-y disabled:bg-gray-800 disabled:cursor-not-allowed placeholder-gray-500"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  );
};

export default TextAreaInput;
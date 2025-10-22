import React from 'react';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="p-3 bg-red-900/30 border border-red-500/50 text-red-300 rounded-lg text-center animate-fade-in">
      {message}
    </div>
  );
};

export default ErrorMessage;
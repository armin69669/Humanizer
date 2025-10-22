import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-100 tracking-tight" style={{textShadow: '0 2px 10px rgba(0,0,0,0.3)'}}>
        <span className="text-blue-500">Human</span>Textify
      </h1>
      <p className="mt-2 text-lg text-gray-400">
        Transform AI text into natural, human-like writing.
      </p>
    </header>
  );
};

export default Header;
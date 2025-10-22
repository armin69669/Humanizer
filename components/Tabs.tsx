import React from 'react';
import type { ActiveTab } from '../App';

interface TabsProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, onTabChange }) => {
  const getButtonClasses = (tabName: ActiveTab) => {
    const baseClasses = "w-1/2 py-2.5 text-sm font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 transition-colors duration-200";
    if (activeTab === tabName) {
      return `${baseClasses} bg-blue-600 text-white shadow-md shadow-blue-500/10`;
    }
    return `${baseClasses} bg-gray-900/50 text-gray-400 hover:bg-gray-700/50 hover:text-gray-200`;
  };

  return (
    <div className="w-full bg-gray-900/60 p-1 rounded-xl flex space-x-1 border border-gray-700">
      <button
        onClick={() => onTabChange('humanizer')}
        className={getButtonClasses('humanizer')}
        aria-pressed={activeTab === 'humanizer'}
      >
        Humanize Text
      </button>
      <button
        onClick={() => onTabChange('detector')}
        className={getButtonClasses('detector')}
        aria-pressed={activeTab === 'detector'}
      >
        AI Detector
      </button>
    </div>
  );
};

export default Tabs;
import React from 'react';
import { Tab } from '../types';

interface SidebarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <aside className="fixed left-0 top-0 h-full w-20 glass-panel border-r border-white/5 z-50 flex flex-col items-center py-8 gap-10">
      <div 
        className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center neon-border-purple mb-4 cursor-pointer hover:scale-110 transition-transform relative group" 
        onClick={() => onTabChange('home')}
      >
        <span className="text-white font-bold text-2xl font-orbitron">V</span>
        {activeTab === 'home' && (
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-1 h-8 bg-purple-500 rounded-l shadow-[0_0_8px_#a855f7]" />
        )}
        <span className="absolute left-full ml-4 px-2 py-1 bg-black text-[10px] font-orbitron opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap rounded">HOME</span>
      </div>
      
      <div className="flex flex-col gap-8 flex-grow">
        <button 
          onClick={() => onTabChange('gaming')} 
          className={`group relative p-3 rounded-xl transition-all ${activeTab === 'gaming' ? 'text-blue-400 bg-blue-500/10' : 'text-gray-500 hover:text-white'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
          </svg>
          <span className="absolute left-full ml-4 px-2 py-1 bg-black text-[10px] font-orbitron opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap rounded uppercase">GAMES</span>
          {activeTab === 'gaming' && (
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-500 rounded-l shadow-[0_0_8px_#3b82f6]" />
          )}
        </button>
      </div>

      <div className="mt-auto">
        {/* Avatar and settings removed as requested */}
      </div>
    </aside>
  );
};

export default Sidebar;

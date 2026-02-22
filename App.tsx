
import React, { useState } from 'react';
import { Tab, Game } from './types';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import GameSlider from './components/GameSlider';
import GameGrid from './components/GameGrid';
import GamePlayer from './components/GamePlayer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const handleGameSelect = (game: Game) => {
    setSelectedGame(game);
    setActiveTab('gaming');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      setSelectedGame(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex">
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

      <main className="relative flex-grow ml-20">
        {activeTab === 'home' && (
          <div className="animate-in fade-in duration-700">
            <Hero />
            <GameSlider onGameSelect={handleGameSelect} />
            
            {/* Quick Stats Section */}
            <section className="py-20 bg-gradient-to-b from-transparent to-slate-900/50">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { label: 'Active Players', val: '128K+' },
                  { label: 'Total Games', val: '500+' },
                  { label: 'Daily Tournaments', val: '24' },
                  { label: 'Total Payouts', val: '$1.2M' }
                ].map((stat, i) => (
                  <div key={i} className="text-center p-8 glass-panel rounded-2xl hover:neon-border-blue transition-all">
                    <div className="text-3xl md:text-4xl font-black font-orbitron text-blue-400 mb-2">{stat.val}</div>
                    <div className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'gaming' && (
          <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto animate-in slide-in-from-bottom-10 fade-in duration-700">
            {selectedGame ? (
              <GamePlayer game={selectedGame} onClose={() => setSelectedGame(null)} />
            ) : (
              <>
                <div className="mb-12">
                  <h2 className="text-5xl font-black font-orbitron text-white mb-4 uppercase">Command Center</h2>
                  <div className="flex items-center gap-4 text-gray-400 font-orbitron tracking-widest text-sm">
                    <span className="text-purple-400">01</span> EXPLORE COLLECTION
                    <span className="w-12 h-px bg-white/10"></span>
                    <span>02</span> SELECT MISSION
                    <span className="w-12 h-px bg-white/10"></span>
                    <span>03</span> ENGAGE
                  </div>
                </div>
                
                <div className="mb-12 flex flex-wrap gap-4">
                  {['All', 'Action', 'Puzzle', 'Arcade', 'Retro'].map((cat) => (
                    <button 
                      key={cat}
                      className={`px-6 py-2 rounded-full border border-white/10 hover:border-blue-500 transition-all font-orbitron text-xs uppercase ${cat === 'All' ? 'bg-blue-600 text-white' : 'glass-panel text-gray-400'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <GameGrid onGameSelect={handleGameSelect} />
              </>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center font-bold font-orbitron">V</div>
             <span className="font-orbitron font-bold text-xl tracking-tighter">VOIDARCADE</span>
          </div>
          <p className="text-gray-500 text-sm font-light">
            © 2025 VoidArcade Systems. All rights reserved. Transmission secure.
          </p>
          <div className="flex gap-6">
            {['Discord', 'Twitter', 'Twitch'].map((social) => (
              <a key={social} href="#" className="text-gray-400 hover:text-purple-400 transition-colors font-orbitron text-xs uppercase tracking-widest">
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

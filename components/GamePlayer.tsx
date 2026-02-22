
import React from 'react';
import { Game } from '../types';

interface GamePlayerProps {
  game: Game;
  onClose: () => void;
}

const GamePlayer: React.FC<GamePlayerProps> = ({ game, onClose }) => {
  return (
    <div className="w-full flex flex-col animate-in fade-in zoom-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-full glass-panel border border-white/10 hover:border-purple-500 hover:text-purple-400 flex items-center justify-center transition-all"
          >
            ←
          </button>
          <div>
            <h3 className="text-4xl font-black font-orbitron text-white neon-text-purple uppercase">{game.title}</h3>
            <p className="text-gray-400 font-light">{game.category} Mode Activated</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs text-green-400 font-bold font-orbitron">STABLE CONNECTION</span>
            <span className="text-[10px] text-gray-500">LATENCY: 12ms</span>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
        </div>
      </div>

      <div className="relative w-full aspect-video md:aspect-[21/9] max-h-[700px] rounded-3xl overflow-hidden neon-border-purple glass-panel shadow-2xl">
        <iframe
          src={game.url}
          title={game.title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        
        {/* Decorative corner elements */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-purple-500 m-4 rounded-tl-lg pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-purple-500 m-4 rounded-tr-lg pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-purple-500 m-4 rounded-bl-lg pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-purple-500 m-4 rounded-br-lg pointer-events-none"></div>
      </div>

      <div className="mt-8 p-8 glass-panel rounded-3xl border border-white/5">
        <h4 className="text-xl font-orbitron font-bold text-white mb-4 uppercase">Intel & Objectives</h4>
        <p className="text-gray-400 leading-relaxed text-lg">
          {game.description} Immerse yourself in the void. Compete with global players and climb the leaderboard to prove your supremacy in the VoidArcade circuit.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-orbitron uppercase">Controls: Keyboard / Mouse</div>
          <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-orbitron uppercase">Players: Single Player</div>
          <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-orbitron uppercase">Rating: ★★★★★</div>
        </div>
      </div>
    </div>
  );
};

export default GamePlayer;


import React from 'react';
import { GAMES } from '../constants';
import { Game } from '../types';

interface GameGridProps {
  onGameSelect: (game: Game) => void;
}

const GameGrid: React.FC<GameGridProps> = ({ onGameSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {GAMES.map((game) => (
        <div
          key={game.id}
          className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105 hover:-translate-y-2 glass-panel neon-border-blue"
          onClick={() => onGameSelect(game)}
        >
          <img
            src={game.thumbnail}
            alt={game.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 transform transition-transform duration-500">
            <span className="text-blue-400 font-orbitron text-[10px] tracking-[0.2em] uppercase mb-2 block">
              {game.category}
            </span>
            <h4 className="text-xl font-orbitron font-bold text-white mb-2 uppercase group-hover:neon-text-purple transition-all">
              {game.title}
            </h4>
            <div className="h-0 group-hover:h-8 overflow-hidden transition-all duration-300">
              <p className="text-gray-400 text-xs line-clamp-2">
                {game.description}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-xs text-white/60 font-medium">Free To Play</span>
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.6)]">
                <span className="text-white text-sm">▶</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GameGrid;

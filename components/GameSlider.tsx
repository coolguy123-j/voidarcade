
import React, { useState, useEffect, useCallback } from 'react';
import { GAMES } from '../constants';
import { Game } from '../types';

interface GameSliderProps {
  onGameSelect: (game: Game) => void;
}

const GameSlider: React.FC<GameSliderProps> = ({ onGameSelect }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredGames = GAMES.slice(0, 4);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % featuredGames.length);
  }, [featuredGames.length]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h3 className="text-3xl font-orbitron font-bold text-white mb-2">Featured Showcase</h3>
          <div className="w-20 h-1 bg-purple-600 rounded-full shadow-[0_0_10px_#a855f7]" />
        </div>
        <div className="flex gap-2">
          {featuredGames.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentIndex === idx ? 'bg-purple-500 scale-125' : 'bg-gray-700 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative h-[450px] w-full group">
        <div className="w-full h-full overflow-hidden rounded-3xl relative glass-panel neon-border-purple">
          {featuredGames.map((game, idx) => (
            <div
              key={game.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out flex flex-col md:flex-row ${
                idx === currentIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0'
              }`}
            >
              <div className="w-full md:w-2/3 h-1/2 md:h-full relative overflow-hidden">
                <img 
                  src={game.thumbnail} 
                  alt={game.title}
                  className="w-full h-full object-cover transform transition-transform duration-[5s] hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent"></div>
              </div>
              <div className="w-full md:w-1/3 h-1/2 md:h-full p-8 md:p-12 flex flex-col justify-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-purple-400 font-orbitron text-xs tracking-widest uppercase mb-4">{game.category}</span>
                <h4 className="text-4xl md:text-5xl font-black font-orbitron text-white mb-6 leading-tight uppercase">
                  {game.title}
                </h4>
                <p className="text-gray-400 mb-8 leading-relaxed max-w-sm">
                  {game.description}
                </p>
                <button
                  onClick={() => onGameSelect(game)}
                  className="w-fit px-8 py-3 bg-white text-black font-orbitron font-bold rounded-lg hover:bg-purple-500 hover:text-white transition-all transform hover:-translate-y-1"
                >
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={() => setCurrentIndex((prev) => (prev - 1 + featuredGames.length) % featuredGames.length)}
          className="absolute top-1/2 -left-4 -translate-y-1/2 w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white z-20 hover:neon-border-purple transition-all"
        >
          ←
        </button>
        <button 
          onClick={nextSlide}
          className="absolute top-1/2 -right-4 -translate-y-1/2 w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white z-20 hover:neon-border-purple transition-all"
        >
          →
        </button>
      </div>
    </section>
  );
};

export default GameSlider;


import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>

      <div className={`text-center z-10 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-7xl md:text-9xl font-black font-orbitron tracking-tighter mb-6">
          <span className="block text-white neon-text-purple">VOID</span>
          <span className="block bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">ARCADE</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 font-light tracking-widest uppercase mb-12">
          Play. Explore. Escape.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-10 py-4 bg-purple-600 hover:bg-purple-700 text-white font-orbitron rounded-full transition-all hover:scale-105 neon-border-purple text-lg uppercase tracking-wider">
            Start Playing
          </button>
          <button className="px-10 py-4 glass-panel border-white/10 hover:border-blue-500 text-white font-orbitron rounded-full transition-all hover:scale-105 text-lg uppercase tracking-wider">
            Explore Collection
          </button>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#ffffff22 1px, transparent 0)', backgroundSize: '40px 40px' }}>
      </div>
    </section>
  );
};

export default Hero;

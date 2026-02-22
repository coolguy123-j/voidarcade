
import { Game } from './types';

export const GAMES: Game[] = [
  {
    id: 'hextris',
    title: 'Hextris',
    thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop',
    url: 'https://hextris.io/',
    description: 'A fast-paced puzzle game inspired by Tetris but on a hexagon.',
    category: 'Puzzle'
  },
  {
    id: '2048',
    title: '2048',
    thumbnail: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=800&auto=format&fit=crop',
    url: 'https://play2048.co/',
    description: 'Slide tiles and merge them to reach the 2048 tile.',
    category: 'Puzzle'
  },
  {
    id: 'tower',
    title: 'Tower Game',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop',
    url: 'https://tower-game.vercel.app/',
    description: 'Stack blocks as high as you can to build the tallest tower.',
    category: 'Arcade'
  },
  {
    id: 'clumsy-bird',
    title: 'Clumsy Bird',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    url: 'https://ellisonleao.github.io/clumsy-bird/',
    description: 'Flap your wings and avoid obstacles in this addictive arcade classic.',
    category: 'Arcade'
  },
  {
    id: 'solitaire',
    title: 'Solitaire',
    thumbnail: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=800&auto=format&fit=crop',
    url: 'https://simple-solitaire.netlify.app/',
    description: 'The classic card game to test your patience and strategy.',
    category: 'Retro'
  },
  {
    id: 'pacman',
    title: 'Pac-Man Canvas',
    thumbnail: 'https://images.unsplash.com/photo-1527690789675-4ea7d8da4fe3?q=80&w=800&auto=format&fit=crop',
    url: 'https://masonic-lodge.github.io/pacman/',
    description: 'Relive the golden age of arcade with this web-based Pac-Man.',
    category: 'Retro'
  }
];


export interface Game {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  description: string;
  category: 'Action' | 'Puzzle' | 'Arcade' | 'Retro';
}

export type Tab = 'home' | 'gaming';

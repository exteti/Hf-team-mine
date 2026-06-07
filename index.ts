export interface Player {
  id: string;
  nickname: string;
  role: 'IGL' | 'AWPer' | 'Rifler' | 'Support' | 'Entry' | 'Lurker';
  imageUrl?: string;
  steamUrl?: string;
  faceitUrl?: string;
  settings?: {
    dpi: number;
    sens: number;
    res: string;
  };
  stats?: {
    kd: number;
    winrate: number;
    matches: number;
  };
  createdAt?: string;
}

export interface Scrim {
  id: string;
  date: string;
  opponent: string;
  map: CS2Map;
  score: string;
  result: 'WIN' | 'LOSE' | 'DRAW';
  comment?: string;
  mvpPlayerId?: string;
  demoUrl?: string;
  matchUrl?: string;
  createdAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl?: string;
}

export type CS2Map =
  | 'Mirage'
  | 'Inferno'
  | 'Dust2'
  | 'Nuke'
  | 'Overpass'
  | 'Ancient'
  | 'Anubis'
  | 'Vertigo'
  | 'Cache'
  | 'Train';

export const CS2_MAPS: CS2Map[] = [
  'Mirage', 'Inferno', 'Dust2', 'Nuke', 'Overpass',
  'Ancient', 'Anubis', 'Vertigo', 'Cache', 'Train',
];

export const PLAYER_ROLES: Player['role'][] = [
  'IGL', 'AWPer', 'Rifler', 'Support', 'Entry', 'Lurker',
];

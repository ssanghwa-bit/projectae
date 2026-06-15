export interface TeamDetail {
  name: string;
  description: string;
  colorText: string;
  colorBorder: string;
  colorBg: string;
  glowClass: string;
}

export interface WorldTerm {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  isSecret: boolean;
  imageUrl?: string;
}

export interface CharacterStats {
  combat: number;
  analysis: number;
  synchronization: number;
  mobility: number;
  defense: number;
}

export interface Character {
  id: string;
  name: string;
  rank: string;
  team: 'aetherion' | 'arcadia' | 'beta';
  teamLabel: string;
  age: number;
  gender: '♀' | '♂';
  mbti: string;
  enneagram: string;
  mech?: string;
  description: string;
  stats: CharacterStats;
  specialty: string;
  avatarSeed: string;
  imageUrl: string;
}

export interface DrxWeapon {
  name: string;
  description: string;
}

export interface DrxUnit {
  id: string;
  name: string;
  code?: string;
  pilot?: string;
  classType?: string;
  specs?: string;
  height?: string;
  material?: string;
  weapons: DrxWeapon[];
  equipment?: DrxWeapon[];
  style?: string;
  interface?: string;
  notes?: string;
  imageUrl: string;
  isShip?: boolean;
}

export interface NeptiriaWeapon {
  name: string;
  description: string;
}

export interface NeptiriaUnit {
  id: string;
  name: string;
  code: string;
  classification: string;
  size: string;
  capacity?: string;
  achievements?: string;
  features: string;
  weapons: NeptiriaWeapon[];
  specialAbility?: string;
  combatRating: string;
  imageUrl: string;
}

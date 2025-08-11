import { Position } from './position';

export interface Player {
  id: number;
  name: string;
  team: string;
  position: Position;
  price?: number;
  value?: number;
  byeWeek: number;
  drafted: boolean;
  projPoints: number;
}

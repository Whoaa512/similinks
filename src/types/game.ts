export interface Puzzle {
  id: string;
  date?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  groups: Group[];
}

export interface Group {
  id: string;
  theme: string;
  tier: 1 | 2 | 3 | 4;
  items: string[];
  isVibe?: boolean;
}

export interface GameState {
  puzzle: Puzzle;
  selected: Set<string>;
  solved: string[];
  mistakes: number;
  phase: 'playing' | 'won' | 'lost';
}

export type GameAction =
  | { type: 'SELECT_ITEM'; item: string }
  | { type: 'DESELECT_ITEM'; item: string }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SUBMIT_GUESS' }
  | { type: 'SOLVE_GROUP'; groupId: string }
  | { type: 'ADD_MISTAKE' }
  | { type: 'SET_PHASE'; phase: GameState['phase'] }
  | { type: 'RESET'; puzzle: Puzzle };

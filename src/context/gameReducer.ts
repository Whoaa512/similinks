import type { GameState, GameAction, Puzzle } from '../types';

const MAX_SELECTED = 4;
const MAX_MISTAKES = 4;

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SELECT_ITEM': {
      if (state.selected.size >= MAX_SELECTED) return state;
      if (state.selected.has(action.item)) return state;
      const next = new Set(state.selected);
      next.add(action.item);
      return { ...state, selected: next };
    }

    case 'DESELECT_ITEM': {
      if (!state.selected.has(action.item)) return state;
      const next = new Set(state.selected);
      next.delete(action.item);
      return { ...state, selected: next };
    }

    case 'CLEAR_SELECTION':
      return { ...state, selected: new Set() };

    case 'SOLVE_GROUP':
      return {
        ...state,
        solved: [...state.solved, action.groupId],
        selected: new Set(),
        phase: state.solved.length + 1 >= 4 ? 'won' : state.phase,
      };

    case 'ADD_MISTAKE': {
      const newMistakes = state.mistakes + 1;
      return {
        ...state,
        mistakes: newMistakes,
        phase: newMistakes >= MAX_MISTAKES ? 'lost' : state.phase,
      };
    }

    case 'SET_PHASE':
      return { ...state, phase: action.phase };

    case 'RESET':
      return createInitialState(action.puzzle);

    default:
      return state;
  }
}

export function createInitialState(puzzle: Puzzle): GameState {
  return {
    puzzle,
    selected: new Set(),
    solved: [],
    mistakes: 0,
    phase: 'playing',
  };
}

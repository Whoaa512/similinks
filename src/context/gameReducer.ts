import type { GameState, GameAction, Puzzle, Group } from '../types';

const MAX_SELECTED = 4;
const MAX_MISTAKES = 4;

function checkGuess(
  selected: Set<string>,
  groups: Group[],
  solvedIds: Set<string>
): { type: 'correct'; groupId: string } | { type: 'one-away' } | { type: 'wrong' } {
  const selectedArr = Array.from(selected);

  for (const group of groups) {
    if (solvedIds.has(group.id)) continue;

    const matchCount = selectedArr.filter((item) => group.items.includes(item)).length;

    if (matchCount === 4) {
      return { type: 'correct', groupId: group.id };
    }
    if (matchCount === 3) {
      return { type: 'one-away' };
    }
  }

  return { type: 'wrong' };
}

function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SELECT_ITEM': {
      if (state.selected.size >= MAX_SELECTED) return state;
      if (state.selected.has(action.item)) return state;
      const next = new Set(state.selected);
      next.add(action.item);
      return { ...state, selected: next, feedback: null };
    }

    case 'DESELECT_ITEM': {
      if (!state.selected.has(action.item)) return state;
      const next = new Set(state.selected);
      next.delete(action.item);
      return { ...state, selected: next, feedback: null };
    }

    case 'CLEAR_SELECTION':
      return { ...state, selected: new Set(), feedback: null };

    case 'SUBMIT_GUESS': {
      if (state.selected.size !== MAX_SELECTED) return state;
      if (state.phase !== 'playing') return state;

      const solvedIds = new Set(state.solved);
      const result = checkGuess(state.selected, state.puzzle.groups, solvedIds);

      if (result.type === 'correct') {
        const newSolved = [...state.solved, result.groupId];
        return {
          ...state,
          solved: newSolved,
          selected: new Set(),
          phase: newSolved.length >= 4 ? 'won' : state.phase,
          feedback: 'correct',
          lastSolvedGroupId: result.groupId,
        };
      }

      if (result.type === 'one-away') {
        return {
          ...state,
          selected: new Set(),
          feedback: 'one-away',
        };
      }

      const newMistakes = state.mistakes + 1;
      return {
        ...state,
        mistakes: newMistakes,
        selected: new Set(),
        phase: newMistakes >= MAX_MISTAKES ? 'lost' : state.phase,
        feedback: 'wrong',
      };
    }

    case 'SOLVE_GROUP':
      return {
        ...state,
        solved: [...state.solved, action.groupId],
        selected: new Set(),
        phase: state.solved.length + 1 >= 4 ? 'won' : state.phase,
        feedback: 'correct',
        lastSolvedGroupId: action.groupId,
      };

    case 'ADD_MISTAKE': {
      const newMistakes = state.mistakes + 1;
      return {
        ...state,
        mistakes: newMistakes,
        phase: newMistakes >= MAX_MISTAKES ? 'lost' : state.phase,
        feedback: 'wrong',
      };
    }

    case 'CLEAR_FEEDBACK':
      return { ...state, feedback: null };

    case 'SHUFFLE': {
      const solvedSet = new Set(state.solved);
      const solvedItems = state.puzzle.groups
        .filter((g) => solvedSet.has(g.id))
        .flatMap((g) => g.items);
      const unsolvedItems = state.displayOrder.filter((item) => !solvedItems.includes(item));
      const shuffledUnsolved = shuffleArray(unsolvedItems);
      return {
        ...state,
        displayOrder: [...solvedItems, ...shuffledUnsolved],
      };
    }

    case 'SET_PHASE':
      return { ...state, phase: action.phase };

    case 'RESET':
      return createInitialState(action.puzzle);

    case 'RESTART':
      return createInitialState(state.puzzle);

    default:
      return state;
  }
}

export function createInitialState(puzzle: Puzzle): GameState {
  const allItems = shuffleArray(puzzle.groups.flatMap((g) => g.items));
  return {
    puzzle,
    displayOrder: allItems,
    selected: new Set(),
    solved: [],
    mistakes: 0,
    phase: 'playing',
    feedback: null,
    lastSolvedGroupId: null,
  };
}

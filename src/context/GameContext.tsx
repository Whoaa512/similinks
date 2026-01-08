import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { GameState, GameAction, Puzzle } from '../types';
import { gameReducer, createInitialState } from './gameReducer';

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  toggleItem: (item: string) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

interface GameProviderProps {
  puzzle: Puzzle;
  children: ReactNode;
}

export function GameProvider({ puzzle, children }: GameProviderProps) {
  const [state, dispatch] = useReducer(gameReducer, puzzle, createInitialState);

  const toggleItem = (item: string) => {
    if (state.selected.has(item)) {
      dispatch({ type: 'DESELECT_ITEM', item });
    } else {
      dispatch({ type: 'SELECT_ITEM', item });
    }
  };

  return (
    <GameContext.Provider value={{ state, dispatch, toggleItem }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

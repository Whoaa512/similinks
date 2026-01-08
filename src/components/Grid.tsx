import { useMemo } from 'react';
import { useGame } from '../context';
import { Tile } from './Tile';
import styles from './Grid.module.css';

export function Grid() {
  const { state, toggleItem } = useGame();

  const unsolvedItems = useMemo(() => {
    const solvedGroupIds = new Set(state.solved);
    return state.puzzle.groups
      .filter((g) => !solvedGroupIds.has(g.id))
      .flatMap((g) => g.items);
  }, [state.puzzle.groups, state.solved]);

  return (
    <div className={styles.grid} role="grid" aria-label="Game grid">
      {unsolvedItems.map((item) => (
        <Tile
          key={item}
          item={item}
          selected={state.selected.has(item)}
          onTap={() => toggleItem(item)}
        />
      ))}
    </div>
  );
}

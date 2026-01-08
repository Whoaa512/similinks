import { useMemo } from 'react';
import { useGame } from '../context';
import { Tile } from './Tile';
import styles from './Grid.module.css';

export function Grid() {
  const { state, toggleItem } = useGame();

  const unsolvedItems = useMemo(() => {
    const solvedGroupIds = new Set(state.solved);
    const solvedItems = new Set(
      state.puzzle.groups
        .filter((g) => solvedGroupIds.has(g.id))
        .flatMap((g) => g.items)
    );
    return state.displayOrder.filter((item) => !solvedItems.has(item));
  }, [state.displayOrder, state.puzzle.groups, state.solved]);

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

import { useMemo, useRef, useState, useCallback } from 'react';
import { useGame } from '../context';
import { Tile } from './Tile';
import styles from './Grid.module.css';

const COLS = 4;

export function Grid() {
  const { state, toggleItem } = useGame();
  const [focusIndex, setFocusIndex] = useState(0);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const unsolvedItems = useMemo(() => {
    const solvedGroupIds = new Set(state.solved);
    const solvedItems = new Set(
      state.puzzle.groups
        .filter((g) => solvedGroupIds.has(g.id))
        .flatMap((g) => g.items)
    );
    return state.displayOrder.filter((item) => !solvedItems.has(item));
  }, [state.displayOrder, state.puzzle.groups, state.solved]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      const count = unsolvedItems.length;
      let nextIndex = index;

      switch (e.key) {
        case 'ArrowRight':
          nextIndex = (index + 1) % count;
          break;
        case 'ArrowLeft':
          nextIndex = (index - 1 + count) % count;
          break;
        case 'ArrowDown':
          nextIndex = (index + COLS) % count;
          break;
        case 'ArrowUp':
          nextIndex = (index - COLS + count) % count;
          break;
        default:
          return;
      }

      e.preventDefault();
      setFocusIndex(nextIndex);
      tileRefs.current[nextIndex]?.focus();
    },
    [unsolvedItems.length]
  );

  return (
    <div className={styles.grid} role="grid" aria-label="Game grid">
      {unsolvedItems.map((item, index) => (
        <Tile
          key={item}
          ref={(el) => (tileRefs.current[index] = el)}
          item={item}
          selected={state.selected.has(item)}
          tabIndex={index === focusIndex ? 0 : -1}
          onTap={() => toggleItem(item)}
          onKeyDown={(e) => handleKeyDown(e, index)}
        />
      ))}
    </div>
  );
}

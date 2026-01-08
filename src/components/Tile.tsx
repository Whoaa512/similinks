import { forwardRef } from 'react';
import styles from './Tile.module.css';

interface TileProps {
  item: string;
  selected: boolean;
  tabIndex: number;
  onTap: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export const Tile = forwardRef<HTMLButtonElement, TileProps>(
  function Tile({ item, selected, tabIndex, onTap, onKeyDown }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        className={`${styles.tile} ${selected ? styles.selected : ''}`}
        onClick={onTap}
        onKeyDown={onKeyDown}
        tabIndex={tabIndex}
        aria-pressed={selected}
      >
        {item}
      </button>
    );
  }
);

import styles from './Tile.module.css';

interface TileProps {
  item: string;
  selected: boolean;
  onTap: () => void;
}

export function Tile({ item, selected, onTap }: TileProps) {
  return (
    <button
      type="button"
      className={`${styles.tile} ${selected ? styles.selected : ''}`}
      onClick={onTap}
      aria-pressed={selected}
    >
      {item}
    </button>
  );
}

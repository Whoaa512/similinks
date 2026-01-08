import { useGame } from '../context';
import styles from './MistakesIndicator.module.css';

const MAX_MISTAKES = 4;

export function MistakesIndicator() {
  const { state } = useGame();
  const remaining = MAX_MISTAKES - state.mistakes;

  return (
    <div className={styles.container}>
      <div className={styles.dots}>
        {Array.from({ length: MAX_MISTAKES }, (_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i < remaining ? styles.filled : styles.empty}`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className={styles.label}>mistakes</span>
    </div>
  );
}

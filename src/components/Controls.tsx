import { useGame } from '../context';
import styles from './Controls.module.css';

export function Controls() {
  const { state, dispatch } = useGame();

  const canSubmit = state.selected.size === 4 && state.phase === 'playing';
  const hasSelection = state.selected.size > 0;

  return (
    <div className={styles.controls}>
      <button
        type="button"
        className={styles.button}
        onClick={() => dispatch({ type: 'SHUFFLE' })}
        disabled={state.phase !== 'playing'}
      >
        Shuffle
      </button>
      <button
        type="button"
        className={styles.button}
        onClick={() => dispatch({ type: 'CLEAR_SELECTION' })}
        disabled={!hasSelection}
      >
        Deselect
      </button>
      <button
        type="button"
        className={`${styles.button} ${styles.submit}`}
        onClick={() => dispatch({ type: 'SUBMIT_GUESS' })}
        disabled={!canSubmit}
      >
        Submit
      </button>
    </div>
  );
}

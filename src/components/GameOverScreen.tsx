import { useGame } from '../context';
import styles from './GameOverScreen.module.css';

const TIER_CLASSES: Record<1 | 2 | 3 | 4, string> = {
  1: styles.tier1,
  2: styles.tier2,
  3: styles.tier3,
  4: styles.tier4,
};

export function GameOverScreen() {
  const { state, dispatch } = useGame();

  if (state.phase === 'playing') return null;

  const won = state.phase === 'won';
  const unsolvedGroups = state.puzzle.groups.filter(
    (g) => !state.solved.includes(g.id)
  );

  const handleRestart = () => {
    dispatch({ type: 'RESTART' });
  };

  return (
    <div className={styles.container}>
      <div className={styles.message}>
        {won ? 'Congratulations!' : 'Game Over'}
      </div>

      {won && (
        <div className={styles.stats}>
          {state.mistakes === 0
            ? 'Perfect game!'
            : `Mistakes: ${state.mistakes}`}
        </div>
      )}

      {!won && unsolvedGroups.length > 0 && (
        <div className={styles.reveal}>
          <div className={styles.revealLabel}>The answers were:</div>
          {unsolvedGroups.map((group) => (
            <div
              key={group.id}
              className={`${styles.group} ${TIER_CLASSES[group.tier]}`}
            >
              <div className={styles.theme}>{group.theme}</div>
              <div className={styles.items}>{group.items.join(', ')}</div>
            </div>
          ))}
        </div>
      )}

      <button className={styles.tryAgain} onClick={handleRestart}>
        {won ? 'Play Again' : 'Try Again'}
      </button>
    </div>
  );
}

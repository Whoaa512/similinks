import { useEffect } from 'react';
import { useGame } from '../context';
import styles from './Toast.module.css';

export function Toast() {
  const { state, dispatch } = useGame();

  useEffect(() => {
    if (state.feedback === 'one-away') {
      const timer = setTimeout(() => {
        dispatch({ type: 'CLEAR_FEEDBACK' });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state.feedback, dispatch]);

  if (state.feedback !== 'one-away') return null;

  return (
    <div className={styles.toast} role="alert">
      One away...
    </div>
  );
}

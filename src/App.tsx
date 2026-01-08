import { GameProvider } from './context';
import { Grid, Controls, Toast, MistakesIndicator } from './components';
import { samplePuzzle } from './data/samplePuzzle';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>SIMILINKS</h1>
      </header>
      <GameProvider puzzle={samplePuzzle}>
        <Toast />
        <Grid />
        <Controls />
        <MistakesIndicator />
      </GameProvider>
    </div>
  );
}

import { GameProvider } from './context';
import { Grid } from './components';
import { samplePuzzle } from './data/samplePuzzle';
import styles from './App.module.css';

function GameInfo() {
  return null;
}

export default function App() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>SIMILINKS</h1>
      </header>
      <GameProvider puzzle={samplePuzzle}>
        <Grid />
        <GameInfo />
      </GameProvider>
    </div>
  );
}

import { SpCategories } from './components/SpCategories/SpCategories';
import { SpCategoryChart } from './components/SpCategoryChart/SpCategoryChart';
import { SpDifficultyChart } from './components/SpDifficultyChart/SpDifficultyChart';
import styles from './styles/App.module.css';

function App() {
  return (
    <main className={styles.spApp}>
      <SpCategories />
      <div className={styles.spRightPanel}>
        <SpCategoryChart />
        <SpDifficultyChart />
      </div>
    </main>
  );
}

export default App;

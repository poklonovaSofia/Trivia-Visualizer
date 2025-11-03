import { useEffect, useState } from 'react';
import { fetchQuestions, type TriviaQuestion } from './api/api';
import { SpCategories } from './components/SpCategories/SpCategories';
import { SpCategoryChart } from './components/SpCategoryChart/SpCategoryChart';
import { SpDifficultyChart } from './components/SpDifficultyChart/SpDifficultyChart';
import styles from './styles/App.module.css';

function App() {
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const q = await fetchQuestions(100);
        console.log(q);
        setQuestions(q);
      } catch (err) {
        console.error('Error fetching questions:', err);
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, []);
 const filteredQuestions = selectedCategory
    ? questions.filter((q) => q.category === selectedCategory)
    : questions;
  return (
    <main className={styles.spApp}>
      <SpCategories
        questions={questions}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <div className={styles.spRightPanel}>
        {loading ? (
          <p style={{ padding: '2rem' }}>Loading charts...</p>
        ) : (
          <>
            <SpCategoryChart questions={filteredQuestions} />
            <SpDifficultyChart questions={filteredQuestions} />
          </>
        )}
      </div>
    </main>
  );
}

export default App;

import { useMemo } from 'react';
import { type TriviaQuestion } from '../../api/api';
import styles from '../../styles/SpCategories.module.css';

interface Props {
  questions: TriviaQuestion[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export const SpCategories = ({ questions, selectedCategory, onSelectCategory }: Props) => {
  const categories = useMemo(() => {
    const set = new Set(questions.map((q) => q.category));
    return Array.from(set).sort();
  }, [questions]);

  return (
    <aside className={styles.spCategories}>
      <h2>Categories</h2>

      <ul>
        <li
          className={!selectedCategory ? styles.active : ''}
          onClick={() => onSelectCategory(null)}
        >
          All Categories
        </li>

        {categories.map((cat) => (
          <li
            key={cat}
            className={selectedCategory === cat ? styles.active : ''}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </li>
        ))}
      </ul>
    </aside>
  );
};

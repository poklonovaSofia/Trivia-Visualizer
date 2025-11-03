import { type TriviaQuestion } from '../../api/api';
import styles from '../../styles/SpCategoryChart.module.css';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Props {
  questions: TriviaQuestion[];
}

export const SpCategoryChart = ({ questions }: Props) => {
  const counts: Record<string, number> = {};

  questions.forEach((q) => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });

  const data = Object.entries(counts).map(([name, count]) => ({ name, count }));

  return (
    <section className={styles.spCategoryChart}>
      <h2>Questions by Category</h2>
      <ResponsiveContainer width="100%" height={500}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} height={120} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#00c46a" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
};

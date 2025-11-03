import { type TriviaQuestion } from '../../api/api';
import styles from '../../styles/SpDifficultyChart.module.css';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Props {
  questions: TriviaQuestion[];
}

const COLORS = ['#00c46a', '#ff7a00', '#ffa500'];

export const SpDifficultyChart = ({ questions }: Props) => {
  const counts: Record<string, number> = { easy: 0, medium: 0, hard: 0 };

  questions.forEach((q) => {
    if (counts[q.difficulty] !== undefined) {
      counts[q.difficulty]++;
    }
  });

  const data = Object.entries(counts).map(([name, value]) => ({
    name,
    value,
    [name]: value,
  }));

  return (
    <section className={styles.spDifficultyChart}>
      <h2>Questions by Difficulty</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={110}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </section>
  );
};

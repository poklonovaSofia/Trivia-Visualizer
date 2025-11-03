export interface TriviaCategory {
  id: number;
  name: string;
}

export interface TriviaQuestion {
  category: string;
  difficulty: string;
  question: string;
}

export const fetchCategories = async (): Promise<TriviaCategory[]> => {
  const response = await fetch('https://opentdb.com/api_category.php');
  const data = await response.json();
  return data.trivia_categories;
};

export const fetchQuestions = async (amount = 100): Promise<TriviaQuestion[]> => {
  const response = await fetch(`https://opentdb.com/api.php?amount=${amount}`);
  const data = await response.json();
  console.log(data.results)
  return data.results;
};

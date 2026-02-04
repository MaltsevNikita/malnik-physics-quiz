/**
 * Интерфейс для вопроса викторины
 */
export interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
}

/**
 * Перемешивает элементы массива в случайном порядке
 * @param array - исходный массив
 * @returns новый массив с перемешанными элементами
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Перемешивает варианты ответов для вопроса и возвращает новый объект с обновленными данными
 * @param question - исходный вопрос
 * @returns новый вопрос с перемешанными вариантами ответов
 */

export function shuffleQuestionOptions(question: Question): Question {
  // Создаем массив индексов
  const indices = [...question.options.keys()];
  
  // Перемешиваем индексы
  const shuffledIndices = shuffleArray(indices);
  
  // Создаем новый массив опций в перемешанном порядке
  const shuffledOptions = shuffledIndices.map(i => question.options[i]);
  
  // Находим новый индекс правильного ответа
  const newCorrectIndex = shuffledIndices.indexOf(question.correct);
  
  // Возвращаем новый объект вопроса с перемешанными опциями
  return {
    ...question,
    options: shuffledOptions,
    correct: newCorrectIndex
  };
}

/**
 * Перемешивает варианты ответов для всех вопросов в викторине
 * @param questions - массив вопросов
 * @returns новый массив вопросов с перемешанными вариантами ответов
 */
export function shuffleQuizQuestions(questions: Question[]): Question[] {
  return questions.map(question => shuffleQuestionOptions(question));
}
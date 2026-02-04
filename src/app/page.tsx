"use client";

import { useState, useEffect } from "react";
import quizzesData from "@/data/quiz_variants.json";
import { shuffleQuizQuestions, Question } from "@/utils";

interface Quiz {
  title: string;
  subject: string;
  grade: string;
  questions: Question[];
}

export default function Home() {
  const [selectedQuizIndex, setSelectedQuizIndex] = useState<number | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const handleQuizSelection = (index: number) => {
    setSelectedQuizIndex(index);
    // Перемешиваем вопросы выбранного варианта
    const quizQuestions = quizzesData.quizzes[index].questions;
    setQuestions(shuffleQuizQuestions(quizQuestions));
    setQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct) {
        correct++;
      }
    });
    return correct;
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setSelectedQuizIndex(null);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
  };

  if (!quizStarted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="max-w-4xl w-full bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
            Викторины по физике
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Выберите один из 20 вариантов викторин по физике для 7-11 классов
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {quizzesData.quizzes.map((quiz: Quiz, index: number) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-30 hover:bg-blue-50 cursor-pointer transition-colors"
                onClick={() => handleQuizSelection(index)}
              >
                <h3 className="font-semibold text-gray-800">{quiz.title}</h3>
                <p className="text-sm text-gray-600">{quiz.subject}, {quiz.grade} класс</p>
                <p className="text-xs text-gray-500 mt-1">{quiz.questions.length} вопросов</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Результаты опроса
          </h2>
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-blue-600 mb-4">
              {percentage}%
            </div>
            <p className="text-xl text-gray-700">
              Вы правильно ответили на {score} из {questions.length} вопросов
            </p>
          </div>
          
          <div className="space-y-4 mb-8">
            {questions.map((question, index) => (
              <div
                key={question.id}
                className={`p-4 rounded-lg border ${
                  selectedAnswers[index] === question.correct
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <p className="font-medium mb-2">Вопрос {index + 1}: {question.question}</p>
                <p className="text-sm">
                  Ваш ответ: {selectedAnswers[index] !== undefined ? question.options[selectedAnswers[index]] : "Нет ответа"}
                </p>
                {selectedAnswers[index] !== question.correct && (
                  <p className="text-sm text-green-700 font-medium">
                    Правильный ответ: {question.options[question.correct]}
                  </p>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button
              onClick={resetQuiz}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Выбрать другой вариант
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQuizTitle = quizzesData.quizzes[selectedQuizIndex!].title;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-center mb-2 text-gray-700">
            {currentQuizTitle}
          </h1>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Вопрос {currentQuestion + 1} из {questions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          {question.question}
        </h2>

        <div className="space-y-3 mb-8">
          {question.options.map((option: string, index: number) => (
            <label
              key={index}
              className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedAnswers[currentQuestion] === index
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="answer"
                value={index}
                checked={selectedAnswers[currentQuestion] === index}
                onChange={() => handleAnswerSelect(index)}
                className="mr-3"
              />
              <span className="text-gray-800">{option}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              currentQuestion === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Назад
          </button>
          <button
            onClick={handleNext}
            disabled={selectedAnswers[currentQuestion] === undefined}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              selectedAnswers[currentQuestion] === undefined
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {currentQuestion === questions.length - 1 ? "Завершить" : "Далее"}
          </button>
        </div>
      </div>
    </div>
  );
}

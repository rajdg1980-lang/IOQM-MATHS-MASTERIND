import React, { useState, useEffect, useCallback } from 'react';
import { GameScreen } from './components/GameScreen';
import { LoadingSpinner } from './components/LoadingSpinner';
import type { Question } from './types';
import { generateQuestion } from './services/geminiService';

const App: React.FC = () => {
  const [currentLevel, setCurrentLevel] = useState<number>(() => {
    const savedLevel = localStorage.getItem('ioqm-math-level');
    return savedLevel ? parseInt(savedLevel, 10) : 1;
  });

  const [questionData, setQuestionData] = useState<Question | null>(() => {
    const savedQuestionJSON = localStorage.getItem('ioqm-math-question');
    if (savedQuestionJSON) {
      try {
        const savedQuestion: Question = JSON.parse(savedQuestionJSON);
        const savedLevel = localStorage.getItem('ioqm-math-level');
        if (savedLevel && parseInt(savedLevel, 10) === savedQuestion.level) {
          return savedQuestion;
        }
      } catch (e) {
        console.error("Could not parse saved question", e);
        localStorage.removeItem('ioqm-math-question');
      }
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState<boolean>(!questionData);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestion = useCallback(async (level: number) => {
    if (questionData && questionData.level === level) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const question = await generateQuestion(level);
      setQuestionData(question);
      localStorage.setItem('ioqm-math-question', JSON.stringify(question));
    } catch (err) {
      setError('Failed to generate a new question. Please try refreshing the page.');
      console.error(err);
      localStorage.removeItem('ioqm-math-question');
    } finally {
      setIsLoading(false);
    }
  }, [questionData]);

  useEffect(() => {
    if (!questionData || questionData.level !== currentLevel) {
      fetchQuestion(currentLevel);
    }
  }, [currentLevel, questionData, fetchQuestion]);

  const advanceToNextLevel = () => {
    if (currentLevel < 1000) {
      const nextLevel = currentLevel + 1;
      setCurrentLevel(nextLevel);
      localStorage.setItem('ioqm-math-level', nextLevel.toString());
    }
  };

  const restartLevel = () => {
    localStorage.removeItem('ioqm-math-question');
    fetchQuestion(currentLevel);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-2 sm:p-4 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-400 tracking-wider">
            IOQM Math Master
          </h1>
          <p className="text-gray-400 mt-2">Level up your math skills, one question at a time.</p>
        </header>
        <main className="bg-gray-800 rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 min-h-[70vh] flex flex-col">
          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center text-red-400 flex flex-col items-center justify-center h-full">
              <p>{error}</p>
              <button
                onClick={() => fetchQuestion(currentLevel)}
                className="mt-4 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition-colors"
              >
                Retry
              </button>
            </div>
          ) : questionData ? (
            <GameScreen
              questionData={questionData}
              onCorrectAnswer={advanceToNextLevel}
              onNewQuestionNeeded={restartLevel}
            />
          ) : (
             <div className="text-center text-gray-400 flex items-center justify-center h-full">
                No question loaded.
             </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
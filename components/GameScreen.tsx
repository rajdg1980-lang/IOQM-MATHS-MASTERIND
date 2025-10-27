import React, { useState, useEffect } from 'react';
import type { Question } from '../types';
import { ProgressBar } from './ProgressBar';
import { MathJaxWrapper } from './MathJaxWrapper';
import { CheckCircle, XCircle, ChevronRight, RotateCw } from 'lucide-react';

interface GameScreenProps {
  questionData: Question;
  onCorrectAnswer: () => void;
  onNewQuestionNeeded: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ questionData, onCorrectAnswer, onNewQuestionNeeded }) => {
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  useEffect(() => {
    setUserAnswer('');
    setIsSubmitted(false);
    setIsCorrect(null);
  }, [questionData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    setIsSubmitted(true);
    const correct = userAnswer.trim().toLowerCase() === questionData.correctAnswer.toLowerCase();
    setIsCorrect(correct);
  };
  
  const handleNextQuestion = () => {
      onCorrectAnswer();
  }

  const difficultyColor = {
    'Easy': 'text-green-400',
    'Medium': 'text-yellow-400',
    'Hard': 'text-red-400',
  };

  return (
    <div className="flex flex-col h-full">
      <ProgressBar currentLevel={questionData.level} totalLevels={1000} />
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-cyan-300">Question {questionData.level}</h2>
        <span className={`text-xl font-semibold ${difficultyColor[questionData.difficulty]}`}>{questionData.difficulty}</span>
      </div>
      <div className="text-lg md:text-xl leading-relaxed mb-6 text-gray-200">
        <MathJaxWrapper content={questionData.question} />
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isSubmitted && (
            <>
                <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Type your answer here"
                    className="w-full bg-gray-700 border-2 border-gray-600 rounded-lg p-4 text-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
                    aria-label="Answer input"
                />
                <button 
                    type="submit" 
                    disabled={!userAnswer.trim()} 
                    className="w-full bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-600 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    Submit Answer
                </button>
            </>
        )}
      </form>
      {isSubmitted && (
        <div className="mt-4 p-4 rounded-lg bg-gray-700/50 flex-grow flex flex-col">
            <div className="flex items-center mb-3">
                {isCorrect ? (
                    <CheckCircle className="text-green-400 mr-3 h-6 w-6" />
                ) : (
                    <XCircle className="text-red-400 mr-3 h-6 w-6" />
                )}
                <h3 className={`text-2xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    {isCorrect ? 'Correct!' : 'Not Quite...'}
                </h3>
            </div>
          <p className="mb-4 text-gray-300">The correct answer is <span className="font-bold text-cyan-400">{questionData.correctAnswer}</span>.</p>
          <div className="text-gray-200 leading-relaxed overflow-y-auto pr-2 flex-grow max-h-40">
            <h4 className="font-bold text-lg mb-2 text-cyan-300">Explanation:</h4>
            <MathJaxWrapper content={questionData.explanation} />
          </div>
          <div className="mt-auto pt-4">
          {isCorrect ? (
            <button onClick={handleNextQuestion} className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center group">
                {questionData.level === 1000 ? 'Congratulations! Game Complete!' : 'Next Question'}
                {questionData.level < 1000 && <ChevronRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />}
            </button>
          ) : (
             <button onClick={onNewQuestionNeeded} className="w-full bg-yellow-500 text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-600 transition-colors flex items-center justify-center group">
                 Try Another Question
                 <RotateCw className="h-5 w-5 ml-2 group-hover:rotate-180 transition-transform" />
             </button>
          )}
          </div>
        </div>
      )}
    </div>
  );
};
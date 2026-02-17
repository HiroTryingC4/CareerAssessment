'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { questions } from '@/lib/questions';

export default function Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [studentName, setStudentName] = useState('');
  const [studentYear, setStudentYear] = useState('');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const hasSubmitted = useRef(false);

  useEffect(() => {
    const name = sessionStorage.getItem('studentName');
    const year = sessionStorage.getItem('studentYear');
    if (!name || !year) {
      router.push('/');
    } else {
      setStudentName(name);
      setStudentYear(year);
    }
  }, [router]);

  const handleAnswer = (optionIndex: number) => {
    if (isSubmitting) return;
    
    setSelectedOption(optionIndex);
    
    setTimeout(() => {
      const newAnswers = [...answers, optionIndex];
      setAnswers(newAnswers);
      setSelectedOption(null);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        submitResults(newAnswers);
      }
    }, 300);
  };

  const submitResults = async (finalAnswers: number[]) => {
    // Prevent duplicate submissions
    if (hasSubmitted.current || isSubmitting) return;
    
    hasSubmitted.current = true;
    setIsSubmitting(true);

    const scores: { [key: string]: number } = {};
    
    questions.forEach((question, qIndex) => {
      const selectedOption = question.options[finalAnswers[qIndex]];
      Object.entries(selectedOption.scores).forEach(([career, points]) => {
        scores[career] = (scores[career] || 0) + points;
      });
    });

    const sortedCareers = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3);

    const topCareer = sortedCareers[0][0];
    const topScore = sortedCareers[0][1];

    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: studentName,
          yearLevel: studentYear,
          answers: finalAnswers,
          topCareer,
          topScore,
          allScores: scores
        })
      });
    } catch (error) {
      console.error('Error submitting results:', error);
    }

    sessionStorage.setItem('assessmentResults', JSON.stringify({
      topCareer,
      topScore,
      allCareers: sortedCareers
    }));
    
    router.push('/results');
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  if (!studentName) {
    return null;
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4">
      <div className="max-w-3xl w-full glass-effect rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-10 animate-fadeIn">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 mb-3 sm:mb-4">
            <div>
              <span className="text-xs sm:text-sm font-semibold text-gray-600 bg-blue-100 px-2 sm:px-3 py-1 rounded-full">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-xs sm:text-sm font-semibold text-indigo-600 bg-indigo-100 px-2 sm:px-3 py-1 rounded-full">
                👤 {studentName}
              </span>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="relative">
            <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 overflow-hidden shadow-inner">
              <div 
                className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 h-2 sm:h-3 rounded-full transition-all duration-500 ease-out shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="absolute -top-1 right-0 text-xs font-bold text-indigo-600">
              {Math.round(progress)}%
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 sm:mb-8 leading-tight">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 sm:space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedOption !== null || isSubmitting}
                className={`w-full text-left p-4 sm:p-5 border-2 rounded-xl sm:rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                  selectedOption === index
                    ? 'border-blue-500 bg-gradient-to-r from-blue-500 to-indigo-500 scale-105 shadow-xl'
                    : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50 hover:shadow-lg hover:scale-102'
                } ${(selectedOption !== null || isSubmitting) && selectedOption !== index ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="flex items-center relative z-10">
                  <span className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 font-bold text-base sm:text-lg transition-all duration-300 ${
                    selectedOption === index
                      ? 'bg-white text-blue-600 shadow-lg'
                      : 'bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600 group-hover:from-blue-500 group-hover:to-indigo-500 group-hover:text-white'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className={`text-sm sm:text-base md:text-lg transition-colors duration-300 ${
                    selectedOption === index
                      ? 'text-white font-semibold'
                      : 'text-gray-700 group-hover:text-gray-900'
                  }`}>
                    {option.text}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          {currentQuestion > 0 ? (
            <button
              onClick={handleBack}
              disabled={isSubmitting}
              className="text-gray-600 hover:text-gray-800 font-semibold flex items-center px-3 sm:px-4 py-2 rounded-lg hover:bg-gray-100 transition disabled:opacity-50 text-sm sm:text-base"
            >
              <span className="mr-1 sm:mr-2">←</span> Previous
            </button>
          ) : (
            <div></div>
          )}
          
          <div className="text-xs sm:text-sm text-gray-500">
            {currentQuestion + 1} / {questions.length}
          </div>
        </div>
      </div>
    </div>
  );
}

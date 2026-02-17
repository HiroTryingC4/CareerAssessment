'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [name, setName] = useState('');
  const [yearLevel, setYearLevel] = useState('');
  const router = useRouter();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && yearLevel) {
      sessionStorage.setItem('studentName', name);
      sessionStorage.setItem('studentYear', yearLevel);
      router.push('/assessment');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-2xl w-full glass-effect rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 relative z-10 animate-fadeIn">
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-block mb-3 sm:mb-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl sm:rounded-2xl flex items-center justify-center transform rotate-3 shadow-lg">
              <span className="text-3xl sm:text-4xl">💼</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3 sm:mb-4 leading-tight">
            IT Career Path Assessment
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Discover which IT career path is perfect for you
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border border-blue-100">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center">
            <span className="text-xl sm:text-2xl mr-2">✨</span>
            What to expect:
          </h2>
          <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-700">
            <li className="flex items-start animate-slideIn">
              <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs sm:text-sm mr-2 sm:mr-3 mt-0.5">✓</span>
              <span>20 carefully crafted questions</span>
            </li>
            <li className="flex items-start animate-slideIn" style={{ animationDelay: '0.1s' }}>
              <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs sm:text-sm mr-2 sm:mr-3 mt-0.5">✓</span>
              <span>Takes about 5-7 minutes to complete</span>
            </li>
            <li className="flex items-start animate-slideIn" style={{ animationDelay: '0.2s' }}>
              <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs sm:text-sm mr-2 sm:mr-3 mt-0.5">✓</span>
              <span>Get personalized career recommendations</span>
            </li>
            <li className="flex items-start animate-slideIn" style={{ animationDelay: '0.3s' }}>
              <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs sm:text-sm mr-2 sm:mr-3 mt-0.5">✓</span>
              <span>Explore 16 different IT career paths</span>
            </li>
          </ul>
        </div>

        <form onSubmit={handleStart} className="space-y-4 sm:space-y-6">
          <div>
            <label htmlFor="name" className="block text-base sm:text-lg font-semibold text-gray-700 mb-2 sm:mb-3">
              Enter your name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full px-4 sm:px-5 py-3 sm:py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-800 text-base sm:text-lg shadow-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="yearLevel" className="block text-base sm:text-lg font-semibold text-gray-700 mb-2 sm:mb-3">
              Select your year level
            </label>
            <select
              id="yearLevel"
              value={yearLevel}
              onChange={(e) => setYearLevel(e.target.value)}
              className="w-full px-4 sm:px-5 py-3 sm:py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-800 text-base sm:text-lg shadow-sm bg-white"
              required
            >
              <option value="">Choose your year level</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold py-3 sm:py-4 px-6 rounded-xl hover:shadow-2xl transform hover:scale-105 transition duration-300 shadow-lg text-base sm:text-lg"
          >
            Start Assessment →
          </button>
        </form>

        <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-500">
          <p>Your responses will help us recommend the best IT career path for your skills and interests</p>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';

interface Assessment {
  id: number;
  name: string;
  year_level: string;
  top_career: string;
  top_score: number;
  all_scores: { [key: string]: number };
  created_at: string;
}

interface CareerStat {
  career: string;
  count: number;
}

interface YearStat {
  year: string;
  count: number;
}

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [statistics, setStatistics] = useState<CareerStat[]>([]);
  const [yearStatistics, setYearStatistics] = useState<YearStat[]>([]);
  const [totalAssessments, setTotalAssessments] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isLocalMode, setIsLocalMode] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Auto-refresh data every 5 minutes when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        handleRefresh();
      }, 300000); // 5 minutes = 300000ms
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, password]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`/api/admin/results?password=${encodeURIComponent(password)}`);
      
      if (response.ok) {
        const data = await response.json();
        setAssessments(data.assessments || []);
        setStatistics(data.statistics || []);
        setYearStatistics(data.yearStatistics || []);
        setTotalAssessments(data.totalAssessments || 0);
        setIsAuthenticated(true);
        setIsLocalMode(data.local || false);
        if (data.message) {
          console.log(data.message);
        }
      } else {
        setError('Invalid password');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    if (!password) return;
    
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/results?password=${encodeURIComponent(password)}`);
      if (response.ok) {
        const data = await response.json();
        setAssessments(data.assessments || []);
        setStatistics(data.statistics || []);
        setYearStatistics(data.yearStatistics || []);
        setTotalAssessments(data.totalAssessments || 0);
        setIsLocalMode(data.local || false);
      }
    } catch (err) {
      console.error('Failed to refresh data');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!password) return;
    
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/admin/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      
      if (response.ok) {
        // Clear local state
        setAssessments([]);
        setStatistics([]);
        setYearStatistics([]);
        setTotalAssessments(0);
        setShowResetConfirm(false);
        // Refresh to confirm
        await handleRefresh();
      } else {
        setError('Failed to reset data');
      }
    } catch (err) {
      setError('Failed to reset data');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-md w-full glass-effect rounded-3xl shadow-2xl p-8 relative z-10 animate-fadeIn">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">Enter password to access analytics</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Admin Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-800 transition"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:shadow-2xl transform hover:scale-105 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Authenticating...' : 'Login →'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="glass-effect rounded-3xl shadow-xl p-6 mb-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-2 shadow-lg">
                  <span className="text-3xl">�</span>
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Admin Dashboard
                  </h1>
                  <p className="text-gray-600 text-sm">IT Career Assessment Analytics</p>
                </div>
              </div>
              {isLocalMode && (
                <div className="mt-2 inline-block bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-full text-xs font-semibold border border-yellow-200">
                  Local Mode - Auto-refreshing every 5 mins
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 border-2 border-blue-200 shadow-md">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {totalAssessments}
                </div>
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Total Assessments</div>
              </div>
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-3 rounded-xl hover:shadow-xl transform hover:scale-105 transition duration-300 text-sm font-bold disabled:opacity-50 flex items-center gap-2"
              >
                <span className={loading ? 'animate-spin' : ''}>↻</span>
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
              <button
                onClick={() => setShowResetConfirm(true)}
                disabled={loading}
                className="bg-gradient-to-r from-red-600 to-red-700 text-white px-5 py-3 rounded-xl hover:shadow-xl transform hover:scale-105 transition duration-300 text-sm font-bold disabled:opacity-50 flex items-center gap-2"
              >
                🗑️ Reset All Data
              </button>
            </div>
          </div>
        </div>

        {/* Top 3 Career Paths - Highlighted */}
        {statistics.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 animate-fadeIn">
            {statistics.slice(0, 3).map((stat, index) => {
              const percentage = totalAssessments > 0 ? (stat.count / totalAssessments * 100).toFixed(1) : 0;
              const colors = [
                { 
                  bg: 'from-yellow-400 to-orange-500', 
                  medal: '🥇', 
                  border: 'border-yellow-400',
                  shadow: 'shadow-yellow-200',
                  text: 'text-yellow-700'
                },
                { 
                  bg: 'from-gray-300 to-gray-500', 
                  medal: '🥈', 
                  border: 'border-gray-400',
                  shadow: 'shadow-gray-200',
                  text: 'text-gray-700'
                },
                { 
                  bg: 'from-orange-400 to-orange-600', 
                  medal: '🥉', 
                  border: 'border-orange-400',
                  shadow: 'shadow-orange-200',
                  text: 'text-orange-700'
                }
              ];
              const color = colors[index] || colors[2];
              
              return (
                <div key={index} className={`glass-effect rounded-2xl shadow-xl p-6 border-4 ${color.border} ${color.shadow} transform hover:scale-105 transition duration-300`}>
                  <div className="text-center">
                    <div className="text-6xl mb-3">{color.medal}</div>
                    <div className={`text-sm font-bold ${color.text} mb-2 uppercase tracking-wide`}>Rank #{index + 1}</div>
                    <h3 className="text-lg font-bold text-gray-800 mb-3 min-h-[3rem] flex items-center justify-center">{stat.career}</h3>
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1">
                        {stat.count}
                      </div>
                      <div className="text-sm text-gray-600 font-semibold">students ({percentage}%)</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Year Level Distribution Graph */}
        {yearStatistics.length > 0 && (
          <div className="glass-effect rounded-3xl shadow-xl p-6 mb-6 animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Students by Year Level
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((year) => {
                const stat = yearStatistics.find(s => s.year === year);
                const count = stat ? stat.count : 0;
                const percentage = totalAssessments > 0 ? (count / totalAssessments * 100).toFixed(1) : 0;
                const maxCount = Math.max(...yearStatistics.map(s => s.count), 1);
                const barHeight = (count / maxCount) * 100;
                
                return (
                  <div key={year} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200 hover:shadow-lg transition-all duration-300">
                    <div className="text-center mb-4">
                      <div className="text-lg font-bold text-gray-800 mb-1">{year}</div>
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        {count}
                      </div>
                      <div className="text-sm text-gray-600 font-semibold">{percentage}%</div>
                    </div>
                    <div className="relative h-32 bg-gray-200 rounded-lg overflow-hidden">
                      <div 
                        className="absolute bottom-0 w-full bg-gradient-to-t from-blue-600 to-indigo-600 transition-all duration-500 rounded-t-lg"
                        style={{ height: `${barHeight}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* All Career Path Rankings */}
        <div className="glass-effect rounded-3xl shadow-xl p-6 mb-6 animate-fadeIn">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            All Career Path Rankings
          </h2>
          {statistics.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-2 text-lg font-semibold">No assessment data yet.</p>
              <p className="text-sm text-gray-500 mb-4">
                {totalAssessments === 0 && isLocalMode
                  ? "Take an assessment to see data appear here automatically!"
                  : "Students will appear here after completing assessments."}
              </p>
              <div className="inline-block bg-blue-50 border-2 border-blue-200 rounded-xl px-6 py-3 text-sm text-blue-700 font-semibold">
                Tip: Open another tab and complete an assessment to test the system
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {statistics.map((stat, index) => {
                const percentage = totalAssessments > 0 ? (stat.count / totalAssessments * 100).toFixed(1) : 0;
                const isTopThree = index < 3;
                return (
                  <div key={index} className={`flex items-center p-4 rounded-xl transition-all duration-300 hover:shadow-md ${isTopThree ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200' : 'bg-gray-50 border-2 border-gray-200'}`}>
                    <div className={`w-10 h-10 rounded-xl ${isTopThree ? 'bg-gradient-to-br from-blue-600 to-indigo-600' : 'bg-gray-400'} text-white flex items-center justify-center font-bold mr-4 shadow-lg text-lg`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <span className={`${isTopThree ? 'font-bold text-lg' : 'font-semibold'} text-gray-800`}>{stat.career}</span>
                        <span className={`${isTopThree ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white' : 'bg-gray-200 text-gray-700'} px-4 py-1 rounded-full text-sm font-bold shadow-sm`}>
                          {stat.count} students • {percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                        <div 
                          className={`${isTopThree ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : 'bg-gray-400'} h-3 rounded-full transition-all duration-500 shadow-sm`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* All Assessment Results Table */}
        <div className="glass-effect rounded-3xl shadow-xl p-6 animate-fadeIn">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            All Assessment Results
          </h2>
          {assessments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg font-semibold">No assessments completed yet.</p>
              <p className="text-sm text-gray-500 mt-2">Results will appear here automatically as students complete the assessment.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-4 px-4 font-bold text-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-tl-xl">ID</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50">Name</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50">Year</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50">Top Career Path</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50">Score</th>
                    <th className="text-left py-4 px-4 font-bold text-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-tr-xl">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {assessments.map((assessment, idx) => (
                    <tr key={assessment.id} className={`border-b border-gray-200 hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="py-4 px-4 text-gray-600 font-semibold">#{assessment.id}</td>
                      <td className="py-4 px-4 font-bold text-gray-800">{assessment.name}</td>
                      <td className="py-4 px-4">
                        <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          {assessment.year_level}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-700">{assessment.top_career}</td>
                      <td className="py-4 px-4">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-md">
                          {assessment.top_score} pts
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 font-medium">
                        {new Date(assessment.created_at).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Reset Confirmation Modal */}
        {showResetConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="glass-effect rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fadeIn">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">⚠️</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Reset All Data?</h3>
                <p className="text-gray-600">
                  This will permanently delete all {totalAssessments} assessment{totalAssessments !== 1 ? 's' : ''} and reset analytics to zero. This action cannot be undone.
                </p>
              </div>
              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">
                  {error}
                </div>
              )}
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setShowResetConfirm(false);
                    setError('');
                  }}
                  disabled={loading}
                  className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-xl hover:bg-gray-300 transition duration-300 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-3 px-6 rounded-xl hover:shadow-xl transform hover:scale-105 transition duration-300 disabled:opacity-50"
                >
                  {loading ? 'Resetting...' : 'Yes, Reset All'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Results() {
  const [results, setResults] = useState<any>(null);
  const [studentName, setStudentName] = useState('');
  const router = useRouter();

  useEffect(() => {
    const name = sessionStorage.getItem('studentName');
    const resultsData = sessionStorage.getItem('assessmentResults');
    
    if (!name || !resultsData) {
      router.push('/');
    } else {
      setStudentName(name);
      setResults(JSON.parse(resultsData));
    }
  }, [router]);

  const handleRetake = () => {
    sessionStorage.clear();
    router.push('/');
  };

  if (!results) {
    return null;
  }

  const careerDescriptions: { [key: string]: string } = {
    "Project Manager": "Lead IT projects from planning to delivery. Coordinate teams, manage timelines, and ensure project success.",
    "IT Consultant": "Advise organizations on technology strategy. Analyze business needs and recommend IT solutions.",
    "UI/UX Designer": "Create intuitive and beautiful user interfaces. Focus on user research, wireframing, prototyping, and visual design.",
    "Frontend Developer": "Build interactive web interfaces using HTML, CSS, JavaScript, and modern frameworks like React or Vue.",
    "Backend Developer": "Develop server-side logic, APIs, and databases. Work with languages like Python, Java, Node.js, or PHP.",
    "Full Stack Developer": "Master both frontend and backend development. Build complete web applications from database to user interface.",
    "Security Engineer": "Protect systems and data from cyber threats. Implement security measures and conduct vulnerability assessments.",
    "Data Analyst": "Analyze data to extract insights. Use SQL, Excel, and visualization tools to support business decisions.",
    "Business Intelligence Analyst": "Transform data into actionable business insights. Create dashboards and reports for stakeholders.",
    "Machine Learning Engineer": "Build and deploy AI models. Work with neural networks, deep learning, and predictive algorithms.",
    "Prompt Engineer": "Optimize AI interactions and fine-tune language models. Design effective prompts for AI applications.",
    "Network Administration": "Manage and maintain computer networks. Configure routers, switches, and ensure network reliability.",
    "Offensive (Ethical Hacking / Pen Testing)": "Ethical hacking and penetration testing. Find vulnerabilities before malicious hackers do.",
    "Defensive (Security Operations / Monitoring)": "Monitor systems for threats, respond to incidents, and implement security operations.",
    "Cloud & IT Infrastructure Specialist": "Design and manage cloud infrastructure on AWS, Azure, or GCP. Ensure scalability and reliability.",
    "DevOps Engineer": "Automate deployment pipelines, manage infrastructure as code, and bridge development and operations."
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4">
      <div className="max-w-4xl w-full glass-effect rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 animate-fadeIn">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-block bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-3 sm:p-4 mb-4 sm:mb-6 shadow-xl animate-bounce">
            <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2 sm:mb-3">
            Assessment Complete!
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
            Great job, <span className="font-bold text-indigo-600">{studentName}</span>! Here are your results.
          </p>
        </div>

        {/* Top Career Path */}
        <div className="relative mb-6 sm:mb-8 overflow-hidden rounded-xl sm:rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 opacity-90"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
          <div className="relative p-6 sm:p-8 md:p-10 text-white">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 sm:mb-4 gap-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">Your Top Career Path</h2>
              <span className="text-4xl sm:text-5xl">🎯</span>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">{results.topCareer}</h3>
            <p className="text-blue-100 text-base sm:text-lg md:text-xl leading-relaxed mb-4 sm:mb-6">
              {careerDescriptions[results.topCareer]}
            </p>
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/30">
              <span className="text-xs sm:text-sm font-medium">Match Score: </span>
              <span className="text-2xl sm:text-3xl font-bold ml-2">{results.topScore}</span>
              <span className="text-xs sm:text-sm ml-1">points</span>
            </div>
          </div>
        </div>

        {/* Other Top Matches */}
        <div className="mb-8 sm:mb-10">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center">
            <span className="text-2xl sm:text-3xl mr-2">⭐</span>
            Other Great Matches
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {results.allCareers.slice(1, 3).map(([career, score]: [string, number], index: number) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 border-2 border-blue-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0 mb-3">
                  <h4 className="text-base sm:text-lg font-bold text-gray-800 flex-1">{career}</h4>
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-md whitespace-nowrap">
                    {score} pts
                  </span>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {careerDescriptions[career]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center">
            <span className="text-2xl sm:text-3xl mr-2">🚀</span>
            Next Steps
          </h3>
          <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-700">
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold mr-2 sm:mr-3 shadow-md text-sm">1</span>
              <span className="pt-1">Research your recommended career paths in detail</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold mr-2 sm:mr-3 shadow-md text-sm">2</span>
              <span className="pt-1">Explore online courses and certifications</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold mr-2 sm:mr-3 shadow-md text-sm">3</span>
              <span className="pt-1">Connect with professionals in these fields</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold mr-2 sm:mr-3 shadow-md text-sm">4</span>
              <span className="pt-1">Start building projects to develop relevant skills</span>
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={handleRetake}
            className="flex-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold py-3 sm:py-4 px-6 rounded-xl hover:shadow-2xl transform hover:scale-105 transition duration-300 text-sm sm:text-base"
          >
            🔄 Take Assessment Again
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 border-2 border-blue-600 text-blue-600 font-bold py-3 sm:py-4 px-6 rounded-xl hover:bg-blue-50 hover:shadow-lg transition duration-300 text-sm sm:text-base"
          >
            🖨️ Print Results
          </button>
        </div>
      </div>
    </div>
  );
}

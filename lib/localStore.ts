// Simple in-memory storage for local development
interface Assessment {
  id: number;
  name: string;
  year_level: string;
  answers: number[];
  top_career: string;
  top_score: number;
  all_scores: { [key: string]: number };
  created_at: string;
}

let assessments: Assessment[] = [];
let nextId = 1;

export const localStore = {
  addAssessment: (data: Omit<Assessment, 'id' | 'created_at'>) => {
    const assessment: Assessment = {
      ...data,
      id: nextId++,
      created_at: new Date().toISOString()
    };
    assessments.push(assessment);
    return assessment;
  },

  getAssessments: () => {
    return assessments;
  },

  getStatistics: () => {
    const careerStats: { [key: string]: number } = {};
    assessments.forEach(assessment => {
      careerStats[assessment.top_career] = (careerStats[assessment.top_career] || 0) + 1;
    });

    return Object.entries(careerStats)
      .sort(([, a], [, b]) => b - a)
      .map(([career, count]) => ({ career, count }));
  },

  getYearStatistics: () => {
    const yearStats: { [key: string]: number } = {};
    assessments.forEach(assessment => {
      yearStats[assessment.year_level] = (yearStats[assessment.year_level] || 0) + 1;
    });

    return Object.entries(yearStats)
      .map(([year, count]) => ({ year, count }));
  },

  getTotalCount: () => {
    return assessments.length;
  },

  clear: () => {
    assessments = [];
    nextId = 1;
  }
};

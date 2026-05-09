import { GradeSystem } from './gradeUtils';

export const semesterTrend = [
  { name: 'Sem 1', cgpa: 7.6, credits: 22 },
  { name: 'Sem 2', cgpa: 7.9, credits: 24 },
  { name: 'Sem 3', cgpa: 8.1, credits: 21 },
  { name: 'Sem 4', cgpa: 8.3, credits: 23 },
  { name: 'Sem 5', cgpa: 8.5, credits: 22 }
];

export const subjectRadar = [
  { subject: 'Algorithms', score: 8.8 },
  { subject: 'Data Science', score: 9.2 },
  { subject: 'Networks', score: 7.4 },
  { subject: 'ML', score: 8.1 },
  { subject: 'Databases', score: 8.6 },
  { subject: 'AI Ethics', score: 7.2 }
];

export const gradeDistribution = [
  { name: 'A+', value: 4 },
  { name: 'A', value: 6 },
  { name: 'B+', value: 3 },
  { name: 'B', value: 2 },
  { name: 'C', value: 1 }
];

export const bellCurveData = [
  { score: 'Top', students: 12 },
  { score: 'High', students: 24 },
  { score: 'Mid', students: 32 },
  { score: 'Low', students: 18 },
  { score: 'At Risk', students: 8 }
];

export const leaderboard = [
  { name: 'Anonymous Alpha', cgpa: 9.0, percentile: 96 },
  { name: 'Anonymous Beta', cgpa: 8.6, percentile: 88 },
  { name: 'You', cgpa: 8.5, percentile: 84 },
  { name: 'Anonymous Gamma', cgpa: 8.2, percentile: 79 },
  { name: 'Anonymous Delta', cgpa: 7.9, percentile: 70 }
];

export const aiInsights = [
  'Focus extra revision cycles on Networks and AI Ethics to boost your next SGPA.',
  'Strongest area: Data Science. Leverage this strength when planning advanced electives.',
  'You are trending toward a distinction if you maintain weekly gap analysis sessions.',
  'Target 8.8 in the next semester to stay in the top 15% of your peer group.'
];

export const sampleDashboard = {
  currentCgpa: 8.5,
  targetCgpa: 9.0,
  progress: 68,
  semesters: semesterTrend,
  subjects: subjectRadar,
  gradeDistribution,
  bellCurveData,
  leaderboard,
  insights: aiInsights,
  goals: [
    { title: 'First Class', achieved: true },
    { title: 'Distinction', achieved: false },
    { title: 'Top Performer', achieved: false }
  ]
};

export const availableSystems: GradeSystem[] = ['10-Point', '4-0', 'Percentage'];

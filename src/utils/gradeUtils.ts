export type GradeSystem = '10-Point' | '4-0' | 'Percentage';

export const gradeToPoints = (grade: string, system: GradeSystem) => {
  const normalized = grade.trim().toUpperCase();
  const gradeMap10: Record<string, number> = {
    'A+': 10,
    A: 9,
    'A-': 8,
    B: 7,
    'B-': 6,
    C: 5,
    D: 4,
    F: 0
  };
  const gradeMap4: Record<string, number> = {
    'A+': 4,
    A: 4,
    'A-': 3.7,
    B: 3,
    'B-': 2.7,
    C: 2,
    D: 1,
    F: 0
  };
  if (system === '10-Point') return gradeMap10[normalized] ?? (Number(normalized) || 0);
  if (system === '4-0') return gradeMap4[normalized] ?? (Number(normalized) || 0);
  if (system === 'Percentage') {
    const parsed = Number(normalized.replace('%', ''));
    if (Number.isNaN(parsed)) return 0;
    return Math.min(10, Math.max(0, (parsed / 100) * 10));
  }
  return 0;
};

export const calculateSGPA = (grades: Array<{ credits: number; grade: string; system: GradeSystem }>) => {
  const weighted = grades.reduce((acc, item) => acc + gradeToPoints(item.grade, item.system) * item.credits, 0);
  const credits = grades.reduce((sum, item) => sum + item.credits, 0);
  return credits ? Number((weighted / credits).toFixed(2)) : 0;
};

export const calculateCGPA = (semesters: Array<{ sgpa: number; credits: number }>) => {
  const total = semesters.reduce((acc, sem) => acc + sem.sgpa * sem.credits, 0);
  const credits = semesters.reduce((sum, sem) => sum + sem.credits, 0);
  return credits ? Number((total / credits).toFixed(2)) : 0;
};

export const estimateTarget = (currentCgpa: number, targetCgpa: number, remainingCredits: number) => {
  if (remainingCredits <= 0) return 0;
  const requiredTotal = targetCgpa * remainingCredits;
  const needed = requiredTotal - currentCgpa * remainingCredits;
  return Number(Math.max(0, needed).toFixed(2));
};

import { useMemo, useState } from 'react';
import { calculateSGPA, gradeToPoints } from '../utils/gradeUtils';
import { availableSystems } from '../utils/sampleData';

const initialSubjects = [
  { name: 'Subject 1', credits: 3, grade: 'A', system: '10-Point' as const }
];

export function GradeEstimator() {
  const [subjects, setSubjects] = useState(initialSubjects);
  const [targetCgpa, setTargetCgpa] = useState(9.0);

  const sgpa = useMemo(() => calculateSGPA(subjects), [subjects]);
  const requiredAverage = useMemo(() => {
    return subjects.length ? (subjects.reduce((sum, item) => sum + gradeToPoints(item.grade, item.system), 0) / subjects.length).toFixed(2) : '0.00';
  }, [subjects]);

  const addSubject = () => {
    setSubjects((prev) => [...prev, { name: `Subject ${prev.length + 1}`, credits: 3, grade: 'A', system: '10-Point' }]);
  };

  const updateItem = (index: number, field: string, value: string | number) => {
    setSubjects((prev) => prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item)));
  };

  return (
    <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-glow">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">CGPA estimator</p>
          <h2 className="mt-2 text-xl font-semibold">Simulate next semester performance</h2>
        </div>
        <span className="rounded-full bg-amber/10 px-4 py-2 text-sm text-amber">Est. SGPA {sgpa}</span>
      </div>

      <div className="space-y-4">
        {subjects.map((subject, idx) => (
          <div key={idx} className="grid gap-3 rounded-3xl border border-white/10 bg-slate-900/70 p-4 sm:grid-cols-[2fr_1fr_1fr]">
            <input
              value={subject.name}
              onChange={(event) => updateItem(idx, 'name', event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-white outline-none"
              placeholder="Subject name"
            />
            <input
              type="number"
              value={subject.credits}
              onChange={(event) => updateItem(idx, 'credits', Number(event.target.value))}
              className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-white outline-none"
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <select
                value={subject.system}
                onChange={(event) => updateItem(idx, 'system', event.target.value)}
                className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-white outline-none"
              >
                {availableSystems.map((system) => (
                  <option key={system} value={system}>{system}</option>
                ))}
              </select>
              <input
                value={subject.grade}
                onChange={(event) => updateItem(idx, 'grade', event.target.value)}
                className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-white outline-none"
                placeholder="Grade"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button onClick={addSubject} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:bg-white/10">
          Add subject
        </button>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-900/70 p-4">
            <p className="text-sm text-slate-400">Required average grade</p>
            <p className="mt-2 text-2xl font-semibold text-amber">{requiredAverage}</p>
          </div>
          <div className="rounded-3xl bg-slate-900/70 p-4">
            <p className="text-sm text-slate-400">Target CGPA</p>
            <input
              type="number"
              min={0}
              max={10}
              step={0.1}
              value={targetCgpa}
              onChange={(event) => setTargetCgpa(Number(event.target.value))}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-white outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

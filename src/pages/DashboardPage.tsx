import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ThemeToggle } from '../components/ThemeToggle';
import { StatCard } from '../components/StatCard';
import { ChartCard } from '../components/ChartCard';
import { ExportReportButton } from '../components/ExportReportButton';
import { GradeEstimator } from '../components/GradeEstimator';
import { AIInsightsPanel } from '../components/AIInsightsPanel';
import { LeaderboardCard } from '../components/LeaderboardCard';
import { PerformanceLineChart } from '../charts/PerformanceLineChart';
import { RadarTrendChart } from '../charts/RadarTrendChart';
import { GradePieChart } from '../charts/GradePieChart';
import { CGPAGrowthChart } from '../charts/CGPAGrowthChart';
import { BellCurveChart } from '../charts/BellCurveChart';

export function DashboardPage() {
  const { user, logout, profileData } = useAuth();

  return (
    <div className="min-h-screen px-6 py-8 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber">AcadeMetrics Dashboard</p>
            <h1 className="mt-4 text-4xl font-semibold">Welcome back, {user?.displayName.split(' ')[0] ?? 'Scholar'}.</h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Analyze your semester trends, estimate future CGPA, and stay ahead with smart insights.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:items-end">
            <ThemeToggle />
            <div className="flex gap-3">
              <ExportReportButton />
              <button
                onClick={logout}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Sign out
              </button>
            </div>
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              <StatCard label="Current CGPA" value={`${profileData.currentCgpa.toFixed(2)}`} description="Your latest weighted CGPA." />
              <StatCard label="Target CGPA" value={`${profileData.targetCgpa.toFixed(1)}`} description="Your current academic goal." />
              <StatCard label="Progress" value={`${profileData.progress}%`} description="Goal achievement status." />
              <StatCard label="Achievement tier" value="Distinction" description="Performance milestone level." />
            </div>

            <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
              <ChartCard title="Semester performance">
                <PerformanceLineChart data={profileData.semesters.map((item) => ({ name: item.name, cgpa: item.cgpa }))} />
              </ChartCard>
              <ChartCard title="Graduation goal">
                <div className="rounded-[2rem] bg-slate-950/70 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Goal progress</p>
                  <div className="mt-6 h-4 overflow-hidden rounded-full bg-slate-900/80">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber to-yellow-400" style={{ width: `${profileData.progress}%` }} />
                  </div>
                  <p className="mt-4 text-sm text-slate-300">Maintain consistent grade improvement to reach your final CGPA target.</p>
                </div>
              </ChartCard>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <ChartCard title="Subject performance">
                <RadarTrendChart data={profileData.subjects} />
              </ChartCard>
              <ChartCard title="Class distribution">
                <GradePieChart data={profileData.gradeDistribution} />
              </ChartCard>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <ChartCard title="CGPA growth projection">
                <CGPAGrowthChart data={profileData.semesters.map((item) => ({ name: item.name, cgpa: item.cgpa }))} />
              </ChartCard>
              <ChartCard title="Peer bell curve">
                <BellCurveChart data={profileData.bellCurveData} />
              </ChartCard>
            </div>
          </div>

          <aside className="space-y-6">
            <GradeEstimator />
            <AIInsightsPanel insights={profileData.insights} />
            <LeaderboardCard data={profileData.leaderboard} />
          </aside>
        </section>

        <section className="mt-8 grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-amber">Academic progress</p>
              <h2 className="text-2xl font-semibold">Milestones & achievements</h2>
            </div>
            <p className="text-sm text-slate-300">Stay on track with visual goal tracking and performance badges.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {profileData.goals.map((goal) => (
              <div key={goal.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{goal.title}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{goal.achieved ? 'Unlocked' : 'Locked'}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

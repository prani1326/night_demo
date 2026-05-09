import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-midnight px-6 py-12 text-white sm:px-10">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center shadow-glow backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-amber">404 — Page not found</p>
        <h1 className="mt-6 text-5xl font-semibold">Lost in the academic archives?</h1>
        <p className="mt-4 text-slate-300">Return to the dashboard to continue tracking your CGPA growth and insights.</p>
        <Link
          to="/dashboard"
          className="mt-8 inline-flex rounded-full bg-amber px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-yellow-400"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

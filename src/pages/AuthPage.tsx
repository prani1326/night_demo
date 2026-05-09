import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

export function AuthPage() {
  const { signInWithGoogle } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    toast.info('Email/password sign-in not configured yet. Use Google login for demo.');
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      toast.success('Signed in with Google.');
    } catch (error) {
      console.error(error);
      toast.error('Google sign-in failed.');
    }
  };

  return (
    <div className="min-h-screen bg-midnight px-6 py-12 text-white sm:px-10">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="inline-flex items-center rounded-full bg-amber/10 px-4 py-2 text-sm text-amber">
              Smart CGPA Dashboard
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              AcadeMetrics — your academic performance command center.
            </h1>
            <p className="max-w-xl text-slate-300">
              Track semesters, simulate future CGPA, compare anonymously with peers, and generate insight-driven recommendations.
            </p>
            <button
              onClick={handleGoogleLogin}
              className="rounded-3xl bg-amber px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-glow transition hover:bg-yellow-400"
            >
              Continue with Google
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8"
          >
            <h2 className="mb-4 text-2xl font-semibold">Student login</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm text-slate-300">
                Email address
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="hello@student.edu"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 p-3 text-white outline-none focus:border-amber"
                />
              </label>
              <label className="block text-sm text-slate-300">
                Password
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="••••••••"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/80 p-3 text-white outline-none focus:border-amber"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-3xl bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Sign in with email
              </button>
              <p className="text-sm text-slate-500">Email/password auth is a demo placeholder. Use Google for live flows.</p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

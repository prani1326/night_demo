import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChangedListener, signInWithGooglePopup, signOutUser } from '../firebase/auth';
import { sampleDashboard } from '../utils/sampleData';

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
}

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  profileData: typeof sampleDashboard;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((authUser) => {
      if (authUser) {
        setUser({
          uid: authUser.uid,
          email: authUser.email || 'student@acadeMetrics.com',
          displayName: authUser.displayName || 'AcadeMetrics Learner'
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    setLoading(true);
    try {
      await signInWithGooglePopup();
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOutUser();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout, profileData: sampleDashboard }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

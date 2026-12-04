import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import {
  auth,
  createUserWithEmailAndPassword,
  firebaseAuthAvailable,
  getFirebaseAuthErrorMessage,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from "@/lib/firebase";

type AuthUser = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseAuthAvailable || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          name: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "User",
          email: firebaseUser.email || "",
          createdAt: firebaseUser.metadata.creationTime || new Date().toISOString(),
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!firebaseAuthAvailable || !auth) {
      return { ok: false, message: "Firebase authentication is not configured yet." };
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return { ok: true, message: "Signed in successfully." };
    } catch (error) {
      return { ok: false, message: getFirebaseAuthErrorMessage(error, "Unable to sign in.") };
    }
  };

  const signUp = async (name: string, email: string, password: string) => {
    if (!firebaseAuthAvailable || !auth) {
      return { ok: false, message: "Firebase authentication is not configured yet." };
    }

    if (!name.trim() || !email.trim() || !password) {
      return { ok: false, message: "Please fill in all fields." };
    }

    if (password.length < 6) {
      return { ok: false, message: "Password must be at least 6 characters." };
    }

    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(credential.user, { displayName: name.trim() });
      setUser({
        id: credential.user.uid,
        name: name.trim(),
        email: credential.user.email || email.trim(),
        createdAt: credential.user.metadata.creationTime || new Date().toISOString(),
      });
      return { ok: true, message: "Account created successfully." };
    } catch (error) {
      return {
        ok: false,
        message: getFirebaseAuthErrorMessage(error, "Unable to create account."),
      };
    }
  };

  const signOutUser = async () => {
    if (firebaseAuthAvailable && auth) {
      await firebaseSignOut(auth);
    }
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      signIn,
      signUp,
      signOut: signOutUser,
    }),
    [user]
  );

  if (loading) {
    return null;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={`/signin?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return <>{children}</>;
}

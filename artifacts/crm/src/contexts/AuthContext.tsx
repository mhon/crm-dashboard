import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

const DEV_STORAGE_KEY = "orbit_dev_session";

function createDevSession(email: string): Session {
  const user: User = {
    id: "00000000-0000-0000-0000-000000000001",
    app_metadata: { provider: "dev", providers: ["dev"] },
    user_metadata: { full_name: "Developer Admin", name: "Developer Admin" },
    aud: "authenticated",
    confirmation_sent_at: new Date().toISOString(),
    confirmed_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    email: email,
    email_confirmed_at: new Date().toISOString(),
    last_sign_in_at: new Date().toISOString(),
    phone: "",
    role: "authenticated",
    updated_at: new Date().toISOString(),
  };

  return {
    access_token: "dev-token",
    token_type: "bearer",
    expires_in: 31536000,
    expires_at: Math.floor(Date.now() / 1000) + 31536000,
    refresh_token: "dev-refresh-token",
    user,
  };
}

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  devLogin: (email?: string) => void;
  isDev: boolean;
  authError: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    // Synthetic sessions are a local-development convenience, never a production
    // authentication mechanism. Ignore and clear any stale/injected dev session
    // before checking the real Supabase session in production.
    if (import.meta.env.DEV) {
      const saved = localStorage.getItem(DEV_STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as Session;
          setSession(parsed);
          setUser(parsed.user);
          setLoading(false);
          return;
        } catch {
          localStorage.removeItem(DEV_STORAGE_KEY);
        }
      }
    } else {
      localStorage.removeItem(DEV_STORAGE_KEY);
    }

    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      setAuthError(null);
      setLoading(false);
    });

    // Supabase normally consumes an implicit-flow OAuth hash automatically.
    // Capture the short-lived credentials before clearing the URL so we can
    // recover if initialization races the SPA mount or URL cleanup.
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const callbackAccessToken = hashParams.get("access_token");
    const callbackRefreshToken = hashParams.get("refresh_token");
    const callbackError =
      hashParams.get("error_description") ?? hashParams.get("error");

    if (callbackAccessToken || callbackRefreshToken || callbackError) {
      window.history.replaceState(
        window.history.state,
        document.title,
        window.location.pathname + window.location.search,
      );
    }

    const initializeSession = async () => {
      try {
        const {
          data: { session: currentSession },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;
        if (!active) return;

        if (currentSession) {
          setSession(currentSession);
          setUser(currentSession.user);
          setAuthError(null);
          return;
        }

        if (callbackError) {
          throw new Error(callbackError);
        }

        if (callbackAccessToken && callbackRefreshToken) {
          const { data, error } = await supabase.auth.setSession({
            access_token: callbackAccessToken,
            refresh_token: callbackRefreshToken,
          });

          if (error) throw error;
          if (!data.session) {
            throw new Error("Google sign-in completed, but Supabase did not create a session.");
          }

          if (!active) return;
          setSession(data.session);
          setUser(data.session.user);
          setAuthError(null);
          return;
        }

        setSession(null);
        setUser(null);
      } catch (error) {
        if (!active) return;
        setSession(null);
        setUser(null);
        setAuthError(
          error instanceof Error
            ? error.message
            : "Unable to complete Google sign-in. Please try again.",
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    void initializeSession();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const devLogin = (email = "mhonbastasa@gmail.com") => {
    if (!import.meta.env.DEV) {
      console.warn("Synthetic developer sign-in is disabled outside local development.");
      return;
    }

    const newDevSession = createDevSession(email);
    try {
      localStorage.setItem(DEV_STORAGE_KEY, JSON.stringify(newDevSession));
    } catch (e) {
      console.warn("Could not save dev session to localStorage", e);
    }
    setAuthError(null);
    setSession(newDevSession);
    setUser(newDevSession.user);
  };

  const signOut = async () => {
    try {
      localStorage.removeItem(DEV_STORAGE_KEY);
    } catch {}
    setAuthError(null);
    setSession(null);
    setUser(null);
    await supabase.auth.signOut().catch(() => {});
  };

  const isDev = Boolean(import.meta.env.DEV && session?.access_token === "dev-token");

  return (
    <AuthContext.Provider value={{ session, user, loading, signOut, devLogin, isDev, authError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

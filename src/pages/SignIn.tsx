import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { Container } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { firebaseAuthAvailable } from "@/lib/firebase";

export function SignIn() {
  const { isAuthenticated, signIn } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirectTo = params.get("redirect") || "/assistant";
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn(form.email, form.password);
    setLoading(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate(redirectTo);
  };

  return (
    <div className="min-h-[70vh] bg-dotgrid-dark px-4 py-16 sm:px-6 lg:px-8">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-soft sm:p-10">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-jade-700">Welcome back</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">Sign in to continue</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Sign in to access GHlex and view your legal-rights guidance.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-0 transition focus:border-jade-500 focus:bg-white"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-0 transition focus:border-jade-500 focus:bg-white"
                placeholder="Enter your password"
                required
              />
            </div>
            
           

            {!firebaseAuthAvailable ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                Firebase is not configured yet. Add your project credentials in the .env file to enable real sign-in.
              </div>
            ) : null}

            {error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-jade-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-jade-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New here?{' '}
            <Link to="/signup" className="font-semibold text-jade-700 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}

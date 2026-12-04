import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Container } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { firebaseAuthAvailable } from "@/lib/firebase";

export function SignUp() {
  const { isAuthenticated, signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/assistant" replace />;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const result = await signUp(form.name, form.email, form.password);
    setLoading(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/assistant");
  };

  return (
    <div className="min-h-[70vh] bg-dotgrid-dark px-4 py-16 sm:px-6 lg:px-8">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-soft sm:p-10">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-700">Create account</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">Join GHlex</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Create a free account to unlock the legal-rights assistant and legal-aid tools.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="name">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none ring-0 transition focus:border-jade-500 focus:bg-white"
                placeholder="Amina Boateng"
                required
              />
            </div>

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
                placeholder="At least 6 characters"
                required
              />
            </div>

            {!firebaseAuthAvailable ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                Firebase isconfigured Add Your Projetc Credential in the .env file to enable real sign-up.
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
              className="w-full rounded-2xl bg-gold-600 px-4 py-3 text-sm font-semibold text-jade-950 transition hover:bg-gold-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/signin" className="font-semibold text-jade-700 hover:underline">
              Sign in instead
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}

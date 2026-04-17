import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
      navigate(redirectTo, { replace: true });
    } catch (requestError) {
      const errorData = requestError.response?.data;
      const errorMessage = typeof errorData === "string" 
        ? errorData 
        : (errorData?.message || errorData?.error || "Unable to sign in");
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/90 shadow-panel backdrop-blur lg:grid-cols-[1.1fr_0.9fr]">
        <section className="bg-gradient-to-br from-ink via-slate-900 to-accent px-8 py-10 text-white sm:px-12 lg:px-14">
          <p className="text-sm uppercase tracking-[0.35em] text-white/60">Secure Access</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight">Coordinate hiring, screening, and interviews from one workspace.</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/75">
            HR teams can manage open roles, candidate pipelines, and interview capacity. Candidates can apply,
            upload resumes, and book available interview slots after shortlisting.
          </p>
        </section>

        <section className="px-8 py-10 sm:px-12 lg:px-14">
          <div className="mx-auto max-w-md">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Login</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink">Welcome back</h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Sign in with your registered account to continue.
            </p>
            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="field"
                  placeholder="name@company.com"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="field"
                  placeholder="Enter your password"
                  required
                />
              </div>
              {error ? <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
              <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
            <p className="mt-6 text-sm text-slate-500">
              Need an account?{" "}
              <Link to="/register" className="font-semibold text-accent">
                Register here
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LoginPage;

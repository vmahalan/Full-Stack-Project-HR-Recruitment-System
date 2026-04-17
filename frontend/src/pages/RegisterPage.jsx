import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "CANDIDATE"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register({
        name: form.fullName, // mapping fullName to name
        email: form.email,
        password: form.password,
        role: form.role // sending clean role (HR or CANDIDATE)
      });

      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      // Backend returns plain text error, or JSON object with message/error
      const errorData = requestError.response?.data;
      const errorMessage = typeof errorData === "string" 
        ? errorData 
        : (errorData?.message || errorData?.error || "Unable to create account");
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/90 shadow-panel backdrop-blur lg:grid-cols-[0.95fr_1.05fr]">

        {/* LEFT FORM */}
        <section className="px-8 py-10 sm:px-12 lg:px-14">
          <div className="mx-auto max-w-md">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Registration
            </p>

            <h2 className="mt-3 text-3xl font-semibold text-ink">
              Create your account
            </h2>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>

              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full name
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  className="field"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="field"
                  placeholder="name@company.com"
                  required
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className="field"
                  placeholder="Minimum 6 characters"
                  required
                />
              </div>

              {/* ROLE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Role
                </label>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="field"
                >
                  <option value="CANDIDATE">Candidate</option>
                  <option value="HR">HR</option>
                </select>
              </div>

              {/* ERROR */}
              {error && (
                <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </p>
              )}

              {/* BUTTON */}
              <button
                type="submit"
                className="btn-primary w-full"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create account"}
              </button>

            </form>

            <p className="mt-6 text-sm text-slate-500">
              Already registered?{" "}
              <Link to="/login" className="font-semibold text-accent">
                Sign in
              </Link>
            </p>
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="bg-gradient-to-br from-accent via-emerald-700 to-ink px-8 py-10 text-white sm:px-12 lg:px-14">
          <p className="text-sm uppercase tracking-[0.35em] text-white/60">
            Hiring Workflow
          </p>

          <h1 className="mt-6 text-4xl font-semibold leading-tight">
            A role-based recruitment system for live hiring pipelines.
          </h1>

          <ul className="mt-8 space-y-4 text-sm leading-7 text-white/80">
            <li>Create and publish open positions.</li>
            <li>Track applications, resume submissions, and screening decisions.</li>
            <li>Schedule interviews against bookable time slots without double booking.</li>
          </ul>
        </section>

      </div>
    </div>
  );
}

export default RegisterPage;
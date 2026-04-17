import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/jobs", label: user.role === "HR" ? "Manage Jobs" : "Job Listings" },
    { to: "/interviews", label: "Interviews" }
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="panel overflow-hidden">
          <div className="flex flex-col gap-4 bg-gradient-to-r from-ink via-slate-900 to-accent px-6 py-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-white/70">Recruitment Operations</p>
              <h1 className="mt-2 text-3xl font-semibold">HR Recruitment & Interview Scheduling</h1>
            </div>
            <div className="rounded-3xl border border-white/20 bg-white/10 px-5 py-4 text-sm backdrop-blur">
              <p className="font-semibold">{user.name}</p>
              <p className="text-white/70">{user.email}</p>
              <p className="mt-1 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs tracking-wide">
                {user.role}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
            <nav className="flex flex-wrap gap-3">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-2 text-sm font-medium transition ${
                      isActive ? "bg-ink text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <button type="button" className="btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;

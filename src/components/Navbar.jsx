import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import useTasks from "../hooks/useTasks";

const navBaseClass = "rounded-lg px-3 py-2 text-sm font-semibold transition";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { clearTasks } = useTasks();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    clearTasks();
    setIsMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-teal-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <span className="inline-block h-9 w-9 rounded-xl bg-gradient-to-br from-teal-600 to-cyan-500" />
          <span className="text-lg font-bold text-teal-900">Todo App</span>
        </Link>

        <button
          type="button"
          className="rounded-lg border border-teal-200 px-3 py-2 text-sm font-semibold text-teal-900 md:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          Menu
        </button>

        <div
          className={`absolute left-0 right-0 top-full border-b border-teal-100 bg-white p-4 md:static md:flex md:items-center md:gap-2 md:border-none md:bg-transparent md:p-0 ${
            isMenuOpen ? "block" : "hidden md:flex"
          }`}
        >
          <div className="flex flex-col gap-2 md:flex-row">
            <NavLink
              to="/"
              onClick={closeMenu}
              className={({ isActive }) =>
                `${navBaseClass} ${isActive ? "bg-teal-700 text-white" : "text-slate-700 hover:bg-teal-50"}`
              }
            >
              Home
            </NavLink>

            {user && (
              <>
                <NavLink
                  to="/dashboard"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${navBaseClass} ${isActive ? "bg-teal-700 text-white" : "text-slate-700 hover:bg-teal-50"}`
                  }
                >
                  Dashboard
                </NavLink>
                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `${navBaseClass} ${isActive ? "bg-teal-700 text-white" : "text-slate-700 hover:bg-teal-50"}`
                  }
                >
                  Profile
                </NavLink>
              </>
            )}
          </div>

          <div className="mt-3 flex flex-col gap-2 md:ml-3 md:mt-0 md:flex-row md:items-center">
            {!user ? (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="btn-secondary text-sm"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="btn-primary text-sm"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <span className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-900">
                  Hi, {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

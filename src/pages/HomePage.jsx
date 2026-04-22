import { Link } from "react-router-dom";

import useAuth from "../hooks/useAuth";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-teal-100 bg-white/90 p-8 shadow-sm sm:p-10">
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-gradient-to-br from-cyan-200 to-teal-300 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-gradient-to-br from-amber-200 to-orange-300 blur-2xl" />

        <div className="relative max-w-2xl space-y-5">
          <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-800">
            Beginner-Friendly MERN Project
          </span>
          <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Organize your life with a clean and modern To-Do workflow.
          </h1>
          <p className="text-lg text-slate-600">
            Build good habits by tracking tasks with priorities, due dates,
            categories, and progress analytics.
          </p>

          <div className="flex flex-wrap gap-3">
            {user ? (
              <Link to="/dashboard" className="btn-primary">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary">
                  Create Free Account
                </Link>
                <Link to="/login" className="btn-secondary">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            title: "Smart Task Management",
            text: "Add, edit, delete, and categorize tasks with clear status and priority options.",
          },
          {
            title: "Powerful Dashboard",
            text: "Search, filter, sort, and instantly understand progress with real-time counts.",
          },
          {
            title: "Secure Auth Flow",
            text: "JWT authentication, protected routes, and persistent login after refresh.",
          },
        ].map((feature) => (
          <article key={feature.title} className="card-surface p-5">
            <h2 className="text-xl font-bold text-slate-900">
              {feature.title}
            </h2>
            <p className="mt-2 text-slate-600">{feature.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

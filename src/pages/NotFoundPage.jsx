import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg card-surface p-8 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-slate-600">
        The page you are looking for does not exist.
      </p>

      <Link to="/" className="btn-primary mt-6">
        Back to Home
      </Link>
    </div>
  );
}

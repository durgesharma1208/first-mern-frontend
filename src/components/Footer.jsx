export default function Footer() {
  return (
    <footer className="border-t border-teal-100 bg-white/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:px-6 lg:px-8">
        <p>Built with React, Node, Express, and MongoDB.</p>
        <p>{new Date().getFullYear()} Todo App</p>
      </div>
    </footer>
  );
}

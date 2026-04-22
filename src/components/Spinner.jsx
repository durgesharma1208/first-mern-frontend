export default function Spinner({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-teal-200 border-t-teal-700" />
      <p className="text-sm text-slate-600">{message}</p>
    </div>
  );
}

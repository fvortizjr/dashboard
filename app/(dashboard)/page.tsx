export default function DashboardPage() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="rounded-xl border border-slate-200 p-4 shadow-sm dark:border-slate-800">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">Card {i + 1}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Dashboard!! Use this layout as a starting point for your app.
          </p>
        </div>
      ))}
    </div>
  );
}

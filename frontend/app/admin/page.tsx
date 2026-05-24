const stats = ['Active Students', 'Revenue', 'Completion Rate', 'Most Watched Course'];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-poppins text-3xl font-bold">Admin Panel</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {stats.map((item) => (
            <div key={item} className="glass rounded-2xl p-5">{item}</div>
          ))}
        </div>
      </div>
    </main>
  );
}

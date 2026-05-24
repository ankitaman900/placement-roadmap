export default function CodingPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-6">
        <h1 className="font-poppins text-3xl font-bold">Coding Practice Arena</h1>
        <section className="grid gap-4 md:grid-cols-3">
          {['Easy', 'Medium', 'Hard'].map((d) => (
            <div key={d} className="glass rounded-2xl p-5">
              <h2 className="font-semibold">{d} Problems</h2>
              <p className="mt-2 text-sm text-slate-300">Topic-wise and company-wise filters with hints and test cases.</p>
            </div>
          ))}
        </section>
        <div className="glass rounded-2xl p-5 text-sm text-slate-300">
          Monaco editor integration endpoint is prepared in backend (`/api/coding/submit`) for run/submit workflow.
        </div>
      </div>
    </main>
  );
}

export default function AptitudePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-poppins text-3xl font-bold">Aptitude Practice</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {['Quantitative', 'Logical Reasoning', 'Verbal Ability'].map((x) => (
            <div key={x} className="glass rounded-2xl p-5">
              <h3 className="font-semibold">{x}</h3>
              <p className="mt-2 text-sm text-slate-300">Timed mock tests, daily challenge, and performance analytics.</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

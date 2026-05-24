export default function ResumePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-poppins text-3xl font-bold">Resume Builder</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="glass rounded-2xl p-5">ATS-friendly templates</div>
          <div className="glass rounded-2xl p-5">AI-generated bullet suggestions</div>
          <div className="glass rounded-2xl p-5">One-click PDF export</div>
        </div>
      </div>
    </main>
  );
}

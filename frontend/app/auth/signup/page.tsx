export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-100">
      <section className="glass w-full max-w-md rounded-2xl p-6">
        <h1 className="font-poppins text-2xl font-bold">Create Account</h1>
        <form className="mt-6 space-y-4">
          <input className="w-full rounded-xl border border-white/20 bg-transparent p-3" placeholder="Full name" />
          <input className="w-full rounded-xl border border-white/20 bg-transparent p-3" placeholder="Email" />
          <input type="password" className="w-full rounded-xl border border-white/20 bg-transparent p-3" placeholder="Password" />
          <select className="w-full rounded-xl border border-white/20 bg-slate-900 p-3"><option>Student</option><option>Instructor</option></select>
          <button className="w-full rounded-xl bg-cyan-500 py-3 font-semibold">Sign up</button>
        </form>
      </section>
    </main>
  );
}

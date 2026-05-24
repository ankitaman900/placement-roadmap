import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-100">
      <section className="glass w-full max-w-md rounded-2xl p-6">
        <h1 className="font-poppins text-2xl font-bold">Welcome Back</h1>
        <form className="mt-6 space-y-4">
          <input className="w-full rounded-xl border border-white/20 bg-transparent p-3" placeholder="Email" />
          <input type="password" className="w-full rounded-xl border border-white/20 bg-transparent p-3" placeholder="Password" />
          <button className="w-full rounded-xl bg-cyan-500 py-3 font-semibold">Login</button>
        </form>
        <div className="mt-4 flex justify-between text-sm text-slate-300">
          <Link href="/auth/signup">Create account</Link>
          <Link href="#">Forgot password?</Link>
        </div>
      </section>
    </main>
  );
}

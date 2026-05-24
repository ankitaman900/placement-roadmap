import { DashboardSidebar } from '@/components/dashboard/sidebar';

const cards = [
  ['Enrolled Courses', '6'],
  ['Daily Streak', '18 days'],
  ['Leaderboard Rank', '#124'],
  ['Coding Problems Solved', '214']
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[240px_1fr]">
        <DashboardSidebar />
        <section>
          <h1 className="font-poppins text-3xl font-bold">Student Dashboard</h1>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {cards.map(([k, v]) => (
              <article key={k} className="glass rounded-2xl p-5">
                <p className="text-sm text-slate-300">{k}</p>
                <p className="mt-2 text-2xl font-bold">{v}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

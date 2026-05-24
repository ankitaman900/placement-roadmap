const faqs = [
  { q: 'Is this beginner friendly?', a: 'Yes, every track starts from basics and ramps up to interview-level problems.' },
  { q: 'Can I track my progress?', a: 'Yes, you get visual analytics, streaks, and leaderboard metrics.' },
  { q: 'Do you provide certificates?', a: 'Certificates are generated after completing milestone-based tracks.' }
];

export function FaqSection() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <h2 className="font-poppins text-3xl font-bold">FAQ</h2>
      <div className="mt-6 space-y-3">
        {faqs.map((f) => (
          <div key={f.q} className="glass rounded-xl p-4">
            <p className="font-semibold">{f.q}</p>
            <p className="mt-2 text-slate-300">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

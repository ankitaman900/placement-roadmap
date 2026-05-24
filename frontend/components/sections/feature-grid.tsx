const features = [
  'DSA + DBMS + SQL structured tracks',
  'LeetCode-style coding practice platform',
  'Mock interview booking with feedback',
  'Aptitude tests with analytics',
  'Resume builder with ATS templates',
  'AI assistant for doubts and roadmap'
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="font-poppins text-3xl font-bold">What You Get</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature} className="glass rounded-2xl p-5 text-slate-200">{feature}</div>
        ))}
      </div>
    </section>
  );
}

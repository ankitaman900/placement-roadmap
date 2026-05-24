const stats = [
  { label: 'Students trained', value: '25,000+' },
  { label: 'Placement rate', value: '92%' },
  { label: 'Companies cracked', value: '350+' }
];

export function StatsSection() {
  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-12 md:grid-cols-3">
      {stats.map((item) => (
        <div key={item.label} className="glass rounded-2xl p-6 text-center">
          <p className="text-3xl font-bold gradient-text">{item.value}</p>
          <p className="mt-2 text-slate-300">{item.label}</p>
        </div>
      ))}
    </section>
  );
}

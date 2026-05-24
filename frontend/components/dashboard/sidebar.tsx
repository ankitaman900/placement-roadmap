import Link from 'next/link';

const links = [
  ['Overview', '/dashboard'],
  ['Courses', '/courses'],
  ['Coding', '/coding'],
  ['Aptitude', '/aptitude'],
  ['Mock Interviews', '/interviews'],
  ['Resume Builder', '/resume'],
  ['Community', '/community']
] as const;

export function DashboardSidebar() {
  return (
    <aside className="glass h-fit rounded-2xl p-4">
      <h3 className="font-poppins text-lg font-semibold">Student Panel</h3>
      <div className="mt-4 space-y-2 text-sm">
        {links.map(([name, href]) => (
          <Link key={name} href={href} className="block rounded-lg px-3 py-2 hover:bg-white/10">
            {name}
          </Link>
        ))}
      </div>
    </aside>
  );
}

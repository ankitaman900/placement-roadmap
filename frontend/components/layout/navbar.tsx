import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-poppins text-xl font-bold gradient-text">
          PlaceMent RoadMap
        </Link>
        <nav className="hidden gap-6 md:flex text-sm">
          <Link href="/courses">Courses</Link>
          <Link href="/coding">Coding</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/community">Community</Link>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/auth/login" className="rounded-xl border border-white/20 px-4 py-2 text-sm">Login</Link>
        </div>
      </div>
    </header>
  );
}

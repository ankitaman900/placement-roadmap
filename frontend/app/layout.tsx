import './globals.css';
import { ReactNode } from 'react';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: 'PlaceMent RoadMap | Placement Preparation Platform',
  description: 'Premium platform for DSA, DBMS, SQL, Aptitude, Mock Interviews, and Resume prep.',
  openGraph: {
    title: 'PlaceMent RoadMap',
    description: 'Crack your dream placement with structured preparation.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Toaster position="top-right" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

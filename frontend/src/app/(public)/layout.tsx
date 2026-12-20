import type { ReactNode } from 'react';
import { Footer } from '@/components/shared/footer';
import { Navbar } from '@/components/shared/navbar';

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

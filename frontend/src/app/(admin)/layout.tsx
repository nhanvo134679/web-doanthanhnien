'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FileText, LayoutDashboard, LogOut, Newspaper, ExternalLink } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { authService } from '@/services/auth.service';
import type { User } from '@/types';

const ADMIN_NAV = [
  { href: '/admin', label: 'Tổng quan', icon: LayoutDashboard },
  { href: '/admin/bai-viet', label: 'Quản lý bài viết', icon: Newspaper },
  { href: '/admin/van-ban', label: 'Quản lý văn bản', icon: FileText },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    authService
      .me()
      .then((profile) => {
        setUser(profile);
        setChecking(false);
      })
      .catch(() => {
        authService.logout();
        router.replace('/dang-nhap');
      });
  }, [router]);

  function handleLogout() {
    authService.logout();
    router.push('/dang-nhap');
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 md:flex-row">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
        <p className="text-sm font-bold text-[#00529B]">QUẢN TRỊ ĐOÀN</p>
        <div className="flex items-center gap-2">
          {ADMIN_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                  active ? 'bg-sky-50 text-[#0066B3]' : 'text-slate-700'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg px-2 py-1.5 text-xs font-medium text-red-600"
          >
            Thoát
          </button>
        </div>
      </header>

      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-4 md:flex">
        <div>
          <div className="border-b border-slate-100 pb-4">
            <p className="text-sm font-bold text-[#00529B]">QUẢN TRỊ ĐOÀN CƠ QUAN</p>
            {user && <p className="mt-1 text-xs text-slate-500">{user.fullName}</p>}
          </div>

          <nav className="mt-4 space-y-1">
            {ADMIN_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? 'bg-sky-50 text-[#0066B3]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-slate-100 pt-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            <ExternalLink className="h-4 w-4" />
            Xem trang công khai
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Đăng xuất
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}

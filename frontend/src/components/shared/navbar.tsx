'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '/', label: 'Trang chủ' },
  { href: '/gioi-thieu', label: 'Giới thiệu' },
  { href: '/tin-tuc', label: 'Tin tức - Hoạt động' },
  { href: '/van-ban', label: 'Văn bản - Biểu mẫu' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-[#00529B] px-4 py-1.5 text-xs text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span>Cổng thông tin điện tử Đoàn Thanh Niên Cộng sản Hồ Chí Minh Cơ Quan</span>
          <span className="hidden sm:inline">Tiên phong - Gương mẫu - Đoàn kết - Sáng tạo</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/Huy_Hiệu_Đoàn.png"
            alt="Huy hiệu Đoàn Thanh Niên"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div>
            <p className="text-sm font-bold tracking-tight text-[#00529B] sm:text-base">
              ĐOÀN THANH NIÊN CƠ QUAN
            </p>
            <p className="text-xs text-slate-500">Cổng thông tin &amp; Hoạt động phong trào</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active
                  ? 'bg-sky-50 text-[#0066B3]'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-[#0066B3]'
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/dang-nhap"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-[#0066B3] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#00529B]"
          >
            <ShieldCheck className="h-4 w-4" />
            Đăng nhập
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Mở menu"
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/dang-nhap"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0066B3] px-3 py-2 text-sm font-medium text-white"
            >
              <ShieldCheck className="h-4 w-4" />
              Đăng nhập Quản trị
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

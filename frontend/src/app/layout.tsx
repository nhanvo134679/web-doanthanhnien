import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Đoàn Thanh Niên Cơ Quan | Cổng thông tin điện tử',
  description:
    'Cổng thông tin chính thức của Đoàn Thanh Niên cơ quan: tin tức, hoạt động phong trào và văn bản chỉ đạo.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

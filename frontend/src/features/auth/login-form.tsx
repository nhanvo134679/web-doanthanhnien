'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ApiError } from '@/services/api-client';
import { authService } from '@/services/auth.service';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setInfoMessage(null);
    setLoading(true);

    try {
      await authService.login(email, password);
      router.push('/admin');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Không thể kết nối tới máy chủ Backend. Hãy kiểm tra Backend đã chạy chưa.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[420px] rounded-[24px] bg-[#c7e3fa]/95 px-7 py-8 shadow-[0_18px_45px_rgba(16,78,150,0.09)] backdrop-blur-sm sm:px-9">
      <div className="flex flex-col items-center text-center">
        <Image
          src="/images/Huy_Hiệu_Đoàn.png"
          alt="Huy hiệu Đoàn TNCS Hồ Chí Minh"
          width={78}
          height={78}
          className="h-[78px] w-[78px] object-contain"
          priority
        />
        <h2 className="mt-2.5 text-xl font-bold text-[#1c2434]">Đăng nhập hệ thống</h2>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {infoMessage && (
          <div className="rounded-xl border border-sky-200 bg-white/90 px-3.5 py-2.5 text-xs leading-relaxed text-[#0c56a0]">
            {infoMessage}
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500"
          >
            Tên đăng nhập
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tên đăng nhập"
            className="mt-1.5 h-11 w-full rounded-xl border border-white bg-white px-4 text-sm text-slate-800 shadow-xs outline-none transition focus:border-[#0c66b8] focus:ring-2 focus:ring-[#0c66b8]/20"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500"
          >
            Mật khẩu
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Nhập mật khẩu..."
            className="mt-1.5 h-11 w-full rounded-xl border border-white bg-white px-4 text-sm text-slate-800 shadow-xs outline-none transition focus:border-[#0c66b8] focus:ring-2 focus:ring-[#0c66b8]/20"
          />
          <div className="mt-1.5 text-right">
            <button
              type="button"
              onClick={() => {
                setError(null);
                setInfoMessage(
                  'Vui lòng liên hệ Quản trị viên Đoàn xã Nhuận Phú Tân (hoặc dùng Prisma Studio trên máy chủ) để đặt lại mật khẩu.',
                );
              }}
              className="text-xs italic text-[#0c66b8] hover:underline"
            >
              Quên mật khẩu ?
            </button>
          </div>
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="submit"
            disabled={loading}
            className="min-w-[144px] rounded-xl bg-[#eef5fd] px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1c2434] shadow-[0_2px_8px_rgba(16,78,150,0.08)] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Đang xử lý...' : 'Đăng nhập'}
          </button>
        </div>

        <p className="pt-2 text-center text-xs text-slate-700">
          Chưa có tài khoản?{' '}
          <button
            type="button"
            onClick={() => {
              setError(null);
              setInfoMessage(
                'Tài khoản quản trị do Ban Chấp Hành Đoàn xã Nhuận Phú Tân cấp. Vui lòng liên hệ Quản trị viên để được tạo tài khoản mới.',
              );
            }}
            className="font-semibold text-[#0c66b8] hover:underline"
          >
            Đăng ký
          </button>
        </p>
      </form>
    </div>
  );
}

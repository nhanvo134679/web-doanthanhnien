import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { LoginForm } from '@/features/auth/login-form';

export default function LoginPage() {
  return (
    <div
      className="relative flex min-h-screen flex-col justify-between overflow-hidden"
      style={{
        background:
          'linear-gradient(160deg, #8ec0ec 0%, #a6d0f3 34%, #c2e0f9 68%, #dcedfc 100%)',
      }}
    >
      {/* Soft sky cloud highlights matching reference background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-80 w-[34rem] rounded-full bg-white/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[12%] h-72 w-96 rounded-full bg-white/30 blur-3xl"
      />

      {/* Smooth light wave layers at the bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-36 w-full sm:h-48"
      >
        <path
          d="M0,125 C340,65 820,175 1440,85 L1440,240 L0,240 Z"
          fill="#EDF6FE"
          fillOpacity="0.65"
        />
        <path
          d="M0,175 C420,120 980,210 1440,145 L1440,240 L0,240 Z"
          fill="#F5FAFF"
          fillOpacity="0.7"
        />
      </svg>

      {/* Main 2-column content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-10 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left branding column (centered vertically & horizontally) */}
          <div className="flex flex-col items-center text-center lg:col-span-6">
            <div className="inline-flex items-center gap-3.5 rounded-2xl bg-[#d2e6f9]/95 px-6 py-3.5 shadow-[0_6px_24px_rgba(16,78,150,0.06)]">
              <Image
                src="/images/Huy_Hiệu_Đoàn.png"
                alt="Huy hiệu Đoàn Thanh Niên"
                width={52}
                height={52}
                className="h-12 w-12 shrink-0 object-contain sm:h-[52px] sm:w-[52px]"
                priority
              />
              <div className="text-left leading-tight">
                <p className="text-base font-extrabold tracking-wide text-[#104e96] sm:text-xl">
                  ĐOÀN THANH NIÊN
                </p>
                <p className="text-base font-extrabold tracking-wide text-[#104e96] sm:text-xl">
                  XÃ NHUẬN PHÚ TÂN
                </p>
              </div>
            </div>

            <div className="mt-14 lg:mt-20">
              <h1 className="text-2xl font-extrabold uppercase leading-snug tracking-wide text-[#104e96] sm:text-3xl lg:text-[30px]">
                CỔNG THÔNG TIN
                <span className="mt-1 block">ĐOÀN THANH NIÊN XÃ NHUẬN PHÚ TÂN</span>
              </h1>
            </div>
          </div>

          {/* Right login card column */}
          <div className="flex flex-col items-center lg:col-span-6 lg:items-center">
            <LoginForm />
          </div>
        </div>
      </div>

      {/* Bottom back link */}
      <div className="relative z-10 px-6 pb-5 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#104e96]/80 transition hover:text-[#104e96]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay về Trang chủ
        </Link>
      </div>
    </div>
  );
}

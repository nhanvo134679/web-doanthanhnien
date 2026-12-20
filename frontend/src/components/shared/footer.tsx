import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h3 className="text-base font-semibold text-white">Đoàn Thanh Niên Cơ Quan</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Kênh thông tin chính thức cập nhật tin tức, văn bản chỉ đạo và các phong trào thanh niên
            của cơ quan.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Liên kết nhanh</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/gioi-thieu" className="hover:text-white">
                Giới thiệu Ban Chấp Hành
              </Link>
            </li>
            <li>
              <Link href="/tin-tuc" className="hover:text-white">
                Tin tức &amp; Hoạt động
              </Link>
            </li>
            <li>
              <Link href="/van-ban" className="hover:text-white">
                Kho Văn bản - Biểu mẫu
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Thông tin liên hệ
          </h4>
          <p className="mt-3 text-sm text-slate-400">Văn phòng Đoàn Thanh Niên Cơ Quan</p>
          <p className="mt-1 text-sm text-slate-400">Email: doanthanhnien@coquan.gov.vn</p>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Đoàn Thanh Niên Cơ Quan. Xây dựng cho vận hành dài hạn.
      </div>
    </footer>
  );
}

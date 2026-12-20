import Link from 'next/link';
import { ArrowRight, BookOpen, CalendarCheck2, FileText, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { DocumentList } from '@/features/documents/document-list';
import { PostCard } from '@/features/posts/post-card';
import { SAMPLE_DOCUMENTS, SAMPLE_POSTS } from '@/lib/format';
import { documentsService } from '@/services/documents.service';
import { postsService } from '@/services/posts.service';

export const dynamic = 'force-dynamic';

async function loadHomeData() {
  try {
    const [postsRes, docsRes] = await Promise.all([
      postsService.getPublicPosts({ page: 1, limit: 3 }),
      documentsService.getDocuments({ page: 1, limit: 4 }),
    ]);
    return {
      posts: postsRes.items,
      documents: docsRes.items,
      usingFallback: false,
    };
  } catch {
    return {
      posts: SAMPLE_POSTS,
      documents: SAMPLE_DOCUMENTS,
      usingFallback: true,
    };
  }
}

const HIGHLIGHTS = [
  {
    icon: Users,
    title: 'Tổ chức & Đoàn viên',
    desc: 'Kết nối các chi đoàn trực thuộc, phát huy vai trò xung kích của tuổi trẻ cơ quan.',
  },
  {
    icon: CalendarCheck2,
    title: 'Phong trào & Sự kiện',
    desc: 'Cập nhật nhanh các hoạt động tình nguyện, văn hóa, thể thao và chuyển đổi số.',
  },
  {
    icon: FileText,
    title: 'Văn bản - Nghị quyết',
    desc: 'Lưu trữ tập trung kế hoạch, hướng dẫn và biểu mẫu phục vụ công tác Đoàn.',
  },
  {
    icon: BookOpen,
    title: 'Xây dựng lâu dài',
    desc: 'Nền tảng chuẩn hóa giúp quản lý, lưu giữ tư liệu công tác Đoàn qua nhiều nhiệm kỳ.',
  },
];

export default async function HomePage() {
  const { posts, documents, usingFallback } = await loadHomeData();

  return (
    <div>
      <section className="bg-gradient-to-br from-[#00529B] via-[#0066B3] to-[#0284C7] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-sky-100">
            Tuổi trẻ cơ quan • Bản lĩnh • Tiên phong • Sáng tạo
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Cổng thông tin Đoàn Thanh Niên Cơ Quan
          </h1>
          <p className="mt-4 max-w-2xl text-base text-sky-100">
            Kênh thông tin chính thức tổng hợp tin tức hoạt động, phong trào thanh niên và kho văn
            bản, biểu mẫu phục vụ đoàn viên trong toàn cơ quan.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#00529B] shadow-sm transition-colors hover:bg-sky-50"
            >
              Xem tin tức hoạt động
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/van-ban"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Tra cứu văn bản
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-8 max-w-6xl px-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <Card key={item.title} className="p-5">
              <div className="inline-flex rounded-lg bg-sky-50 p-2.5 text-[#0066B3]">
                <item.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-3 font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {usingFallback && (
        <div className="mx-auto mt-6 max-w-6xl px-4">
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
            Đang hiển thị dữ liệu mẫu do chưa kết nối tới Backend API (`http://localhost:3001/api`).
          </div>
        </div>
      )}

      <section className="mx-auto mt-12 max-w-6xl px-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Tin tức &amp; Hoạt động mới</h2>
            <p className="mt-1 text-sm text-slate-500">
              Cập nhật các sự kiện, phong trào nổi bật của Đoàn cơ quan
            </p>
          </div>
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0066B3] hover:underline"
          >
            Xem tất cả
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Văn bản - Biểu mẫu mới</h2>
            <p className="mt-1 text-sm text-slate-500">
              Kế hoạch, nghị quyết và biểu mẫu dành cho các chi đoàn
            </p>
          </div>
          <Link
            href="/van-ban"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0066B3] hover:underline"
          >
            Kho văn bản
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6">
          <DocumentList documents={documents} />
        </div>
      </section>
    </div>
  );
}

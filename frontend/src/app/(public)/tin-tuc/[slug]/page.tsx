import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, User2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { formatDateVi, SAMPLE_POSTS } from '@/lib/format';
import { resolveAssetUrl } from '@/services/api-client';
import { postsService } from '@/services/posts.service';

export const dynamic = 'force-dynamic';

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post = SAMPLE_POSTS.find((item) => item.slug === slug) ?? null;

  try {
    post = await postsService.getPostBySlug(slug);
  } catch {
    // Keep sample post fallback if Backend is offline
  }

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link
        href="/tin-tuc"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066B3] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại danh sách tin tức
      </Link>

      <Card className="mt-6 p-6 sm:p-10">
        <Badge tone="blue">{post.category.name}</Badge>
        <h1 className="mt-3 text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" />
            {formatDateVi(post.publishedAt ?? post.createdAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <User2 className="h-4 w-4" />
            {post.author.fullName}
          </span>
        </div>

        <p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm font-medium leading-relaxed text-slate-700">
          {post.summary}
        </p>

        {post.thumbnailUrl && (
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveAssetUrl(post.thumbnailUrl)}
              alt={post.title}
              className="max-h-[420px] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-6 whitespace-pre-line text-base leading-relaxed text-slate-700">
          {post.content}
        </div>
      </Card>
    </div>
  );
}

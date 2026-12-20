import Link from 'next/link';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { formatDateVi } from '@/lib/format';
import { resolveAssetUrl } from '@/services/api-client';
import type { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Card className="flex h-full flex-col justify-between overflow-hidden transition-shadow hover:shadow-md">
      <div>
        {post.thumbnailUrl && (
          <Link href={`/tin-tuc/${post.slug}`} className="block aspect-video w-full overflow-hidden bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveAssetUrl(post.thumbnailUrl)}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </Link>
        )}

        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="blue">{post.category.name}</Badge>
            {post.isFeatured && <Badge tone="red">Nổi bật</Badge>}
          </div>

          <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900">
            <Link href={`/tin-tuc/${post.slug}`} className="hover:text-[#0066B3]">
              {post.title}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{post.summary}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDateVi(post.publishedAt ?? post.createdAt)}
        </span>
        <Link
          href={`/tin-tuc/${post.slug}`}
          className="inline-flex items-center gap-1 font-medium text-[#0066B3] hover:underline"
        >
          Xem chi tiết
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Card>
  );
}

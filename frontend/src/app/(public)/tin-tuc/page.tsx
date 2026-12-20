import { PageHeader } from '@/components/shared/page-header';
import { Card } from '@/components/ui/card';
import { PostCard } from '@/features/posts/post-card';
import { SAMPLE_POSTS } from '@/lib/format';
import { postsService } from '@/services/posts.service';

export const dynamic = 'force-dynamic';

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const { search } = await searchParams;
  let posts = SAMPLE_POSTS;

  try {
    const res = await postsService.getPublicPosts({ page: 1, limit: 12, search });
    posts = res.items;
  } catch {
    if (search) {
      const keyword = search.toLowerCase();
      posts = SAMPLE_POSTS.filter((p) => p.title.toLowerCase().includes(keyword));
    }
  }

  return (
    <div>
      <PageHeader
        title="Tin tức & Hoạt động Đoàn"
        description="Tổng hợp thông báo, sự kiện và các phong trào thanh niên tại cơ quan."
      />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <form method="GET" className="mb-8 flex max-w-md gap-2">
          <input
            name="search"
            defaultValue={search ?? ''}
            placeholder="Tìm kiếm bài viết..."
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-[#0066B3] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#0066B3] px-4 py-2 text-sm font-medium text-white hover:bg-[#00529B]"
          >
            Tìm kiếm
          </button>
        </form>

        {posts.length === 0 ? (
          <Card className="p-8 text-center text-sm text-slate-500">
            Không tìm thấy bài viết phù hợp.
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { FileText, Newspaper } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { documentsService } from '@/services/documents.service';
import { postsService } from '@/services/posts.service';

export default function AdminDashboardPage() {
  const [postCount, setPostCount] = useState<number>(0);
  const [docCount, setDocCount] = useState<number>(0);

  useEffect(() => {
    Promise.all([
      postsService.getAdminPosts(1, 1).then((res) => setPostCount(res.meta.total)),
      documentsService.getDocuments({ page: 1, limit: 1 }).then((res) => setDocCount(res.meta.total)),
    ]).catch(() => undefined);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Bảng điều khiển Quản trị</h1>
        <p className="mt-1 text-sm text-slate-500">
          Quản lý tin tức, hoạt động phong trào và kho văn bản của Đoàn Thanh Niên cơ quan.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Tổng số bài viết</p>
              <p className="mt-1 text-3xl font-bold text-[#0066B3]">{postCount}</p>
            </div>
            <Newspaper className="h-8 w-8 text-sky-200" />
          </div>
          <Link
            href="/admin/bai-viet"
            className="mt-4 inline-block text-sm font-medium text-[#0066B3] hover:underline"
          >
            Quản lý bài viết →
          </Link>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Tổng số văn bản</p>
              <p className="mt-1 text-3xl font-bold text-[#0066B3]">{docCount}</p>
            </div>
            <FileText className="h-8 w-8 text-sky-200" />
          </div>
          <Link
            href="/admin/van-ban"
            className="mt-4 inline-block text-sm font-medium text-[#0066B3] hover:underline"
          >
            Quản lý văn bản →
          </Link>
        </Card>
      </div>
    </div>
  );
}

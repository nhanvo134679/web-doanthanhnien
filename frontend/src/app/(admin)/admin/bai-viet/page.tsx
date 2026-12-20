'use client';

import { ImagePlus, Pencil, Trash2, Eye, EyeOff, X } from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatDateVi } from '@/lib/format';
import { ApiError, resolveAssetUrl } from '@/services/api-client';
import { categoriesService } from '@/services/categories.service';
import { mediaService } from '@/services/media.service';
import { postsService } from '@/services/posts.service';
import type { Category, Post, PostStatus } from '@/types';

const STATUS_LABELS: Record<PostStatus, string> = {
  PUBLISHED: 'Đã xuất bản',
  DRAFT: 'Bản nháp',
  ARCHIVED: 'Đã lưu trữ',
};

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [status, setStatus] = useState<PostStatus>('PUBLISHED');
  const [isFeatured, setIsFeatured] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  async function loadData() {
    const [postsRes, catsRes] = await Promise.all([
      postsService.getAdminPosts(1, 30),
      categoriesService.getCategories('POST'),
    ]);
    setPosts(postsRes.items);
    setCategories(catsRes);
    if (!categoryId && catsRes.length > 0) {
      setCategoryId(catsRes[0].id);
    }
  }

  useEffect(() => {
    loadData().catch(() => {
      setFeedback({ type: 'error', text: 'Không tải được danh sách bài viết từ máy chủ.' });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setSummary('');
    setContent('');
    setThumbnailUrl('');
    setStatus('PUBLISHED');
    setIsFeatured(false);
    if (categories.length > 0) {
      setCategoryId(categories[0].id);
    }
  }

  function startEdit(post: Post) {
    setEditingId(post.id);
    setTitle(post.title);
    setSummary(post.summary);
    setContent(post.content);
    setCategoryId(post.category.id);
    setThumbnailUrl(post.thumbnailUrl ?? '');
    setStatus(post.status);
    setIsFeatured(post.isFeatured);
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setFeedback(null);
    try {
      const uploaded = await mediaService.uploadFile(file);
      setThumbnailUrl(uploaded.fileUrl);
      setFeedback({ type: 'success', text: `Đã tải ảnh lên: ${uploaded.originalName}` });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof ApiError ? err.message : 'Tải ảnh thất bại.',
      });
    } finally {
      setUploadingImage(false);
      event.target.value = '';
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!categoryId) return;
    setSaving(true);
    setFeedback(null);

    try {
      const payload = {
        title,
        summary,
        content,
        categoryId,
        thumbnailUrl: thumbnailUrl.trim() || undefined,
        status,
        isFeatured,
      };

      if (editingId) {
        await postsService.updatePost(editingId, payload);
        setFeedback({ type: 'success', text: 'Đã cập nhật bài viết thành công.' });
      } else {
        await postsService.createPost(payload);
        setFeedback({ type: 'success', text: 'Đã đăng bài viết mới thành công.' });
      }

      resetForm();
      await loadData();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof ApiError ? err.message : 'Không thể lưu bài viết.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleStatus(post: Post) {
    const nextStatus: PostStatus = post.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    setFeedback(null);
    try {
      await postsService.updatePost(post.id, { status: nextStatus });
      await loadData();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof ApiError ? err.message : 'Không đổi được trạng thái bài viết.',
      });
    }
  }

  async function handleDelete(post: Post) {
    if (!window.confirm(`Bạn chắc chắn muốn xóa bài viết "${post.title}"?`)) {
      return;
    }
    setFeedback(null);
    try {
      await postsService.deletePost(post.id);
      if (editingId === post.id) {
        resetForm();
      }
      setFeedback({ type: 'success', text: 'Đã xóa bài viết.' });
      await loadData();
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err instanceof ApiError
            ? err.message
            : 'Chỉ tài khoản ADMIN mới có quyền xóa hoặc đã có lỗi xảy ra.',
      });
    }
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Quản lý bài viết</h1>

      {feedback && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {editingId ? 'Chỉnh sửa bài viết' : 'Đăng bài viết mới'}
          </h2>
          {editingId && (
            <Button type="button" variant="outline" onClick={resetForm}>
              <X className="h-4 w-4" />
              Hủy sửa
            </Button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Tiêu đề</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Chuyên mục</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Ảnh bìa bài viết</label>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <ImagePlus className="h-4 w-4 text-[#0066B3]" />
                {uploadingImage ? 'Đang tải ảnh...' : 'Chọn ảnh từ máy'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  disabled={uploadingImage}
                  className="hidden"
                />
              </label>
              <input
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="Hoặc dán đường dẫn ảnh (/uploads/...)"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            {thumbnailUrl && (
              <div className="mt-3 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveAssetUrl(thumbnailUrl)}
                  alt="Xem trước ảnh bìa"
                  className="h-20 w-32 rounded-lg border border-slate-200 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setThumbnailUrl('')}
                  className="text-xs text-red-600 hover:underline"
                >
                  Gỡ ảnh bìa
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Tóm tắt</label>
            <input
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Nội dung chi tiết</label>
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PostStatus)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="PUBLISHED">Xuất bản ngay</option>
                <option value="DRAFT">Lưu bản nháp</option>
              </select>

              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#0066B3]"
                />
                Đánh dấu tin nổi bật
              </label>
            </div>

            <Button type="submit" disabled={saving || uploadingImage}>
              {saving ? 'Đang lưu...' : editingId ? 'Cập nhật bài viết' : 'Lưu bài viết'}
            </Button>
          </div>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-semibold text-slate-900">Danh sách bài viết ({posts.length})</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-slate-900">{post.title}</p>
                  {post.isFeatured && <Badge tone="red">Nổi bật</Badge>}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {post.category.name} • {formatDateVi(post.createdAt)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={post.status === 'PUBLISHED' ? 'green' : 'slate'}>
                  {STATUS_LABELS[post.status]}
                </Badge>
                <button
                  type="button"
                  onClick={() => handleToggleStatus(post)}
                  title={post.status === 'PUBLISHED' ? 'Chuyển về nháp' : 'Xuất bản'}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {post.status === 'PUBLISHED' ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      Ẩn
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      Đăng
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(post)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-[#0066B3] hover:bg-sky-50"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(post)}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

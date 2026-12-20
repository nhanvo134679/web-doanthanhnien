'use client';

import { FileUp, Pencil, Trash2, X, Download } from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatDateVi } from '@/lib/format';
import { ApiError, resolveAssetUrl } from '@/services/api-client';
import { categoriesService } from '@/services/categories.service';
import { documentsService } from '@/services/documents.service';
import { mediaService } from '@/services/media.service';
import type { Category, DocumentItem } from '@/types';

export default function AdminDocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [documentCode, setDocumentCode] = useState('');
  const [summary, setSummary] = useState('');
  const [issuingBody, setIssuingBody] = useState('');
  const [issuedAt, setIssuedAt] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  async function loadData() {
    const [docsRes, catsRes] = await Promise.all([
      documentsService.getDocuments({ page: 1, limit: 30 }),
      categoriesService.getCategories('DOCUMENT'),
    ]);
    setDocuments(docsRes.items);
    setCategories(catsRes);
    if (!categoryId && catsRes.length > 0) {
      setCategoryId(catsRes[0].id);
    }
  }

  useEffect(() => {
    loadData().catch(() => {
      setFeedback({ type: 'error', text: 'Không tải được danh sách văn bản từ máy chủ.' });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setDocumentCode('');
    setSummary('');
    setIssuingBody('');
    setIssuedAt('');
    setFileUrl('');
    setFileName('');
    if (categories.length > 0) {
      setCategoryId(categories[0].id);
    }
  }

  function startEdit(doc: DocumentItem) {
    setEditingId(doc.id);
    setTitle(doc.title);
    setDocumentCode(doc.documentCode ?? '');
    setSummary(doc.summary ?? '');
    setIssuingBody(doc.issuingBody ?? '');
    setIssuedAt(doc.issuedAt ? doc.issuedAt.slice(0, 10) : '');
    setFileUrl(doc.fileUrl);
    setFileName(doc.fileName);
    setCategoryId(doc.category.id);
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleFileUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingFile(true);
    setFeedback(null);
    try {
      const uploaded = await mediaService.uploadFile(file);
      setFileUrl(uploaded.fileUrl);
      setFileName(uploaded.originalName);
      if (!title.trim()) {
        setTitle(uploaded.originalName.replace(/\.[^/.]+$/, ''));
      }
      setFeedback({ type: 'success', text: `Đã tải tệp lên: ${uploaded.originalName}` });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof ApiError ? err.message : 'Tải tệp văn bản thất bại.',
      });
    } finally {
      setUploadingFile(false);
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
        documentCode: documentCode.trim() || undefined,
        summary: summary.trim() || undefined,
        issuingBody: issuingBody.trim() || undefined,
        issuedAt: issuedAt || undefined,
        fileUrl,
        fileName: fileName.trim() || 'tai-lieu.pdf',
        categoryId,
      };

      if (editingId) {
        await documentsService.updateDocument(editingId, payload);
        setFeedback({ type: 'success', text: 'Đã cập nhật văn bản thành công.' });
      } else {
        await documentsService.createDocument(payload);
        setFeedback({ type: 'success', text: 'Đã thêm văn bản mới thành công.' });
      }

      resetForm();
      await loadData();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof ApiError ? err.message : 'Không thể lưu văn bản.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(doc: DocumentItem) {
    if (!window.confirm(`Bạn chắc chắn muốn xóa văn bản "${doc.title}"?`)) {
      return;
    }
    setFeedback(null);
    try {
      await documentsService.deleteDocument(doc.id);
      if (editingId === doc.id) {
        resetForm();
      }
      setFeedback({ type: 'success', text: 'Đã xóa văn bản.' });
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
      <h1 className="text-2xl font-bold text-slate-900">Quản lý văn bản - biểu mẫu</h1>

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
            {editingId ? 'Chỉnh sửa văn bản' : 'Thêm văn bản mới'}
          </h2>
          {editingId && (
            <Button type="button" variant="outline" onClick={resetForm}>
              <X className="h-4 w-4" />
              Hủy sửa
            </Button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700">
              Tệp đính kèm (PDF / Word)
            </label>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <FileUp className="h-4 w-4 text-[#0066B3]" />
                {uploadingFile ? 'Đang tải tệp...' : 'Chọn tệp PDF/DOCX từ máy'}
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleFileUpload}
                  disabled={uploadingFile}
                  className="hidden"
                />
              </label>
              <input
                required
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="Đường dẫn tệp (tự động điền khi tải lên)"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Tên văn bản</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Loại văn bản</label>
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

          <div>
            <label className="block text-sm font-medium text-slate-700">Số ký hiệu</label>
            <input
              value={documentCode}
              onChange={(e) => setDocumentCode(e.target.value)}
              placeholder="VD: 05-KH/ĐTN"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Ngày ban hành</label>
            <input
              type="date"
              value={issuedAt}
              onChange={(e) => setIssuedAt(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Cơ quan ban hành</label>
            <input
              value={issuingBody}
              onChange={(e) => setIssuingBody(e.target.value)}
              placeholder="VD: BCH Đoàn Cơ Quan"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Tên file hiển thị</label>
            <input
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="VD: ke-hoach-2026.pdf"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700">Trích yếu ngắn</label>
            <input
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="sm:col-span-2 flex justify-end">
            <Button type="submit" disabled={saving || uploadingFile}>
              {saving ? 'Đang lưu...' : editingId ? 'Cập nhật văn bản' : 'Thêm văn bản'}
            </Button>
          </div>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-semibold text-slate-900">Danh sách văn bản ({documents.length})</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {doc.documentCode && <Badge tone="slate">{doc.documentCode}</Badge>}
                  <Badge tone="blue">{doc.category.name}</Badge>
                </div>
                <p className="mt-1.5 font-medium text-slate-900">{doc.title}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {doc.fileName} • {formatDateVi(doc.issuedAt ?? doc.createdAt)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={resolveAssetUrl(doc.fileUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Xem
                </a>
                <button
                  type="button"
                  onClick={() => startEdit(doc)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-[#0066B3] hover:bg-sky-50"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(doc)}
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

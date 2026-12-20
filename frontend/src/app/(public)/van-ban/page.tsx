import { PageHeader } from '@/components/shared/page-header';
import { DocumentList } from '@/features/documents/document-list';
import { SAMPLE_DOCUMENTS } from '@/lib/format';
import { documentsService } from '@/services/documents.service';

export const dynamic = 'force-dynamic';

export default async function DocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const { search } = await searchParams;
  let documents = SAMPLE_DOCUMENTS;

  try {
    const res = await documentsService.getDocuments({ page: 1, limit: 20, search });
    documents = res.items;
  } catch {
    if (search) {
      const keyword = search.toLowerCase();
      documents = SAMPLE_DOCUMENTS.filter(
        (d) =>
          d.title.toLowerCase().includes(keyword) ||
          (d.documentCode ?? '').toLowerCase().includes(keyword),
      );
    }
  }

  return (
    <div>
      <PageHeader
        title="Kho Văn bản - Biểu mẫu Đoàn"
        description="Tra cứu nghị quyết, kế hoạch công tác, hướng dẫn và biểu mẫu dành cho đoàn viên."
      />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <form method="GET" className="mb-8 flex max-w-md gap-2">
          <input
            name="search"
            defaultValue={search ?? ''}
            placeholder="Tìm theo tên hoặc số hiệu văn bản..."
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-[#0066B3] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#0066B3] px-4 py-2 text-sm font-medium text-white hover:bg-[#00529B]"
          >
            Tra cứu
          </button>
        </form>

        <DocumentList documents={documents} />
      </div>
    </div>
  );
}

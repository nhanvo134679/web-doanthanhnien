import { FileText, Download, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { formatDateVi } from '@/lib/format';
import { resolveAssetUrl } from '@/services/api-client';
import type { DocumentItem } from '@/types';

interface DocumentListProps {
  documents: DocumentItem[];
}

export function DocumentList({ documents }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <Card className="p-8 text-center text-sm text-slate-500">
        Chưa có văn bản nào được đăng tải.
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {documents.map((doc) => (
        <Card
          key={doc.id}
          className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-sky-50 p-2.5 text-[#0066B3]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {doc.documentCode && <Badge tone="slate">{doc.documentCode}</Badge>}
                <Badge tone="blue">{doc.category.name}</Badge>
              </div>
              <h3 className="mt-1.5 font-semibold text-slate-900">{doc.title}</h3>
              {doc.summary && <p className="mt-1 text-sm text-slate-600">{doc.summary}</p>}
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Ngày ban hành: {formatDateVi(doc.issuedAt ?? doc.createdAt)}
                </span>
                {doc.issuingBody && <span>Cơ quan ban hành: {doc.issuingBody}</span>}
              </div>
            </div>
          </div>

          <a
            href={resolveAssetUrl(doc.fileUrl)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#0066B3] px-3.5 py-2 text-sm font-medium text-[#0066B3] transition-colors hover:bg-[#0066B3] hover:text-white"
          >
            <Download className="h-4 w-4" />
            Tải xuống
          </a>
        </Card>
      ))}
    </div>
  );
}

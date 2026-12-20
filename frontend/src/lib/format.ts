import type { DocumentItem, Post } from '@/types';

/**
 * Formats an ISO date string into standard Vietnamese dd/mm/yyyy display.
 */
export function formatDateVi(value?: string | null): string {
  if (!value) return 'Chưa cập nhật';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Chưa cập nhật';
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/**
 * Fallback sample posts displayed only if the Backend API is not yet running.
 */
export const SAMPLE_POSTS: Post[] = [
  {
    id: 'sample-1',
    title: 'Phát động phong trào Thanh niên tình nguyện và Chuyển đổi số cơ quan năm 2026',
    slug: 'phat-dong-phong-trao-thanh-nien-tinh-nguyen-2026',
    summary:
      'Ban Chấp hành Đoàn cơ quan phát động chuỗi hoạt động xung kích chuyển đổi số, cải tiến nghiệp vụ và an sinh xã hội.',
    content:
      'Hướng tới nâng cao chất lượng công tác Đoàn gắn với nhiệm vụ chuyên môn, toàn thể đoàn viên cơ quan tích cực tham gia các đội hình tình nguyện, ứng dụng công nghệ số trong xử lý công việc hàng ngày và thực hiện các công trình thanh niên thiết thực.',
    status: 'PUBLISHED',
    isFeatured: true,
    publishedAt: '2026-03-26T08:00:00.000Z',
    createdAt: '2026-03-26T08:00:00.000Z',
    category: { id: 'cat-1', name: 'Hoạt động phong trào', slug: 'hoat-dong-phong-trao' },
    author: { id: 'u-1', fullName: 'Ban Chấp Hành Đoàn Cơ Quan', position: 'BCH Đoàn' },
  },
  {
    id: 'sample-2',
    title: 'Hội nghị tổng kết công tác Đoàn và phong trào thanh niên cơ quan',
    slug: 'hoi-nghi-tong-ket-cong-tac-doan-va-phong-trao-thanh-nien',
    summary:
      'Đánh giá kết quả thực hiện nhiệm vụ công tác Đoàn trong năm qua và đề ra phương hướng nhiệm vụ trọng tâm năm mới.',
    content:
      'Hội nghị đã ghi nhận nhiều sáng kiến cải tiến của đoàn viên các chi đoàn trực thuộc, đồng thời biểu dương các tập thể và cá nhân có thành tích xuất sắc trong công tác chuyên môn và hoạt động phong trào.',
    status: 'PUBLISHED',
    isFeatured: false,
    publishedAt: '2026-02-15T08:00:00.000Z',
    createdAt: '2026-02-15T08:00:00.000Z',
    category: { id: 'cat-2', name: 'Tin tức cơ quan', slug: 'tin-tuc-co-quan' },
    author: { id: 'u-1', fullName: 'Ban Chấp Hành Đoàn Cơ Quan', position: 'BCH Đoàn' },
  },
];

export const SAMPLE_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    title: 'Kế hoạch công tác Đoàn và phong trào thanh niên cơ quan năm 2026',
    documentCode: '01-KH/ĐTN',
    summary: 'Chương trình hành động trọng tâm theo từng quý của Ban Chấp hành Đoàn cơ quan.',
    fileUrl: '#demo-file',
    fileName: 'ke-hoach-cong-tac-doan-2026.pdf',
    issuingBody: 'BCH Đoàn Thanh Niên Cơ Quan',
    issuedAt: '2026-01-15T00:00:00.000Z',
    createdAt: '2026-01-15T00:00:00.000Z',
    category: { id: 'cat-doc-1', name: 'Nghị quyết - Kế hoạch', slug: 'nghi-quyet-ke-hoach' },
  },
  {
    id: 'doc-2',
    title: 'Mẫu phiếu đăng ký chương trình Rèn luyện đoàn viên',
    documentCode: 'BM-02/ĐTN',
    summary: 'Biểu mẫu dành cho đoàn viên các chi đoàn đăng ký nội dung phấn đấu đầu năm.',
    fileUrl: '#demo-file',
    fileName: 'mau-phieu-ren-luyen-doan-vien.docx',
    issuingBody: 'BCH Đoàn Thanh Niên Cơ Quan',
    issuedAt: '2026-02-01T00:00:00.000Z',
    createdAt: '2026-02-01T00:00:00.000Z',
    category: { id: 'cat-doc-2', name: 'Biểu mẫu Đoàn viên', slug: 'bieu-mau-doan-vien' },
  },
];

import { PageHeader } from '@/components/shared/page-header';
import { Card } from '@/components/ui/card';

const BOARD_MEMBERS = [
  { role: 'Bí thư Đoàn cơ quan', name: 'Cập nhật họ tên đồng chí Bí thư', unit: 'Ban Chấp Hành' },
  {
    role: 'Phó Bí thư Đoàn cơ quan',
    name: 'Cập nhật họ tên đồng chí Phó Bí thư',
    unit: 'Ban Chấp Hành',
  },
  { role: 'Ủy viên Ban Chấp Hành', name: 'Phụ trách Tuyên giáo & Phong trào', unit: 'Các Chi đoàn' },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="Giới thiệu Đoàn Thanh Niên Cơ Quan"
        description="Cơ cấu tổ chức, chức năng nhiệm vụ và Ban Chấp Hành Đoàn cơ quan."
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Sứ mệnh &amp; Nhiệm vụ trọng tâm</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Đoàn Thanh Niên cơ quan là tổ chức chính trị - xã hội của thanh niên trong cơ quan, giữ
            vai trò nòng cốt trong công tác giáo dục lý tưởng cách mạng, xung kích thực hiện nhiệm
            vụ chuyên môn, chuyển đổi số và tổ chức các hoạt động tình nguyện vì cộng đồng.
          </p>
        </Card>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Cơ cấu Ban Chấp Hành</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {BOARD_MEMBERS.map((member) => (
              <Card key={member.role} className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#0066B3]">
                  {member.role}
                </p>
                <p className="mt-2 text-base font-semibold text-slate-900">{member.name}</p>
                <p className="mt-1 text-sm text-slate-500">{member.unit}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

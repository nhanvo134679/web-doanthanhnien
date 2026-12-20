import { CategoryType, PostStatus, PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@doanthanhnien.local';
  const passwordHash = await bcrypt.hash('Admin@123456', 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash,
      fullName: 'Quản trị viên Đoàn Cơ Quan',
      position: 'Bí thư Đoàn cơ quan',
      role: UserRole.ADMIN,
    },
  });

  const catNews = await prisma.category.upsert({
    where: { slug: 'tin-tuc-co-quan' },
    update: {},
    create: {
      name: 'Tin tức cơ quan',
      slug: 'tin-tuc-co-quan',
      type: CategoryType.POST,
      description: 'Tin tức thời sự và hoạt động nổi bật của Đoàn cơ quan.',
    },
  });

  const catActivities = await prisma.category.upsert({
    where: { slug: 'hoat-dong-phong-trao' },
    update: {},
    create: {
      name: 'Hoạt động phong trào',
      slug: 'hoat-dong-phong-trao',
      type: CategoryType.POST,
      description: 'Các chương trình tình nguyện, văn hóa, thể thao của đoàn viên.',
    },
  });

  const catDocs = await prisma.category.upsert({
    where: { slug: 'nghi-quyet-ke-hoach' },
    update: {},
    create: {
      name: 'Nghị quyết - Kế hoạch',
      slug: 'nghi-quyet-ke-hoach',
      type: CategoryType.DOCUMENT,
      description: 'Văn bản chỉ đạo, kế hoạch công tác Đoàn hàng năm.',
    },
  });

  const catForms = await prisma.category.upsert({
    where: { slug: 'bieu-mau-doan-vien' },
    update: {},
    create: {
      name: 'Biểu mẫu Đoàn viên',
      slug: 'bieu-mau-doan-vien',
      type: CategoryType.DOCUMENT,
      description: 'Các mẫu hồ sơ, đơn đăng ký và sổ tay nghiệp vụ Đoàn.',
    },
  });

  await prisma.post.upsert({
    where: { slug: 'phat-dong-phong-trao-thanh-nien-tinh-nguyen-2026' },
    update: {},
    create: {
      title: 'Phát động phong trào Thanh niên tình nguyện và Chuyển đổi số cơ quan',
      slug: 'phat-dong-phong-trao-thanh-nien-tinh-nguyen-2026',
      summary:
        'Ban Chấp hành Đoàn cơ quan chính thức phát động chuỗi hoạt động xung kích chuyển đổi số và tình nguyện vì cộng đồng.',
      content:
        'Hướng tới chào mừng các ngày lễ lớn và nâng cao hiệu quả công tác chuyên môn, Ban Chấp hành Đoàn Thanh Niên cơ quan kêu gọi toàn thể đoàn viên tích cực tham gia đội hình thanh niên xung kích chuyển đổi số, cải tiến quy trình làm việc và các hoạt động an sinh xã hội.',
      status: PostStatus.PUBLISHED,
      isFeatured: true,
      publishedAt: new Date(),
      authorId: admin.id,
      categoryId: catActivities.id,
    },
  });

  await prisma.post.upsert({
    where: { slug: 'hoi-nghi-tong-ket-cong-tac-doan-va-phong-trao-thanh-nien' },
    update: {},
    create: {
      title: 'Hội nghị tổng kết công tác Đoàn và phong trào thanh niên cơ quan',
      slug: 'hoi-nghi-tong-ket-cong-tac-doan-va-phong-trao-thanh-nien',
      summary:
        'Đánh giá kết quả thực hiện nhiệm vụ công tác Đoàn trong năm qua và đề ra phương hướng nhiệm vụ trọng tâm năm mới.',
      content:
        'Tại hội nghị, các chi đoàn trực thuộc đã đóng góp nhiều tham luận thiết thực về công tác giáo dục chính trị tư tưởng, bồi dưỡng đoàn viên ưu tú và tổ chức sinh hoạt chi đoàn theo chuyên đề gắn với nhiệm vụ chuyên môn của từng phòng ban.',
      status: PostStatus.PUBLISHED,
      isFeatured: false,
      publishedAt: new Date(),
      authorId: admin.id,
      categoryId: catNews.id,
    },
  });

  const existingDocs = await prisma.document.count();
  if (existingDocs === 0) {
    await prisma.document.createMany({
      data: [
        {
          title: 'Kế hoạch công tác Đoàn và phong trào thanh niên cơ quan năm 2026',
          documentCode: '01-KH/ĐTN',
          summary: 'Chương trình hành động trọng tâm theo từng quý của Ban Chấp hành Đoàn cơ quan.',
          fileUrl: '/van-ban/ke-hoach-cong-tac-doan-2026.pdf',
          fileName: 'ke-hoach-cong-tac-doan-2026.pdf',
          issuingBody: 'BCH Đoàn Thanh Niên Cơ Quan',
          issuedAt: new Date('2026-01-15'),
          categoryId: catDocs.id,
          uploadedById: admin.id,
        },
        {
          title: 'Mẫu phiếu đăng ký chương trình Rèn luyện đoàn viên',
          documentCode: 'BM-02/ĐTN',
          summary: 'Biểu mẫu dành cho đoàn viên các chi đoàn đăng ký nội dung phấn đấu đầu năm.',
          fileUrl: '/van-ban/mau-phieu-ren-luyen-doan-vien.docx',
          fileName: 'mau-phieu-ren-luyen-doan-vien.docx',
          issuingBody: 'BCH Đoàn Thanh Niên Cơ Quan',
          issuedAt: new Date('2026-02-01'),
          categoryId: catForms.id,
          uploadedById: admin.id,
        },
      ],
    });
  }

  console.log('Seed dữ liệu ban đầu thành công!');
}

main()
  .catch((error) => {
    console.error('Lỗi seed dữ liệu:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

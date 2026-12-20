# Kế hoạch Kiến trúc & Phát triển Website Đoàn Thanh Niên Cơ Quan

Tài liệu này lưu trữ định hướng công nghệ, cấu trúc thư mục, lộ trình phát triển và cẩm nang vận hành cho website Đoàn Thanh Niên cơ quan, phục vụ bảo trì, sửa lỗi và nâng cấp tính năng qua các nhiệm kỳ.

---

## 1. Lựa chọn Công nghệ (Tech Stack)

- **Ngôn ngữ chính:** **TypeScript** xuyên suốt cả Frontend và Backend (1 ngôn ngữ duy nhất, kiểm tra lỗi chặt chẽ ngay khi viết code, dễ bàn giao).
- **Frontend:** **Next.js (App Router)** + **React** + **TypeScript** + **Tailwind CSS**
- **Backend:** **NestJS (Node.js)** + **TypeScript** + **Prisma ORM** + **Swagger API Docs** (`/api/docs`)
- **Database:** **PostgreSQL** (miễn phí, ổn định, tìm kiếm tiếng Việt tốt, dễ sao lưu)
- **Đóng gói & Môi trường:** **Docker & Docker Compose**

### Lý do chọn kiến trúc này để dùng lâu dài
1. **Dễ làm & dễ bàn giao:** Toàn bộ dự án dùng chung 1 ngôn ngữ TypeScript; tài liệu API tự động sinh tại `/api/docs`.
2. **Dễ sửa lỗi (Fix bug):** TypeScript + Prisma ORM kiểm tra sai kiểu dữ liệu ngay lúc biên dịch; NestJS tách riêng `Controller -> Service -> Prisma` và có bộ bắt lỗi tập trung (`GlobalHttpExceptionFilter`).
3. **Dễ nâng cấp tính năng mới:** Backend chia module độc lập trong `backend/src/modules/`, Frontend chia theo feature trong `frontend/src/features/`. Khi thêm nghiệp vụ mới (ví dụ: Quản lý đoàn viên, Điểm danh QR), chỉ cần tạo thư mục module mới mà không sửa code cũ.

---

## 2. Cấu trúc thư mục chuẩn

```text
web-doanthanhnien/
├── docs/
│   └── ARCHITECTURE_PLAN.md    # Tài liệu kiến trúc & cẩm nang vận hành (file này)
├── docker-compose.yml          # Khởi chạy PostgreSQL cho môi trường dev/prod
├── .gitignore
├── README.md                   # Hướng dẫn cài đặt, chạy dev và mở rộng
├── backend/                    # Mã nguồn Backend (NestJS + Prisma)
└── frontend/                   # Mã nguồn Frontend (Next.js + Tailwind CSS)
```

### 2.1. Backend (`backend/`)

```text
backend/
├── prisma/
│   ├── schema.prisma           # Định nghĩa bảng dữ liệu (User, Category, Post, Document...)
│   └── seed.ts                 # Dữ liệu khởi tạo ban đầu (Admin mặc định, danh mục, bài mẫu)
├── uploads/                    # Lưu ảnh bìa bài viết & file văn bản (PDF/DOCX) tải lên
├── src/
│   ├── main.ts                 # Khởi chạy server, CORS, Static Uploads (/uploads/), Swagger (/api/docs)
│   ├── app.module.ts           # Module gốc
│   ├── config/                 # Cấu hình biến môi trường
│   ├── common/                 # Thành phần dùng chung (guards, decorators, filters, dto, utils)
│   ├── database/               # PrismaService kết nối PostgreSQL
│   └── modules/                # Các module nghiệp vụ độc lập (kèm file unit test *.spec.ts)
│       ├── health/             # Kiểm tra trạng thái hệ thống (/api/health)
│       ├── auth/               # Đăng nhập JWT, kiểm tra phiên (/api/auth)
│       ├── users/              # Quản lý tài khoản cán bộ
│       ├── categories/         # Danh mục tin tức & loại văn bản
│       ├── posts/              # Tin tức, thông báo, hoạt động phong trào
│       ├── documents/          # Kho văn bản, nghị quyết, biểu mẫu
│       └── media/              # Tải lên ảnh & tệp văn bản từ máy tính (/api/media/upload)
├── .env.example
├── package.json
└── tsconfig.json
```

### 2.2. Frontend (`frontend/`)

```text
frontend/
├── public/images/              # Logo, hình ảnh tĩnh (huy hiệu Đoàn)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout gốc
│   │   ├── globals.css         # Tailwind CSS & màu nhận diện Đoàn Thanh Niên
│   │   ├── (public)/           # Cổng thông tin công khai
│   │   │   ├── layout.tsx      # Navbar + Footer
│   │   │   ├── page.tsx        # Trang chủ
│   │   │   ├── gioi-thieu/     # Giới thiệu tổ chức Đoàn & Ban Chấp Hành
│   │   │   ├── tin-tuc/        # Danh sách & chi tiết bài viết ([slug])
│   │   │   └── van-ban/        # Tra cứu & tải văn bản, biểu mẫu
│   │   ├── (auth)/dang-nhap/   # Trang đăng nhập quản trị
│   │   └── (admin)/admin/      # Khu vực quản trị CMS (thêm, sửa, ẩn, xóa, upload file)
│   ├── components/
│   │   ├── ui/                 # UI primitives (Button, Card, Badge)
│   │   └── shared/             # Navbar, Footer, PageHeader
│   ├── features/               # Logic & UI theo từng nghiệp vụ (auth, posts, documents)
│   ├── services/               # Giao tiếp REST API với Backend (api-client, auth, posts, documents, media, categories)
│   ├── lib/                    # Tiện ích định dạng ngày tháng & dữ liệu mẫu fallback
│   └── types/                  # TypeScript interfaces dùng chung
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 3. Lộ trình tính năng

### Giai đoạn 1 (Nội dung ban đầu - Đã hoàn thiện khung cơ bản)
- Cổng thông tin công khai: Trang chủ, Giới thiệu cơ cấu Đoàn cơ quan, Tin tức – Sự kiện, Kho Văn bản – Biểu mẫu.
- Trang quản trị nội bộ (CMS): Đăng nhập phân quyền (`ADMIN`, `EDITOR`), tạo/sửa/ẩn-hiện/xóa bài viết và văn bản, tải ảnh & file PDF/DOCX trực tiếp từ máy tính.
- Kết nối Backend API chuẩn REST + Swagger Docs.

### Giai đoạn 2 (Mở rộng sau khi vận hành ổn định)
- Module `members`: Quản lý hồ sơ Đoàn viên & các Chi đoàn trực thuộc.
- Module `events`: Đăng ký tham gia hoạt động & điểm danh bằng mã QR.
- Module `reports`: Thống kê, xuất báo cáo Excel/PDF theo tháng/quý/năm.

---

## 4. Định hướng đẩy lên công khai (Tham khảo khi triển khai sau này)

Vì cơ quan chưa có sẵn server riêng, có 2 phương án tối ưu chi phí nhất để đưa web lên mạng công khai:

| Mô hình triển khai | Chi phí ước tính | Ghi chú |
| :--- | :--- | :--- |
| **1. VPS Linux giá rẻ + Docker Compose** *(Khuyên dùng chính thức)* | **~100.000 – 150.000đ / tháng** (+ tên miền ~250k–800k/năm) | Toàn bộ Frontend + Backend + PostgreSQL + File nằm trên 1 VPS tại Việt Nam, không giới hạn gói free, dễ backup & bàn giao. |
| **2. Cloud Free Tier** *(Vercel + Supabase/Neon + Render + Cloudflare R2)* | **0đ / tháng** | Phù hợp để chạy thử nghiệm/trình diễn trước khi duyệt ngân sách thuê VPS. |

> Khi chuyển từ môi trường local sang triển khai công khai, chỉ cần cập nhật biến môi trường (`.env`) và cấu hình `docker-compose.yml`, không cần sửa mã nguồn nghiệp vụ.

---

## 5. Cẩm nang tự vận hành & xử lý lỗi nhanh (Cho người không chuyên code)

### 5.1. Xem và sửa dữ liệu Database bằng giao diện (như Excel)
Thay vì viết lệnh SQL, chạy lệnh sau trong thư mục `backend/`:
```powershell
npx.cmd prisma studio
```
Trình duyệt sẽ tự mở trang quản lý trực quan toàn bộ bảng `User`, `Category`, `Post`, `Document` để bạn kiểm tra hoặc chỉnh sửa nhanh.

### 5.2. Bản đồ tra cứu: Lỗi ở đâu -> Mở thư mục nào?

| Triệu chứng / Nhu cầu | Thư mục / File cần kiểm tra |
| :--- | :--- |
| Sửa chữ, màu sắc, menu đầu trang / chân trang | `frontend/src/components/shared/navbar.tsx` hoặc `footer.tsx` |
| Sửa nội dung Trang chủ hoặc trang Giới thiệu | `frontend/src/app/(public)/page.tsx` hoặc `gioi-thieu/page.tsx` |
| Lỗi hiển thị hoặc form trong trang Quản trị | `frontend/src/app/(admin)/admin/` |
| Lỗi đăng nhập / không lưu phiên làm việc | `backend/src/modules/auth/` và `frontend/src/services/api-client.ts` |
| Lỗi thêm/sửa/xóa bài viết hoặc văn bản | `backend/src/modules/posts/` hoặc `backend/src/modules/documents/` |
| Lỗi tải file lên (ảnh, PDF, Word) | `backend/src/modules/media/` |
| Kiểm tra API trực tiếp không cần qua giao diện web | Mở `http://localhost:3001/api/docs` (Swagger) |

### 5.3. Checklist tối thiểu trước khi đưa web lên mạng công khai
1. **Đổi mật khẩu tài khoản Admin mẫu** (`admin@doanthanhnien.local`) ngay sau khi chạy seed lần đầu.
2. **Đổi `JWT_SECRET`** trong `backend/.env` thành chuỗi ký tự ngẫu nhiên dài (ít nhất 32 ký tự).
3. **Cập nhật địa chỉ tên miền thật:** Đặt `FRONTEND_URL` trong `backend/.env` và `NEXT_PUBLIC_API_URL` trong `frontend/.env.local` theo tên miền chính thức.
4. **Sao lưu định kỳ:** Lưu lại dữ liệu PostgreSQL (`pg_dump`) và toàn bộ thư mục `backend/uploads/` (nơi chứa ảnh và file PDF).

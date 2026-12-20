# Website Đoàn Thanh Niên Cơ Quan

Cổng thông tin điện tử và hệ thống quản lý nội dung (CMS) cho Đoàn Thanh Niên cơ quan, xây dựng theo kiến trúc **Modular TypeScript** để vận hành lâu dài, dễ sửa lỗi và dễ mở rộng tính năng mới.

Tài liệu kiến trúc, bản đồ sửa lỗi và lộ trình chi tiết được lưu tại: [docs/ARCHITECTURE_PLAN.md](docs/ARCHITECTURE_PLAN.md).

## Công nghệ sử dụng

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Backend:** NestJS + TypeScript + Prisma ORM + Swagger Docs
- **Database:** PostgreSQL (chạy qua Docker Compose)

## Cấu trúc thư mục

```text
web-doanthanhnien/
├── docs/ARCHITECTURE_PLAN.md   # Tài liệu kiến trúc, lộ trình & cẩm nang sửa lỗi
├── docker-compose.yml          # Khởi chạy PostgreSQL
├── backend/                    # API Server (NestJS + Prisma + Uploads)
└── frontend/                   # Giao diện Web (Next.js)
```

## Hướng dẫn chạy môi trường phát triển (Local)

> **Lưu ý trên Windows PowerShell:** Nếu máy bạn chặn chạy file `.ps1` (`npm.ps1 cannot be loaded`), hãy dùng `npm.cmd` và `npx.cmd` thay cho `npm` và `npx`, hoặc chạy bằng Command Prompt (`cmd`).

### 1. Khởi động Database (PostgreSQL)

```powershell
docker compose up -d
```

### 2. Chạy Backend

```powershell
cd backend
copy .env.example .env
npm.cmd install
npx.cmd prisma generate
npx.cmd prisma migrate dev --name init
npx.cmd prisma db seed
npm.cmd run start:dev
```

- API Backend chạy tại: `http://localhost:3001/api`
- Tài liệu API (Swagger): `http://localhost:3001/api/docs`
- Mở giao diện quản lý Database trực quan (Prisma Studio): `npx.cmd prisma studio`

### 3. Chạy Frontend

Mở terminal mới:

```powershell
cd frontend
copy .env.example .env.local
npm.cmd install
npm.cmd run dev
```

- Website chạy tại: `http://localhost:3000`
- Trang quản trị: `http://localhost:3000/dang-nhap` (tài khoản mẫu từ seed: `admin@doanthanhnien.local` / `Admin@123456` — hãy đổi mật khẩu trước khi dùng thật).

## Quy tắc mở rộng tính năng mới

- **Backend:** Tạo thư mục module mới trong `backend/src/modules/<tinh-nang>/`, cập nhật bảng trong `backend/prisma/schema.prisma` và chạy `npx.cmd prisma migrate dev`.
- **Frontend:** Tạo giao diện tại `frontend/src/features/<tinh-nang>/` và trang định tuyến trong `frontend/src/app/`.

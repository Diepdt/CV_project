# Hệ Thống Hỗ Trợ Tuyển Dụng và Matching CV Bằng AI

Dự án Monorepo này là kiến trúc nền tảng (boilerplate) cho hệ thống tuyển dụng thông minh, tích hợp phân tích CV và so khớp mức độ tương thích của CV ứng viên với tin tuyển dụng bằng Trí tuệ nhân tạo (AI).

---

## 🛠️ Công Nghệ Sử Dụng

### Backend (`/server`)
- **Runtime**: Node.js
- **Framework**: Express (với TypeScript)
- **Database**: MongoDB & Mongoose ORM
- **Security & Logging**: Helmet, CORS, Morgan logger
- **Environment**: Dotenv để quản lý các biến môi trường
- **Dev-tooling**: ts-node-dev (hot-reload khi phát triển)

### Frontend (`/client`)
- **Library**: React 18 & TypeScript
- **Bundler**: Vite (Fast HMR)
- **Styling**: Tailwind CSS v4.0 (Engine biên dịch nhanh hơn, tích hợp trực tiếp qua CSS variables)
- **Icons**: Lucide React
- **HTTP client**: Axios

### Monorepo Tooling
- **Package Manager**: [pnpm Workspaces](https://pnpm.io/workspaces) (Chia sẻ và quản lý dependencies hiệu quả giữa client và server).

---

## 📂 Cấu Trúc Thư Mục

```text
├── client/                      # Mã nguồn Frontend (React + Vite + Tailwind v4)
│   ├── src/
│   │   ├── assets/              # Hình ảnh, icon tĩnh
│   │   ├── components/          # UI components dùng chung (Button, Input, Card...)
│   │   ├── context/             # Quản lý state toàn cục (Auth, UI...)
│   │   ├── hooks/               # Custom React hooks
│   │   ├── pages/               # Trang chính (Dashboard, CVUpload, JobPost, Matching...)
│   │   ├── services/            # Tầng giao tiếp với API backend (axios instance)
│   │   ├── utils/               # Hàm định dạng ngày tháng, tiền tệ, logic helper
│   │   ├── App.tsx              # Component React gốc
│   │   ├── index.css            # Entry CSS import Tailwind CSS v4.0
│   │   └── main.tsx             # Điểm khởi động của Vite
│   ├── index.html               # File HTML chính
│   ├── package.json             # Scripts và dependencies cho client
│   ├── tsconfig.json            # Cấu hình TypeScript cho client
│   ├── vite.config.ts           # Cấu hình Vite (proxy /api về server)
│   └── .env.example             # Biến môi trường mẫu cho client
│
├── server/                      # Mã nguồn Backend (Express + Node + Mongoose)
│   ├── src/
│   │   ├── config/              # Khởi tạo db, nạp biến môi trường
│   │   ├── controllers/         # Nhận request, gửi response (CV, Jobs, Matching...)
│   │   ├── middlewares/         # Middleware bảo mật, xác thực (JWT), bắt lỗi
│   │   ├── models/              # Schema cơ sở dữ liệu MongoDB (User, CV, Job, Match)
│   │   ├── routes/              # Khai báo các endpoints API
│   │   ├── services/            # Logic nghiệp vụ & Tích hợp LLM APIs (OpenAI/Gemini)
│   │   ├── utils/               # Tiện ích bổ trợ (hệ thống hash, xử lý văn bản)
│   │   ├── app.ts               # Khai báo app Express & middlewares gốc
│   │   └── index.ts             # Điểm chạy server và kết nối DB
│   ├── package.json             # Scripts và dependencies cho server
│   ├── tsconfig.json            # Cấu hình TypeScript cho server
│   └── .env.example             # Biến môi trường mẫu cho server
│
├── pnpm-workspace.yaml          # Định nghĩa cấu trúc workspace monorepo
├── package.json                 # Lệnh điều phối toàn cục từ thư mục gốc
└── README.md                    # Hướng dẫn chi tiết dự án
```

---

## 🚀 Hướng Dẫn Cài Đặt và Chạy Dự Án

### Yêu Cầu Hệ Thống
- Đã cài đặt **Node.js** (Khuyên dùng v18+ hoặc v20+)
- Đã cài đặt **pnpm** (`npm install -g pnpm`)
- Cơ sở dữ liệu **MongoDB** (Local instance hoặc MongoDB Atlas)

---

### 1. Thiết Lập Biến Môi Trường (.env)

Sao chép file cấu hình môi trường mẫu sang file `.env` thực tế ở cả 2 thư mục:

**Backend Server:**
```bash
cp server/.env.example server/.env
```
Mở file `server/.env` và điền:
- `MONGODB_URI`: Đường dẫn kết nối MongoDB của bạn.
- `OPENAI_API_KEY` hoặc `GEMINI_API_KEY`: API Key của mô hình AI để xử lý CV (nếu có).

**Frontend Client:**
```bash
cp client/.env.example client/.env
```
*(Nếu chạy local, mặc định proxy trong Vite sẽ tự chuyển hướng `/api` sang server, nên không bắt buộc điền file này)*

---

### 2. Cài Đặt Dependencies

Chỉ cần chạy 1 lệnh duy nhất tại **thư mục gốc** của dự án:
```bash
pnpm install
```
Hệ thống pnpm workspaces sẽ tự phân tích và cài đặt toàn bộ thư viện cho cả Client, Server và quản lý symlinks nội bộ.

---

### 3. Khởi Chạy Dự Án Trong Quá Trình Phát Triển (Dev Mode)

Để khởi động đồng thời cả Express server (port `5000`) và Vite client (port `5173`) trong chế độ live reload, chạy lệnh tại thư mục gốc:

```bash
pnpm dev
```

Hoặc bạn có thể chạy đơn lẻ từng service:
- Chỉ chạy Backend Server: `pnpm dev:server`
- Chỉ chạy Frontend Client: `pnpm dev:client`

---

## 🧪 Các Lệnh Kiểm Tra Khác (Scripts)

### Kiểm tra cú pháp TypeScript (Type Checking)
Chạy lệnh để phát hiện lỗi kiểu dữ liệu ở cả 2 thư mục mà không xuất file:
```bash
pnpm compile
```

### Build dự án cho Production
Biên dịch dự án ra code tĩnh đã tối ưu (Frontend ra folder `client/dist`, Backend ra folder `server/dist` dạng JS thuần):
```bash
pnpm build
```

---

## 🧑‍💻 Hướng Dẫn Phát Triển Tiếp Theo

1. **Kết nối MongoDB**: Tạo và cập nhật các schema trong `server/src/models/`.
2. **Viết API Endpoints**: Thêm file router trong `server/src/routes/` và đăng ký tại `server/src/routes/api.routes.ts`.
3. **Phát triển Logic Matching**: Tích hợp các SDK AI (ví dụ: `openai`, `@google/generative-ai`) trong file `server/src/services/ai.service.ts`.
4. **Phát triển UI**: Cài đặt React Router hoặc tạo thêm các component trong `client/src/components/` và ghép nối API qua `client/src/services/`.

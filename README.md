# AI-Powered Recruitment Support & CV Matching System

Hệ thống hỗ trợ tuyển dụng tích hợp AI giúp phân tích CV, chấm điểm độ phù hợp (matching) tự động và tạo trải nghiệm tốt cho cả ứng viên lẫn nhà tuyển dụng.

## 🌟 Chức năng chính

### Dành cho Candidate (Ứng viên)
- Tạo và quản lý hồ sơ cá nhân.
- Tải lên CV (PDF/DOCX) để AI tự động phân tích và trích xuất dữ liệu.
- Tìm kiếm việc làm với bộ lọc thông minh.
- Xem điểm phù hợp (Match Score) của mình với các công việc.
- Ứng tuyển và theo dõi trạng thái đơn xin việc.
- **AI Insights:** Nhận gợi ý cải thiện CV từ AI dựa trên công việc mục tiêu.
- **AI Mock Interview:** Luyện tập với bộ câu hỏi phỏng vấn được AI sinh ra dựa trên CV và Job Description.

### Dành cho Recruiter (Nhà tuyển dụng)
- Quản lý hồ sơ công ty.
- Đăng tải và quản lý tin tuyển dụng.
- Xem danh sách ứng viên ứng tuyển.
- Phân tích chi tiết độ phù hợp của ứng viên với công việc thông qua thuật toán tính điểm backend kết hợp AI phân tích ngữ nghĩa (Semantic Match).
- Sắp xếp và lên lịch phỏng vấn (Interview Scheduling).

### Dành cho Admin
- Dashboard thống kê tổng quan toàn hệ thống (Users, Jobs, Applications, AI Logs).
- Quản lý người dùng và phân quyền.
- Quản lý danh mục kỹ năng (Skill Catalog).
- Kiểm duyệt tin tuyển dụng.

## 🏗 Kiến trúc dự án

Dự án áp dụng mô hình kiến trúc Client-Server với:
- **Frontend:** React, Vite, TypeScript, TailwindCSS, Zustand (State Management), React Hook Form & Zod (Validation).
- **Backend:** Node.js, Express, TypeScript, Mongoose (MongoDB).
- **AI Integration:** OpenAI API (Sử dụng Structured Output / JSON mode để trích xuất dữ liệu).
- **Design Pattern:** Controller -> Service -> Model layer ở Backend.

## 🚀 Hướng dẫn cài đặt và chạy (Development)

### 1. Cài đặt Backend
\`\`\`bash
cd server
npm install

# Tạo file .env dựa trên .env.example
# Cập nhật MONGODB_URI và OPENAI_API_KEY

npm run dev
\`\`\`

### 2. Cài đặt Frontend
\`\`\`bash
cd client
npm install

# Tạo file .env chứa VITE_API_URL=http://localhost:5000/api
npm run dev
\`\`\`

### 3. Seed dữ liệu mẫu (Tùy chọn)
\`\`\`bash
cd server
npm run seed
\`\`\`
*(Dữ liệu mẫu bao gồm User, Admin, Company, Jobs, và Skills)*

### 4. Chạy Unit Tests
\`\`\`bash
cd server
npm run test
\`\`\`

## 📝 API Documentation (Swagger)
Tham khảo file `server/swagger.yaml` để xem định nghĩa các API chính hoặc import vào Postman/Swagger UI để tương tác.

## ✨ Công nghệ sử dụng
- **React 18**
- **Vite**
- **TailwindCSS 3**
- **Zustand**
- **Express.js**
- **MongoDB & Mongoose**
- **OpenAI (gpt-4o-mini)**
- **Jest & Supertest**

---
Đồ án Tốt nghiệp 2026.

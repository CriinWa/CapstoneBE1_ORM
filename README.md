# Capstone Backend - Image Sharing App 🖼️

Backend API cho ứng dụng chia sẻ ảnh với **Express.js + Prisma ORM + PostgreSQL**.

## 📦 Thư viện đã cài đặt

### Dependencies
- **express** - Framework web Node.js
- **@prisma/client** - Prisma ORM client
- **bcrypt** - Hash mật khẩu
- **jsonwebtoken** - Tạo và xác thực JWT token
- **dotenv** - Đọc biến môi trường
- **cors** - Cross-Origin Resource Sharing
- **helmet** - Bảo mật HTTP headers
- **morgan** - HTTP request logger
- **multer** - Upload file
- **uuid** - Generate unique ID
- **express-async-errors** - Tự động catch lỗi async

### DevDependencies
- **nodemon** - Auto-restart server
- **prisma** - Prisma CLI

## 🚀 Cài đặt và chạy

### 1. Cài đặt dependencies
```powershell
npm install
```

### 2. Cấu hình môi trường
Chỉnh sửa file `.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/capstone_db?schema=public"
JWT_SECRET="your_secret_key"
PORT=4000
```

### 3. Generate Prisma Client
```powershell
npx prisma generate
```

### 4. Chạy server
```powershell
# Development mode
npm run dev

# Production mode
npm start
```

Server chạy tại: **http://localhost:4000**

## 📖 API Endpoints

### 🔐 Authentication (`/auth`)

#### Đăng ký
```
POST /auth/register
Body: {
  "email": "user@example.com",
  "password": "password111",
  "fullName": "Nguyễn Văn A",
  "age": 23
}
```

#### Đăng nhập
```
POST /auth/login
Body: {
  "email": "user@example.com",
  "password": "password111"
}
Response: { token, user }
```

### 🖼️ Images (`/images`)

#### Danh sách ảnh (có phân trang)
```
GET /images?page=1&limit=5
```

#### Tìm kiếm ảnh theo tên
```
GET /images/search/:name
```

#### Chi tiết ảnh + thông tin người tạo
```
GET /images/:id
```

#### Upload ảnh mới (Protected)
```
POST /images
Headers: Authorization: Bearer {token}
Body: multipart/form-data
  - image: file
  - title: string
  - description: string
```

#### Xóa ảnh (Protected - chỉ người tạo)
```
DELETE /images/:id
Headers: Authorization: Bearer {token}
```

### 💬 Comments (`/images/:id/comments`)

#### Danh sách bình luận
```
GET /images/:id/comments
```

#### Thêm bình luận (Protected)
```
POST /images/:id/comments
Headers: Authorization: Bearer {token}
Body: { "content": "Bình luận của bạn" }
```

### 💾 Save Images

#### Lưu ảnh (Protected)
```
POST /images/:id/save
Headers: Authorization: Bearer {token}
```

#### Kiểm tra đã lưu chưa (Protected)
```
GET /images/:id/saved
Headers: Authorization: Bearer {token}
Response: { "saved": true/false }
```

### 👤 Users (`/users`)

#### Thông tin user
```
GET /users/:id
```

#### Danh sách ảnh đã lưu
```
GET /users/:id/saved
```

#### Danh sách ảnh đã tạo
```
GET /users/:id/created
```

#### Cập nhật thông tin (Protected)
```
PUT /users/:id
Headers: Authorization: Bearer {token}
Body: {
  "fullName": "Tên mới",
  "age": 21,
  "avatar": "/uploads/avatar.jpg"
}
```

## 🔑 Authentication

Các endpoint có đánh dấu **(Protected)** yêu cầu JWT token trong header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📂 Cấu trúc dự án

```
Capstone_ORM/
├── prisma/
│   └── schema.prisma          # Prisma schema
├── src/
│   ├── common/
│   │   ├── prisma/
│   │   │   └── connect.prisma.js
│   │   ├── const/
│   │   │   └── app.const.js
│   │   ├── helper/
│   │   │   ├── function.helper.js
│   │   │   └── status-code.helper.js
│   │   └── app_err/
│   │       └── error.js
│   ├── Services/
│   │   ├── token.service.js
│   │   ├── auth.service.js
│   │   ├── image.service.js
│   │   └── user.service.js
│   ├── Controllers/
│   │   ├── auth.controller.js
│   │   ├── image.controller.js
│   │   └── user.controller.js
│   ├── Routers/
│   │   ├── root.router.js
│   │   ├── auth.router.js
│   │   ├── image.router.js
│   │   └── user.router.js
│   ├── Middlewares/
│   │   └── auth.middleware.js
│   └── Models/
├── uploads/                   # Thư mục lưu ảnh
├── .env
├── .gitignore
├── package.json
└── server.js

```

## 🎯 Database Schema (Prisma)

### Models:
- **User** (nguoi_dung): id, email, password, fullName, age, avatar
- **Image** (hinh_anh): id, title, path, description, authorId, createdAt
- **Comment** (binh_luan): id, userId, imageId, content, createdAt
- **Save** (luu_anh): userId, imageId, savedAt (composite key)

## 📝 Response Format

Tất cả response đều theo format:
```json
{
  "statusCode": 200,
  "message": "Success message",
  "content": { ... },
  "date": "2026-01-21T..."
}
```

## 🛠️ Export Postman Collection

1. Test các API trong Postman
2. Tạo collection với tất cả requests
3. Export collection (File > Export > v2.1)
4. Nộp file `.json` cùng source code

## 📌 Lưu ý

- **bcrypt**: Tự động hash password khi register
- **JWT**: Token có thời hạn 7 ngày
- **multer**: Upload ảnh tối đa 5MB, chỉ chấp nhận jpeg/jpg/png/gif/webp
- **Prisma**: Map tên bảng và cột sang tiếng Việt theo ERD
- **Error handling**: Tất cả lỗi được xử lý tập trung

---

**Tech Stack:** Express.js + Prisma ORM + PostgreSQL + JWT

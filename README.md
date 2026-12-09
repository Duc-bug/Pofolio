# Nguyễn Thiện Đức — Personal Portfolio

Mã nguồn trang web giới thiệu bản thân và tổng hợp các dự án kỹ thuật cá nhân về **Trí tuệ Nhân tạo (AI)**, **Thị giác Máy tính**, **Kỹ thuật Dữ liệu** và **Phát triển Web**.

> **Xem đầy đủ hồ sơ, dự án, học vấn, chứng chỉ và thông tin liên hệ tại trang web:**  
> **[https://pofolio-mu.vercel.app](https://pofolio-mu.vercel.app)**

---

## Điểm nổi bật

- **Song ngữ Việt / Anh (`VI / EN`)**: Chuyển đổi ngôn ngữ trực tiếp trên toàn bộ giao diện và tự lưu lựa chọn.
- **Trình bày dự án có cấu trúc**: Phân loại theo **AI & Dữ liệu** / **Web & Ứng dụng**, tách rõ *Bài toán → Kỹ thuật → Kết quả*, kèm ảnh giao diện thực tế (Lightbox) và liên kết mã nguồn / bản chạy thử.
- **Typography hỗ trợ đầy đủ tiếng Việt**: Kết hợp `Source Serif 4` và `Be Vietnam Pro` trên bảng màu sáng tối giản.
- **Chuyển động mượt (`Motion`)**: Thanh tiến độ đọc, hiệu ứng chuyển tab, lọc danh mục và tôn trọng tùy chọn `prefers-reduced-motion`.
- **Tự động cập nhật khi chỉnh sửa**: Đẩy commit mới lên nhánh `main` sẽ tự động kích hoạt build và cập nhật trên **Vercel**.

---

## Công nghệ sử dụng

- **Frontend:** React 19, TypeScript, Tailwind CSS v4
- **Animation & Icons:** Motion (`motion/react`), Lucide React
- **Build & Hosting:** Vite 6, Vercel (Auto-deploy từ GitHub `main`)

---

## Cấu trúc chính

```text
├── public/
│   └── portrait-pixel.png      # Ảnh đại diện hiển thị trên trang chủ
├── src/
│   ├── components/
│   │   └── TypoAvatar.tsx      # Khung hiển thị chân dung tương tác
│   ├── data/
│   │   └── portfolio.ts        # Toàn bộ nội dung hồ sơ & dự án (VI/EN)
│   ├── App.tsx                 # Bố cục chính, bộ lọc dự án & Lightbox
│   └── index.css               # Biến màu & cấu hình typography
├── index.html
└── vite.config.ts
```

---

## Chạy cục bộ & Build

```bash
npm install
npm run dev      # Chạy local tại http://localhost:3000
npm run lint     # Kiểm tra TypeScript (tsc --noEmit)
npm run build    # Đóng gói bản production vào thư mục dist/
```

# Luxury Online Wedding Invitation

Website thiệp mời đám cưới online phong cách **Luxury Wedding** (Đỏ rượu vang — Vàng champagne — Trắng kem), tối ưu chạy trực tiếp trên Visual Studio Code với **Live Server**.

## 1. Cấu trúc thư mục

```text
├── index.html          # Cấu trúc trang & bìa thiệp 3D
├── style.css           # Giao diện Luxury, hiệu ứng 3D & responsive
├── script.js           # Cấu hình thiệp, hiệu ứng cánh hoa, nhạc nền & RSVP
├── README.md           # Hướng dẫn sử dụng
└── assets/
    ├── images/         # Chứa ảnh cưới (hero-couple.jpg, groom.jpg, bride.jpg, gallery-1..4.jpg)
    └── music/          # Đặt file nhạc nền wedding-song.mp3 vào đây (tùy chọn)
```

## 2. Cách chạy website bằng VS Code Live Server

1. Mở thư mục `d:\Thiệp Cưới Onl` trong **Visual Studio Code**.
2. Cài extension **Live Server** (tác giả *Ritwick Dey*) nếu chưa có.
3. Nhấn chuột phải vào file `index.html` → chọn **Open with Live Server** (hoặc nhấn nút **Go Live** ở góc dưới bên phải VS Code).
4. Trình duyệt sẽ tự mở địa chỉ `http://127.0.0.1:5500/index.html`.

## 3. Hướng dẫn thay đổi thông tin & hình ảnh

- **Thay tên cô dâu, chú rể, ngày cưới, địa điểm:** Mở file `script.js` và chỉnh sửa trực tiếp đối tượng `WEDDING_CONFIG` ở đầu file.
- **Vị trí thay ảnh cưới:**
  - `assets/images/hero-couple.jpg` — Ảnh cưới chính ở Phần 1 (Lời mời) & ảnh 1 trong Album.
  - `assets/images/groom.jpg` — Ảnh chú rể ở Phần 2.
  - `assets/images/bride.jpg` — Ảnh cô dâu ở Phần 2.
  - `assets/images/gallery-1.jpg` đến `gallery-4.jpg` — Các ảnh trong Album ảnh cưới (Phần 5).
- **Nhạc nền đám cưới:** Chép file `.mp3` yêu thích của bạn vào `assets/music/wedding-song.mp3`. Nếu chưa có file MP3, website tự động phát giai điệu piano nhẹ nhàng bằng Web Audio API.

## 4. Kết nối lưu RSVP thực tế với Firebase Firestore

Form RSVP đã tích hợp sẵn **Firebase Firestore REST API** (không cần cài thêm thư viện):
1. Truy cập [Firebase Console](https://console.firebase.google.com/) và tạo một Project mới.
2. Vào **Build → Firestore Database → Create database** (chọn chế độ Test mode hoặc cấu hình Rules cho phép ghi `rsvps`).
3. Vào **Project Settings**, lấy `projectId` và `Web API Key` (`apiKey`).
4. Điền vào `WEDDING_CONFIG.firebase` trong `script.js`:
   ```js
   firebase: {
     projectId: 'your-project-id',
     apiKey: 'your-web-api-key',
     collection: 'rsvps',
   }
   ```
5. Nếu chưa cấu hình Firebase, dữ liệu RSVP vẫn được lưu thực tế vào `localStorage` của trình duyệt, hiển thị ngay trong **Sổ Lưu Bút Yêu Thương**, và có thể xuất ra file `.CSV` để mở bằng Excel.

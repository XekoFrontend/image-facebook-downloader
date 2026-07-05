# 📥 Hướng Dẫn Tải Toàn Bộ Ảnh Trong Album / Post Facebook

## ⚠️ Yêu cầu ban đầu

Trước khi chạy script, vào **Edge Settings**:

> **Settings → Downloads → Tắt**
> `Ask where to save each file before downloading`

Nếu không tắt, mỗi file tải về sẽ hỏi location → bấm mỏi tay 🥱.

---

# 🧰 Cách chạy nhanh bằng Console

### 1️⃣ Mở Facebook album hoặc post có nhiều ảnh

* Nhấn vào **1 tấm ảnh** để mở dạng **photo viewer (popup)**
* Không chạy script ngoài viewer

### 2️⃣ Mở DevTools

* Nhấn **F12 → Console**

### 3️⃣ Dán đoạn JavaScript auto download & auto next

* Paste đầy đủ đoạn code mình lưu lại
* Nhấn **Enter** để chạy
* Script sẽ:

  * tải ảnh hiện tại
  * tự bấm “Next”
  * đợi load
  * tải tiếp
  * dừng khi hết ảnh

> Lưu ý: không đóng viewer, không chuyển tab
> Có thể mất vài phút nếu album dài

---

# 💡 Cách lưu script tiện lợi bằng Snippet (khuyên dùng)

Không cần copy–paste lại mỗi lần.

## Bước setup (chỉ làm 1 lần)

1. Mở Facebook hoặc trang bất kỳ
2. Nhấn **F12 → Sources**
3. Ở khung bên trái, tìm mục **Snippets**
4. Chuột phải vào **Snippets → New**
5. Đặt tên: `fb_auto_download`
6. Paste đoạn code JavaScript vào khung bên phải
7. Nhấn **Ctrl+S** để lưu

Edge sẽ nhớ đoạn Snippet này mãi mãi.

---

## Mỗi lần muốn chạy script

1. Mở post / album → mở viewer của ảnh
2. Nhấn **F12 → Sources → Snippets**
3. Chọn file `fb_auto_download`
4. Nhấn **Ctrl+Enter** hoặc nhấn nút ► để chạy

> Không phải copy code từ ngoài nữa
> Chỉ mở Snippet rồi run là xong ✔️

---

# 🛑 Khi nào script tự dừng?

* Khi hết ảnh trong album
* Hoặc khi ảnh quay lại tấm đầu tiên
* Hoặc khi Facebook không load ảnh mới sau vài lần liên tiếp

---

# 👍 Mẹo sử dụng

* Nếu album rất dài → có thể tăng giới hạn MAX_IMAGES trong code
* Nên để cửa sổ FB mở fullscreen, đỡ lag
* Không tua ảnh thủ công khi script đang chạy

---
# 📁 Nén file
* Xong thì nén thành .zip, .rar thích thì đổi đuôi file nén thành .cbz, .cbr

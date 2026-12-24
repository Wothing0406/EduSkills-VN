# Hướng dẫn Tạo Nhắc Lịch Gemini Tasks & Nhập File `.ics`

## 1. Dùng trên Gemini (Tasks / Scheduled Actions)
1. Sao chép đoạn câu lệnh tạo lời nhắc mà skill xuất ra.
2. Mở ứng dụng **Gemini** (đã bật tiện ích *Google Tasks / Google Calendar* hoặc mục *Scheduled Actions* nếu tài khoản hỗ trợ).
3. Dán câu lệnh và kiểm tra lại giờ (`Asia/Ho_Chi_Minh`, `UTC+7`), tên môn và chu kỳ lặp trước khi bấm xác nhận.

> Lưu ý: Tùy phiên bản tài khoản Gemini (cá nhân / Workspace / miễn phí / trả phí), tên nút có thể khác nhau. Nếu tài khoản không hỗ trợ Scheduled Actions, hãy dùng file `.ics` bên dưới để nhập vào Google Calendar — miễn phí 100% trên mọi tài khoản!

## 2. Nhập file `.ics` vào Google Calendar
1. Lưu khối `BEGIN:VCALENDAR ... END:VCALENDAR` thành file **`lich-on-tap.ics`** (UTF-8).
2. Trên máy tính: mở `calendar.google.com` → biểu tượng bánh răng **Cài đặt** → **Nhập và xuất (Import & Export)**.
3. Chọn `lich-on-tap.ics` → chọn lịch muốn thêm → **Nhập (Import)**.

## 3. Khung lịch Pomodoro tiêu chuẩn cho buổi tối (không quá tải)
- **Phiên 1 (19:30–20:15):** Môn tư duy/tính toán (Toán/Lý/Hóa/Tin) — làm bài tập tự kiểm tra.
- **Nghỉ (20:15–20:30):** Rời màn hình, uống nước, duỗi lưng.
- **Phiên 2 (20:30–21:15):** Môn đọc hiểu/nhớ (Văn/Anh/Sử/Địa/KTPL) hoặc ôn lại **flashcard thẻ Chưa nhớ**.
- **Tổng kết 5 phút (21:15–21:20):** Ghi lại 1 chỗ còn nhầm để ngày +3 quay lại kiểm tra.

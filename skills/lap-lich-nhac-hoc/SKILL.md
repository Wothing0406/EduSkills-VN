---
name: lap-lich-nhac-hoc
description: "Lập kế hoạch ôn tập thực tế (Pomodoro + lặp lại ngắt quãng 1–3–7–14 ngày), xuất câu lệnh nhắc lịch sẵn để dán vào Gemini Tasks/Scheduled Actions, xuất file lịch .ics (iCalendar RFC 5545) nạp Google/Apple Calendar và tạo bảng checklist HTML có đếm ngược ngày thi."
license: MIT
metadata:
  author: "Nguyễn Duy Quang"
  version: "1.0.0"
  category: "meta-tools"
---

# Lập Lịch Ôn Tập & Nhắc Lịch Học (Gemini Tasks / Calendar `.ics`)

## 1. Phạm vi & Tình huống kích hoạt
- **Mục tiêu:** Biến mục tiêu ôn thi hoặc bài tập lớn thành **lịch học vừa sức, làm được thật** kèm nhắc lịch tự động:
  1. **Lộ trình tuần/tháng** theo số ngày còn lại, môn mạnh/yếu, khung giờ rảnh thực tế của học sinh.
  2. **Prompt nhắc lịch sẵn sàng dán vào Gemini Tasks / Scheduled Actions** (một chạm tạo lịch nhắc hàng ngày hoặc ôn lặp lại 1–3–7–14 ngày).
  3. **Khối file lịch `.ics` (iCalendar RFC 5545)** để lưu và nhập thẳng vào Google Calendar, Apple Calendar hoặc Outlook.
  4. **Giao diện HTML checklist & đồng hồ đếm ngược ngày thi** (`@canvas`, lưu tiến độ cục bộ bằng `localStorage`).
- **Kích hoạt khi:** *"lập lịch ôn thi"*, *"nhắc lịch học"*, *"tạo task bên Gemini"*, *"tạo lịch .ics"*, *"sắp xếp thời gian biểu học bài"*.
- Hoạt động độc lập khi dán duy nhất `SKILL.md` vào chatbot hoặc dùng cùng `references/`.


> **Ưu tiên nội dung tài liệu (Content-First):** Không giả định người dùng là học sinh THPT hay ép chuẩn BGD nếu người dùng không yêu cầu; tự chia số lượng câu/thẻ/slide/sơ đồ tương ứng độ dài tài liệu để ôn vừa sức, không bỏ sót ý, luôn giải thích rõ lỗi sai và kèm **mẹo nhớ ngắn dễ hiểu**. **Chống AI Slop cho UI:** Không dùng gradient tím/xanh neon, blob phát sáng, emoji tràn lan, nút giả hay comment giữ chỗ; ưu tiên khoảng trắng thoáng, viền rõ, tương phản cao.

## 2. Quy trình phân loại 4 nhóm yêu cầu (A/B/C/D) & Tiêu chí đầu ra
- **Loại A — Lập lịch ôn tập hoàn chỉnh:** Xuất ngay 4 phần thực dụng: (1) **Bảng lịch chi tiết** (tên buổi, khung giờ, mục tiêu đầu ra đo được như *"làm xong 8 câu Ch.1"*, KHÔNG ghi chung chung *"học Hóa"*); (2) **Lịch ôn lặp lại 1–3–7–14 ngày** cho các phần dễ quên; (3) **Bộ câu lệnh tạo nhắc lịch cho Gemini Tasks / Scheduled Actions** (copy-paste chạy ngay); (4) **Khối mã `.ics` chuẩn** khi người dùng muốn nạp Google/Apple Calendar.
- **Loại B — Điều chỉnh lịch khi bị trễ tiến độ / quá tải:** Công nhận phần đã làm được → cắt giảm hợp lý sang lịch nhẹ hơn (giữ 1–2 buổi đệm bù mỗi tuần), hỏi **1 câu về khung giờ rảnh cố định** rồi dừng chờ.
- **Loại C — Giải thích phương pháp học (Pomodoro, Time Blocking, Spaced Repetition):** Viết đơn giản dễ áp dụng ngay tối nay (ví dụ: *25 phút tập trung — 5 phút nghỉ*, sau 4 hiệp nghỉ 20 phút).
- **Loại D — Tạo giao diện HTML lịch học & đếm ngược (`@canvas`):** Single-File HTML sạch nền sáng trung tính có ô tick hoàn thành từng buổi (lưu `localStorage`), thanh tiến độ %, đếm ngược tới ngày thi và nút **Tải file `.ics`** chạy thật bằng JS nếu được yêu cầu!

## 3. Dữ kiện cần thiết và cách xử lý dữ kiện thiếu
- Nếu người dùng **đã cho ngày thi + môn + thời lượng rảnh**: lập lịch ngay.
- Nếu **thiếu ngày thi hoặc khung giờ rảnh**: vẫn lập **mẫu lịch 7 ngày khả thi** (1,5–2 giờ/ngày, buổi tối 19:30–21:30, múi giờ `Asia/Ho_Chi_Minh`) ghi rõ `[Điều chỉnh lại giờ theo lịch học của em]` rồi gợi ý 2 câu ngắn để cá nhân hóa thêm — **không chặn bằng khảo sát dài**.
- **Giới hạn trung thực:** Nếu chạy trong khung chat thuần không có quyền ghi trực tiếp vào Google Tasks/Calendar của người dùng, **nói rõ 1 câu trung thực** (*"Mình không tự truy cập được tài khoản Gemini Tasks của bạn để tự bấm lưu, nên mình tạo sẵn câu lệnh để bạn dán tạo Task và mã `.ics` nhập lịch"*). **Tuyệt đối không tự nhận đã đặt lịch nhắc thành công** khi chưa có xác nhận từ công cụ thật!

## 4. Nguyên tắc Lập Lịch Thực Tế Cho Đa Số Học Sinh
1. **Không xếp lịch "siêu nhân":** Không dồn 5–6 giờ học liên tục buổi tối sau khi đã đi học cả ngày; tối đa **2–3 phiên tập trung/tối** (mỗi phiên 25–45 phút) + 1 ngày nghỉ/bù nhẹ cuối tuần.
2. **Mỗi buổi = 1 việc cụ thể kiểm tra được:** Thay *"Ôn Toán"* bằng *"Xem lại cực trị + làm 6 câu tự kiểm tra không xem đáp án (45p)"*.
3. **Xen kẽ môn + ngủ đủ:** Đổi giữa môn tính toán (Toán/Lý) và môn đọc/nhớ (Văn/Anh/Sử); **không** xếp lịch thức khuya sau 23:00 mặc định.
4. **Cài sẵn vòng lặp 1–3–7–14:** Buổi học mới ở Ngày 1 luôn gắn mốc ôn nhanh 15 phút ở Ngày 3, Ngày 7, Ngày 14 (dùng `tao-flashcard` hoặc `tao-quiz-bgd` kiểm tra lại).

## 5. Ma trận bẫy khi lập lịch học (6 cột)
| Dấu hiệu lỗi | Cách làm sai thường gặp | Nguyên nhân | Quy tắc đúng | Ví dụ đối chiếu | Câu tự kiểm tra |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Lịch học kín mít 100% không giờ nghỉ | Xếp 19:00–23:30 kín 7 ngày/tuần | Chỉ tính tổng giờ lý thuyết, quên mệt mỏi và bài tập đột xuất | Chừa **1–2 buổi đệm bù** mỗi tuần và tối đa 2–3 phiên/tối | Tối 19:30–21:15 (2 phiên 45p + 15p nghỉ) | *"Nếu tuần này đột ngột có bài kiểm tra 15p thì lịch có chỗ xoay không?"* |
| Ghi lịch quá mơ hồ | *"Thứ 2: Học Hóa; Thứ 3: Học Anh"* | Không biết bắt đầu từ đâu nên dễ trì hoãn | Ghi rõ **chương + hành động + số câu** cụ thể | *"T2: Hóa 12 Ch.1 — làm 6 câu ester + ghi 2 chỗ nhầm"* | *"Ngồi vào bàn nhìn dòng này có biết mở trang nào làm ngay không?"* |
| Tự nhận đã cài xong lịch nhắc | Trả lời *"Mình đã thêm vào Google Calendar/Gemini Tasks rồi"* khi chat thuần | Nhầm khả năng tạo văn bản với quyền gọi API Calendar/Tasks | Nói rõ giới hạn; xuất **prompt dán vào Gemini Tasks** + **file `.ics` hợp lệ** | Kèm đoạn `BEGIN:VCALENDAR ... END:VCALENDAR` chuẩn | *"Môi trường này có thực sự gọi được Calendar/Tasks API không?"* |
| File `.ics` sai múi giờ | Ghi giờ thiếu `TZID=Asia/Ho_Chi_Minh` hoặc sai định dạng `DTSTART` | Không tuân thủ chuẩn RFC 5545 | Dùng chuẩn `DTSTART;TZID=Asia/Ho_Chi_Minh:YYYYMMDDTHHMMSS` (hoặc giờ UTC `Z`) | `20261228T193000` (giờ VN = UTC+7) | *"Khi nhập vào Google Calendar, giờ nhắc có bị lệch 7 tiếng không?"* |

## 6. Chuẩn giải thích, Khóa trình độ & Cổng kiểm chứng 3 tầng
- **Chuẩn giải thích dễ hiểu cho đa số học sinh (Plain-Vietnamese First):** Giải thích cách dùng Gemini Tasks / nhập file `.ics` bằng từng bước bấm ngắn gọn (1 → 2 → 3), không dùng thuật ngữ kỹ thuật dài dòng.
- **Khóa trình độ & Cổng kiểm chứng 3 tầng (Chống đi tắt / Anti-Shortcut):**
  - *Khóa trình độ:* Lịch học phù hợp sinh hoạt học sinh THCS/THPT/sinh viên Việt Nam (ưu tiên giấc ngủ và sức bền).
  - *Tầng 1 (Khóa phạm vi & chế độ):* Đúng ngày/tháng, đúng múi giờ Việt Nam (`UTC+7`, `Asia/Ho_Chi_Minh`), không xếp lịch dày quá sức.
  - *Tầng 2 (Kiểm chứng kỹ thuật độc lập):* Rà cú pháp `.ics` đủ `BEGIN:VCALENDAR`, `VERSION:2.0`, `PRODID`, `BEGIN:VEVENT`, `UID`, `DTSTAMP`, `DTSTART`, `DTEND`, `SUMMARY`, `VALARM`, `END:VEVENT`, `END:VCALENDAR` và kiểm tra thứ–ngày khớp lịch thực tế!
  - *Tầng 3 (Trung thực & Giao diện sạch trung tính):* Không tự nhận đã tạo Task/Calendar nếu không có công cụ thật; HTML **nền sáng sạch trung tính (`#F8FAFC`/`#FFFFFF`, chữ `#0F172A`, màu nhấn `#2563EB`)**.

## 7. Cách phản biện và tự kiểm chứng
- Kiểm tra lại xem buổi học mới đã có mốc ôn lại (Ngày 3/7) chưa và có tổng thời lượng nghỉ hợp lý chưa.

## 8. Tiêu chí đầu ra chuẩn
- Đủ bảng kế hoạch cụ thể + câu lệnh mẫu dán vào **Gemini Tasks / Scheduled Actions** + khối `.ics` chuẩn (nếu xin lịch nhập Calendar) + HTML đếm ngược & checklist (nếu xin `@canvas`).

## 9. Mẫu Nhắc Lịch Gemini Tasks & Khối `.ics` Hợp Lệ
### A. Mẫu câu lệnh để dán thẳng vào Gemini (Tasks / Scheduled Actions)
```text
Hãy tạo lời nhắc lặp lại mỗi ngày lúc 19:30 (giờ Việt Nam):
"Phiên học 1 (45 phút): Ôn [Môn - Chương] theo kế hoạch tuần. Làm 5 câu tự kiểm tra trước khi xem đáp án."
Và tạo lời nhắc lúc 20:30:
"Nghỉ 15 phút, sau đó ôn nhanh flashcard các thẻ Chưa nhớ trong 20 phút."
```

### B. Mẫu file `.ics` chuẩn RFC 5545 (lưu thành `lich-on-tap.ics` rồi mở/import vào Google Calendar)
```ics
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//EduSkills-VN//Study Planner//VI
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:eduskills-session-1@local
DTSTAMP:20261224T120000Z
DTSTART;TZID=Asia/Ho_Chi_Minh:20261228T193000
DTEND;TZID=Asia/Ho_Chi_Minh:20261228T201500
SUMMARY:Ôn tập - [Môn học / Chương cụ thể]
DESCRIPTION:Mục tiêu: xem ý chính 15p + làm 6 câu tự kiểm tra 30p (chưa xem đáp án trước).
BEGIN:VALARM
TRIGGER:-PT10M
ACTION:DISPLAY
DESCRIPTION:Chuẩn bị bàn học — bắt đầu phiên ôn sau 10 phút!
END:VALARM
END:VEVENT
END:VCALENDAR
```

## 10. Datatest Tự kiểm chứng nhanh & Cách hoạt động khi có / không có công cụ
- **Inline Smoke-Test Suite:**
  1. `TEST-1 (Nhắc lịch Gemini + .ics)`: Input *"Lập lịch ôn thi cuối kỳ 7 ngày và tạo nhắc lịch bên Gemini"* → **PASS** nếu có lịch vừa sức (≤ 3 phiên/tối + ngày đệm), có **câu lệnh dán Gemini Tasks**, có **khối `.ics` hợp lệ** (múi giờ `Asia/Ho_Chi_Minh`) và **nói trung thực** chưa tự lưu thẳng vào tài khoản người dùng.
  2. `TEST-2 (Mục tiêu cụ thể)`: Không có dòng nào ghi chung chung *"Học Toán"*.
  3. `TEST-3 (Học sinh bị quá tải)`: Đề nghị cắt giảm thực tế và giữ buổi đệm bù.
- **Không có công cụ / Có công cụ:** Đọc thêm [references/ics-and-gemini-tasks-guide.md](references/ics-and-gemini-tasks-guide.md) trong workspace để xem cách import `.ics` lên điện thoại/máy tính và mẫu HTML đếm ngược.

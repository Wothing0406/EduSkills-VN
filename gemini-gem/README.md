# Tạo 1 Gemini Gem Duy Nhất Tích Hợp Đủ 30 Skills (3 Phút)

Thay vì tải rời từng skill hoặc gọi thủ công từng file, bạn chỉ cần tạo **1 Gemini Gem All-in-One** chứa toàn bộ 30 skills trong 4 tệp Knowledge (nằm gọn dưới giới hạn 10 tệp của Gemini Gems).

## Các bước thực hiện
1. Mở [Gemini](https://gemini.google.com/) → menu bên trái chọn **Khám phá Gem (Explore Gems)** → **Gem mới (New Gem)**.
2. **Tên Gem:** `EduSkills-VN (All-in-One 30 Skills)`
3. **Hướng dẫn (Instructions):** Mở file [`GEM_INSTRUCTIONS.md`](GEM_INSTRUCTIONS.md), sao chép toàn bộ nội dung dán vào ô *Instructions*.
4. **Kiến thức (Knowledge):** Tải lên đúng **4 tệp** dưới đây:
   - [`01_THPT_KHTN.md`](01_THPT_KHTN.md) *(4 skills Toán, Lí, Hóa, Sinh)*
   - [`02_THPT_KHXH_NgonNgu_CongNghe.md`](02_THPT_KHXH_NgonNgu_CongNghe.md) *(7 skills Văn, Sử, Địa, KTPL, Anh, Tin, Công nghệ)*
   - [`03_MetaTools_And_StudyApps.md`](03_MetaTools_And_StudyApps.md) *(9 skills Giải chi tiết, `tao-quiz` thường 3 dạng, `tao-quiz-bgd` đề THPT QĐ 764, Flashcard, Mindmap, Sơ đồ ảnh, Slide, Lịch học/Nhắc Gemini Tasks, NCKHKT)*
   - [`04_University_Research_Counseling.md`](04_University_Research_Counseling.md) *(10 skills Đại học, Nghiên cứu & Tư vấn học sinh)*
5. Bấm **Lưu (Save)** là dùng ngay!

## Ví dụ câu hỏi để test Gem vừa tạo
- *"Dựa trên file PDF tôi đính kèm, chia thành các chặng ôn tập và tạo giao diện làm bài quiz HTML có đếm giờ, lọc câu sai, giải thích lỗi và mẹo nhớ."*
- *"Tạo 15 flashcard HTML lật thẻ + CSV Anki từ ghi chú này."*
- *"Vẽ sơ đồ SVG chu trình này + viết prompt tạo ảnh minh họa sạch."*
- *"Lập lịch ôn 7 ngày từ 19:30–21:15, xuất câu nhắc Gemini Tasks và mã .ics nạp Google Calendar."*
- *"Em giải x² = 9 ra x = 3, chỉ gợi ý giúp em đừng giải hết."*

> Lưu ý: Tùy tài khoản Gemini (miễn phí / Advanced / Workspace), giao diện nút upload Knowledge và tính năng Tasks/Scheduled Actions có thể khác nhau. Bạn có thể tự tái tạo gói Gem mới nhất bất kỳ lúc nào bằng lệnh `python scripts/build_gemini_gem.py`.

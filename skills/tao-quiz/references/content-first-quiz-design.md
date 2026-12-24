# Hướng dẫn Thiết kế Quiz Thông thường (Content-First)

## 1. Quy tắc chia số lượng theo độ dài tài liệu
| Độ dài tài liệu | Số lượng gợi ý | Tỉ lệ 3 dạng câu (`mcq` / `tf4` / `short`) |
| :--- | :---: | :--- |
| Ngắn (1–2 trang / 1 chủ đề nhỏ) | 6–8 câu | `3–4` Trắc nghiệm + `1–2` Đúng/Sai 4 ý + `2` Trả lời ngắn |
| Trung bình (3–6 trang / 1 chương) | 10–15 câu | `5–7` Trắc nghiệm + `2–3` Đúng/Sai 4 ý + `3–5` Trả lời ngắn |
| Dài (> 6 trang / nhiều chương) | Chia từng chặng `8–10 câu` | Mỗi chặng đều giữ đủ cả 3 dạng câu |

## 2. Quy chuẩn giải thích lỗi sai dễ hiểu
- **Dạng Trắc nghiệm (`mcq`):** Nói rõ 1 câu *tại sao đáp án đúng*, và chỉ đúng bẫy ngắn của từng phương án sai.
- **Dạng Đúng/Sai (`tf4`):** Chấm từng ý `a, b, c, d` độc lập; chỉ rõ từ khóa khiến ý sai bị lệch nghĩa.
- **Dạng Trả lời ngắn (`short`):** Chấp nhận biến thể định dạng hợp lệ (dấu `.` và `,` thập phân, viết hoa/thường).
- **Luôn kèm 1 dòng `Mẹo nhớ:`** ngắn, dễ thuộc.

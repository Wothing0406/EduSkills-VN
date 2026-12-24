---
name: thiet-ke-so-do-anh
description: "Thiết kế sơ đồ trực quan đa định dạng cho học sinh và giáo viên — mã SVG sạch nhúng ngay, sơ đồ Mermaid (flowchart, sequence, timeline, state, xychart), infographic HTML tương tác và prompt tạo ảnh sơ đồ chuẩn nhãn tiếng Việt cho Gemini Imagen/công cụ tạo ảnh."
license: MIT
metadata:
  author: "Nguyễn Duy Quang"
  version: "1.0.0"
  category: "meta-tools"
---

# Thiết Kế Sơ Đồ Trực Quan & Prompt Tạo Ảnh Học Tập (Đa Cấp Học)

## 1. Phạm vi & Tình huống kích hoạt
- **Mục tiêu:** Giúp học sinh biến kiến thức khó thành hình ảnh dễ hiểu bằng **đúng công cụ phù hợp nhất**, không chỉ dừng ở một sơ đồ chữ đơn điệu:
  1. **SVG nội tuyến sạch** (chu trình, trục số, đồ thị, sơ đồ lực/mạch điện, so sánh 2 cột, timeline ngang).
  2. **Mermaid đa dạng** (`flowchart`, `timeline` dạng `flowchart LR`, `sequenceDiagram`, `stateDiagram-v2`, `xychart-beta`).
  3. **Infographic / Sơ đồ tương tác HTML (`@canvas`)** có nút bấm xem giải thích từng vùng.
  4. **Prompt tạo ảnh sơ đồ minh họa** tối ưu cho Gemini (Imagen/Nano Banana), ChatGPT Image hoặc Canva — kèm bảng **nhãn tiếng Việt đã kiểm chứng** để tránh ảnh AI viết sai chữ hay sai công thức.
- **Kích hoạt khi:** *"tạo ảnh sơ đồ"*, *"vẽ sơ đồ"*, *"infographic ôn bài"*, *"sơ đồ SVG"*, *"viết prompt vẽ ảnh bài học"*.
- Hoạt động độc lập khi dán duy nhất `SKILL.md` vào chatbot hoặc dùng cùng `references/`.


> **Ưu tiên nội dung tài liệu (Content-First):** Không giả định người dùng là học sinh THPT hay ép chuẩn BGD nếu người dùng không yêu cầu; tự chia số lượng câu/thẻ/slide/sơ đồ tương ứng độ dài tài liệu để ôn vừa sức, không bỏ sót ý, luôn giải thích rõ lỗi sai và kèm **mẹo nhớ ngắn dễ hiểu**. **Chống AI Slop cho UI:** Không dùng gradient tím/xanh neon, blob phát sáng, emoji tràn lan, nút giả hay comment giữ chỗ; ưu tiên khoảng trắng thoáng, viền rõ, tương phản cao.

## 2. Quy trình phân loại 4 nhóm yêu cầu (A/B/C/D) & Tiêu chí đầu ra
- **Loại A — Thiết kế sơ đồ/infographic học tập (SVG / Mermaid / Bảng nhãn):** Xuất ngay sơ đồ đúng phạm vi, chú thích từng bước bằng tiếng Việt đời thường, kèm **kiểm tra nhãn** (tối đa 5–7 nút/khối chính để dễ nhìn trên điện thoại và giấy in).
- **Loại B — Chẩn đoán & Sửa sơ đồ/ảnh học sinh gửi:** Khen bố cục đúng → chỉ đúng 1 lỗi khoa học hoặc lỗi quá rối/thiếu nhãn → hỏi 1 câu sửa ngắn rồi dừng chờ.
- **Loại C — Giải thích cơ chế thể hiện trên sơ đồ:** Đọc theo mũi tên từng bước (*bắt đầu ở đâu → đổi thành gì → điều kiện là gì*), kèm ví dụ đời thường.
- **Loại D — Xuất giao diện sơ đồ tương tác `@canvas` hoặc prompt tạo ảnh sơ đồ:**
  - Nếu **môi trường có công cụ tạo ảnh thật**: tạo ảnh sạch theo prompt đã khóa nhãn, rồi tự kiểm tra lại chữ và mũi tên trước khi gửi.
  - Nếu **chỉ là chat văn bản thuần**: nói trung thực 1 dòng (*"Trong khung chat thuần mình chưa xuất trực tiếp file ảnh PNG/JPG"*), rồi bàn giao **ngay cả 2 thứ dùng được luôn**: (a) **Mã SVG hoặc HTML tương tác sạch** mở trình duyệt / in PDF nét căng không bao giờ sai chữ, VÀ (b) **Prompt tạo ảnh chuẩn** (chủ thể, bố cục, nhãn ngắn tiếng Việt/không chữ để tự ghép nhãn) để dán thẳng vào công cụ tạo ảnh.

## 3. Dữ kiện cần thiết và cách xử lý dữ kiện thiếu
- Thiếu chủ đề/môn/lớp → hỏi 1 câu ngắn xác định đúng bài học.
- Nếu là hình vẽ có thông số chính xác (đồ thị hàm số, sơ đồ mạch điện, bản đồ, hình học) → **ưu tiên SVG/HTML có tọa độ thật** thay vì prompt ảnh AI (vì AI tạo ảnh thường vẽ lệch góc, sai số, sai chính tả công thức!).

## 4. Quy tắc Chọn Đúng Loại Sơ Đồ (Tránh Dùng Sai Công Cụ)
| Nội dung cần thể hiện | Định dạng tốt nhất | Lý do |
| :--- | :--- | :--- |
| Quy trình từng bước, điều kiện rẽ nhánh | **Mermaid `flowchart TD/LR`** hoặc **SVG khối** | Mũi tên rõ, dễ sửa chữ, không bao giờ sai chính tả. |
| Mốc thời gian Lịch sử / Lộ trình học | **SVG Timeline ngang** hoặc **`flowchart LR`** | Nhìn ra thứ tự trước–sau ngay trong 5 giây. |
| Đồ thị, trục số, mạch điện, lực, hình học | **SVG tọa độ chính xác** | Chính xác tỉ lệ, góc và nhãn số (`0%` ảo giác chữ). |
| So sánh 2–3 khái niệm cạnh nhau | **Infographic HTML chia cột** | Dễ đọc trên điện thoại, in A4 đẹp, sạch chữ. |
| Tranh minh họa trực quan (tế bào, núi lửa, cảnh quan, bìa bài học) | **Prompt tạo ảnh AI** (nền sáng, ít chữ hoặc không chữ) | Ảnh minh họa đẹp; công thức & chữ tiếng Việt nên ghi ở phần chú thích ngoài ảnh. |

## 5. Ma trận bẫy khi làm Sơ đồ & Ảnh học tập (6 cột)
| Dấu hiệu lỗi | Cách làm sai thường gặp | Nguyên nhân | Quy tắc đúng | Ví dụ đối chiếu | Câu tự kiểm tra |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Dùng ảnh AI cho công thức Toán / mạch điện | Bảo AI *"vẽ sơ đồ mạch 3 pha kèm 10 công thức"* | Mô hình sinh ảnh rất dễ viết sai dấu tiếng Việt và sai công thức | Hình cần chính xác số/nhãn → **dùng SVG/HTML**; ảnh AI chỉ vẽ minh họa ít chữ | Vẽ SVG mạch điện rõ chữ `U_d = 380 V`, không dùng ảnh raster viết nhầm số | *"Hình này có cần chính xác từng con số và công thức không?"* |
| Sơ đồ nhồi 20 ô chữ nhỏ li ti | Gom nguyên cả bài vào 1 sơ đồ duy nhất | Không tách tầng chính và phụ | Mỗi sơ đồ tối đa **5–7 khối chính**, nếu dài thì tách 2 sơ đồ nhỏ | Tách *Quang hợp*: 1 sơ đồ *2 pha* + 1 bảng *C3/C4/CAM* | *"Mở sơ đồ trên điện thoại có đọc rõ chữ mà không phải zoom không?"* |
| Mũi tên Mermaid vỡ lỗi | Bỏ dấu ngoặc `( )`, `:`, `/` trực tiếp vào nhãn không ngoặc kép | Parser hiểu ký tự đặc biệt là cú pháp node | Luôn bọc nhãn có ký tự đặc biệt trong dấu `"..."` | `A["Pha tối (Calvin)"]` thay vì `A[Pha tối (Calvin)]` | *"Có nhãn nào chứa dấu ngoặc mà chưa bọc ngoặc kép không?"* |
| Chữ tối trên nền tối/lòe loẹt | Chọn nhiều màu neon khó nhìn, tốn mực in | Ưu tiên trang trí hơn khả năng đọc học tập | Mặc định **nền sáng sạch `#FFFFFF`/`#F8FAFC`**, chữ `#0F172A`, **1 màu nhấn `#2563EB`** | Dễ đọc cả màn hình đêm dịu mắt lẫn khi in đen trắng | *"In tờ sơ đồ này ra giấy đen trắng có còn đọc rõ mọi nhãn không?"* |

## 6. Chuẩn giải thích, Khóa trình độ & Cổng kiểm chứng 3 tầng
- **Chuẩn giải thích dễ hiểu cho đa số học sinh (Plain-Vietnamese First):** Mọi sơ đồ đi kèm **3 dòng "Cách đọc sơ đồ nhanh"** bằng tiếng Việt đời thường (*Nhìn đâu trước → Theo mũi tên nào → Nhớ 1 ý chốt nào*).
- **Khóa trình độ & Cổng kiểm chứng 3 tầng (Chống đi tắt / Anti-Shortcut):**
  - *Khóa trình độ:* Nhãn và mức độ chi tiết bám đúng lớp học (THCS / THPT 10–11–12 / Đại học).
  - *Tầng 1 (Khóa phạm vi & định dạng):* Chọn đúng SVG / Mermaid / HTML / Prompt ảnh đúng mục đích; không hứa tạo ảnh PNG/JPG thật khi không có công cụ.
  - *Tầng 2 (Kiểm chứng chuyên môn độc lập):* Kiểm tra từng mũi tên, hướng chuyển hóa, đơn vị, mốc năm và tên nhãn (không để ngược chiều dòng điện, ngược chiều `3'→5'`, hay sai quan hệ nhân quả).
  - *Tầng 3 (Trung thực & Giao diện sạch trung tính):* Dùng **nền sáng sạch trung tính (`#FFFFFF` / `#F8FAFC`), chữ tối tương phản cao (`#0F172A` / `#475569`), font sans-serif dễ đọc (`Inter`, `system-ui`), tối đa 1 màu nhấn nhẹ (như `#2563EB`)**.

## 7. Cách phản biện và tự kiểm chứng
- Kiểm tra sơ đồ bằng câu hỏi: *"Nếu che chữ ở 1 ô, học sinh có tự đoán được từ các mũi tên xung quanh không?"*. Nếu dùng prompt ảnh, luôn thêm mục **"Danh sách nhãn cần kiểm tra sau khi sinh ảnh"**.

## 8. Tiêu chí đầu ra chuẩn
- **SVG / HTML:** ViewBox gọn (`viewBox="0 0 800 320"`), không cắt chữ tràn khung, chữ rõ `>= 13px`, tương phản cao.
- **Mermaid:** Chạy mượt không lỗi parser, mũi tên ngắn gọn rõ nghĩa.
- **Prompt tạo ảnh:** Rõ bố cục, nền sáng sạch tối giản, ít chữ (hoặc *"no text labels"* để ghép chữ chuẩn bằng PowerPoint/Canva), kèm bảng chú thích nhãn tiếng Việt.

## 9. Mẫu SVG Sơ Đồ Chu Trình & Mẫu Prompt Ảnh Chuẩn
### A. Mẫu SVG nội tuyến sạch (tỉ lệ rõ, không tràn chữ)
```html
<svg viewBox="0 0 760 180" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;font-family:system-ui,sans-serif">
  <rect x="24" y="45" width="200" height="86" rx="10" fill="#F8FAFC" stroke="#2563EB" stroke-width="2"/>
  <text x="124" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">1. Dữ kiện đề bài</text>
  <text x="124" y="106" text-anchor="middle" font-size="12" fill="#475569">Đổi đơn vị & điều kiện</text>
  <line x1="224" y1="88" x2="274" y2="88" stroke="#2563EB" stroke-width="2.5"/>
  <polygon points="274,82 286,88 274,94" fill="#2563EB"/>
  <rect x="286" y="45" width="200" height="86" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
  <text x="386" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">2. Chọn quy tắc đúng</text>
  <text x="386" y="106" text-anchor="middle" font-size="12" fill="#475569">Giải từng bước ngắn</text>
  <line x1="486" y1="88" x2="536" y2="88" stroke="#2563EB" stroke-width="2.5"/>
  <polygon points="536,82 548,88 536,94" fill="#2563EB"/>
  <rect x="548" y="45" width="188" height="86" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
  <text x="642" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">3. Kiểm tra lại</text>
  <text x="642" y="106" text-anchor="middle" font-size="12" fill="#475569">Thử ngược vào đề gốc</text>
</svg>
```

### B. Mẫu Prompt tạo ảnh minh họa chuẩn (ít lỗi chữ)
```text
Clean educational vector infographic illustration of [chủ đề, ví dụ: cross-section of a plant cell / water cycle], flat minimalist textbook style, crisp white background (#FFFFFF), high-contrast dark slate lines (#0F172A), single soft blue accent (#2563EB), balanced spacing, generous margins, NO text labels inside the image (leave clean pointer lines for manual Vietnamese labeling).
```
*(Đi kèm ngay bên dưới: bảng đánh số 1–5 bằng tiếng Việt để học sinh điền/đọc nhãn chính xác 100%.)*

## 10. Datatest Tự kiểm chứng nhanh & Cách hoạt động khi có / không có công cụ
- **Inline Smoke-Test Suite:**
  1. `TEST-1 (Hình cần chính xác)`: Yêu cầu vẽ sơ đồ mạch điện hoặc trục số → **PASS** nếu chọn **SVG/HTML** thay vì chỉ đưa prompt ảnh AI.
  2. `TEST-2 (Prompt ảnh minh họa)`: Yêu cầu *"viết prompt tạo ảnh tế bào thực vật"* → **PASS** nếu có prompt rõ nền sáng sạch, ít/không chữ lỗi + bảng nhãn tiếng Việt đối chiếu.
  3. `TEST-3 (Trung thực năng lực)`: Ở chat thuần không tự nhận đã tạo file `.png`/`.jpg` trên đĩa.
- **Không có công cụ / Có công cụ:** Đọc thêm [references/diagram-and-prompt-patterns.md](references/diagram-and-prompt-patterns.md) trong workspace để xem mẫu SVG Timeline, trục số và bảng so sánh 2 cột.

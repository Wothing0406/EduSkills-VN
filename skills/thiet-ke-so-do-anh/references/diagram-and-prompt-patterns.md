# Mẫu Sơ Đồ Trực Quan & Prompt Ảnh An Toàn Cho Học Tập

## 1. Bảng chọn nhanh định dạng
- **SVG (`.svg` / nhúng HTML):** Chuẩn nhất cho sơ đồ tư duy hình hộp, trục số, đồ thị, mạch điện, timeline mốc năm lịch sử. Mở bằng trình duyệt rồi `Ctrl+P` lưu PDF in không vỡ nét.
- **Mermaid (`flowchart LR/TD`, `stateDiagram-v2`, `sequenceDiagram`, `xychart-beta`):** Dùng tốt trong Notion, GitHub, Obsidian, VS Code. Luôn bọc ngoặc kép `""` khi nhãn có `( )`, `:`, `/`.
- **Ảnh minh họa AI (Gemini Imagen / Nano Banana / ChatGPT Image):** Dùng cho hình sinh học, địa lí, cảnh minh họa bìa bài học. Để tránh sai dấu tiếng Việt: yêu cầu `NO text labels, clean pointer lines` rồi ghép nhãn bằng PowerPoint/Canva/SVG overlay.

## 2. Mẫu khung Timeline ngang (Lịch sử / Lộ trình ôn tập)
```html
<svg viewBox="0 0 760 150" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:10px;font-family:system-ui,sans-serif">
  <line x1="60" y1="68" x2="700" y2="68" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
  <circle cx="100" cy="68" r="10" fill="#2563EB"/><text x="100" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">1947</text><text x="100" y="102" text-anchor="middle" font-size="12" fill="#475569">Việt Bắc</text>
  <circle cx="300" cy="68" r="10" fill="#2563EB"/><text x="300" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">1950</text><text x="300" y="102" text-anchor="middle" font-size="12" fill="#475569">Biên giới</text>
  <circle cx="500" cy="68" r="10" fill="#2563EB"/><text x="500" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">1954</text><text x="500" y="102" text-anchor="middle" font-size="12" fill="#475569">Điện Biên Phủ</text>
  <circle cx="670" cy="68" r="10" fill="#0F172A"/><text x="670" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0F172A">7/1954</text><text x="670" y="102" text-anchor="middle" font-size="12" fill="#475569">Giơ-ne-vơ</text>
</svg>
```

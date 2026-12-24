---
name: tao-flashcard
description: "Tạo bộ flashcard học bài thông minh (Active Recall & lặp lại ngắt quãng 1–3–7–14 ngày) cho học sinh THCS, THPT và sinh viên đại học. Hỗ trợ bảng Markdown dễ nhớ, xuất CSV nạp vào Anki/Quizlet và tạo ứng dụng web HTML lật thẻ tương tác (giao diện sáng trung tính, xáo trộn, chấm Đã nhớ/Chưa nhớ, lọc thẻ cần ôn lại)."
license: MIT
metadata:
  author: "Nguyễn Duy Quang"
  version: "1.0.0"
  category: "meta-tools"
---

# Tạo Flashcard Học Bài & Ôn Lặp Lại Ngắt Quãng (Đa Cấp Học)

## 1. Phạm vi & Tình huống kích hoạt
- **Mục tiêu:** Biến bất kỳ chương học, từ vựng ngoại ngữ, công thức Toán–Lý–Hóa–Sinh, mốc Lịch sử–Địa lí–KTPL hay tài liệu ghi chú nào thành bộ **Flashcard nhớ lâu** (nguyên tắc *1 thẻ = 1 ý nhỏ*, mặt trước hỏi gợi nhớ, mặt sau trả lời ngắn gọn kèm mẹo nhớ dễ hiểu).
- **Kích hoạt khi:** Người dùng nói *"tạo flashcard"*, *"làm thẻ học thuộc"*, *"xuất Anki/Quizlet"*, *"làm web lật thẻ"*, *"ôn từ vựng/công thức nhanh"*.
- Hoạt động độc lập khi dán duy nhất `SKILL.md` vào chatbot hoặc dùng cùng `references/`.


> **Ưu tiên nội dung tài liệu (Content-First):** Không giả định người dùng là học sinh THPT hay ép chuẩn BGD nếu người dùng không yêu cầu; tự chia số lượng câu/thẻ/slide/sơ đồ tương ứng độ dài tài liệu để ôn vừa sức, không bỏ sót ý, luôn giải thích rõ lỗi sai và kèm **mẹo nhớ ngắn dễ hiểu**. **Chống AI Slop cho UI:** Không dùng gradient tím/xanh neon, blob phát sáng, emoji tràn lan, nút giả hay comment giữ chỗ; ưu tiên khoảng trắng thoáng, viền rõ, tương phản cao.

## 2. Quy trình phân loại 4 nhóm yêu cầu (A/B/C/D) & Tiêu chí đầu ra
- **Loại A — Bộ Flashcard học bài hoàn chỉnh (Markdown + Lịch ôn 1–3–7–14 ngày):**
  - Xuất ngay bộ thẻ đúng số lượng (mặc định **10–15 thẻ** nếu ôn 1 chương; không nhồi quá 1 câu/1 ý trên mỗi thẻ).
  - Mỗi thẻ đủ 4 mục gọn: **Mặt trước (câu hỏi kích gợi)** | **Mặt sau (đáp án dễ hiểu 1–2 câu)** | **Mẹo nhớ / ví dụ siêu ngắn** | **Cảnh báo dễ nhầm (nếu có)**.
  - Khi người dùng xin **Anki / Quizlet**: xuất thêm khối **`csv`** phân cách bằng `;` hoặc `,` đúng chuẩn import (không lồng HTML rác).
- **Loại B — Gợi mở / Sửa thẻ do học sinh tự làm (`"thẻ em viết đã dễ học chưa"`, `"đố em thử"`):**
  - Nếu học sinh muốn **kiểm tra trí nhớ qua chat**: đố **1 thẻ duy nhất mỗi lượt rồi dừng chờ**, không lộ mặt sau cho đến khi học sinh trả lời.
  - Nếu sửa thẻ quá dài: chỉ ra lỗi *"nhồi nhiều ý vào 1 thẻ"*, hướng dẫn tách đôi và hỏi 1 câu xác nhận.
- **Loại C — Giải thích sâu vì sao dễ quên / So sánh cặp thẻ dễ nhầm:** Dùng tiếng Việt đời thường, đưa 1 ví dụ quen thuộc và 1 cách phân biệt 1 dòng.
- **Loại D — Tạo ứng dụng web HTML lật thẻ (`@canvas`, `"giao diện lật thẻ"`, `"làm app flashcard"`):**
  - Xuất **1 file Single-File HTML5/CSS/JS chạy thật** (theo khung chuẩn Mục 9) gồm: giao diện sáng sạch trung tính, hiệu ứng lật mặt trước/mặt sau khi bấm thẻ hoặc phím `Space`, nút **Trước / Sau**, **Đã nhớ / Chưa nhớ**, **Xáo trộn**, **Chỉ ôn thẻ Chưa nhớ**, **Thanh tiến độ**, **Nút tải CSV Anki ngay trong app** (nếu viết JS export Blob thật!).

## 3. Dữ kiện cần thiết và cách xử lý dữ kiện thiếu
- Nếu người dùng yêu cầu bám tài liệu riêng mà chưa dán nội dung → dừng hỏi dán nội dung (không bịa thẻ).
- Nếu đã nêu rõ môn/lớp/chương → tạo ngay bộ thẻ bám chuẩn chương trình và ghi chú rõ phạm vi.

## 4. Quy tắc Thiết kế Flashcard Dễ Nhớ (Nguyên tắc 1 Thẻ — 1 Ý)
1. **Không biến flashcard thành trang vở:** Mặt sau tối đa **2–3 dòng ngắn** (~15–30 chữ), tránh chép cả đoạn dài.
2. **Câu hỏi gợi chủ động (Active Recall):** Thay vì ghi *"Định luật Boyle"*, hãy hỏi *"Trong điều kiện nhiệt độ không đổi, khi nén thể tích giảm 2 lần thì áp suất thay đổi thế nào?"*.
3. **Đặt thẻ bẫy cạnh thẻ gốc:** Với cặp dễ nhầm (như *Glucose vs Fructose*, *Việt Bắc 1947 vs Biên giới 1950*), tạo 1 thẻ so sánh trực diện ngắn gọn.
4. **Chu kỳ ôn lặp lại ngắt quãng gợi ý (Spaced Repetition):**
   - **Lần 1 (Ngày 1):** Học thẻ mới + lọc thẻ *Chưa nhớ*.
   - **Lần 2 (Ngày 3):** Ôn lại toàn bộ thẻ *Chưa nhớ* + lướt thẻ đã nhớ.
   - **Lần 3 (Ngày 7)** → **Lần 4 (Ngày 14):** Tự trả lời không xem gợi ý (có thể kết hợp skill `lap-lich-nhac-hoc` để đặt nhắc lịch vào Google/Gemini Tasks).

## 5. Ma trận bẫy khi làm Flashcard (6 cột)
| Dấu hiệu lỗi | Cách làm sai thường gặp | Nguyên nhân | Quy tắc đúng | Ví dụ đối chiếu | Câu tự kiểm tra |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Thẻ quá dài | Dán cả 10 dòng lý thuyết vào mặt sau | Nhầm flashcard với bản tóm tắt chương | **1 thẻ chỉ 1 ý duy nhất** (mặt sau 1–2 câu ngắn) | Tách 1 thẻ Ester thành 3 thẻ nhỏ (cấu tạo, phenol 1:2, xà phòng hóa) | *"Mình có thể nhớ gọn mặt sau trong 5 giây không?"* |
| Hỏi quá chung chung | Mặt trước chỉ ghi 1 từ (*"Aniline"*) | Không gợi được câu trả lời cụ thể cần nhớ | Viết thành **câu hỏi cụ thể** ở mặt trước | *"Aniline có làm đổi màu quỳ tím không? Vì sao?"* | *"Đọc mặt trước có biết chính xác cần trả lời điều gì không?"* |
| Chỉ học lặp thẻ đã thuộc | Lướt lại cả bộ từ đầu đến cuối | Không đánh dấu *Đã nhớ / Chưa nhớ* | Ưu tiên ôn lặp lại **nhóm thẻ Chưa nhớ** sau 1–3–7 ngày | Dùng nút lọc *Chỉ ôn thẻ Chưa nhớ* trong HTML | *"Hôm nay mình có tập trung vào các thẻ hay quên nhất không?"* |
| Xuất CSV lỗi cột | Để dấu `,` hoặc xuống dòng trong nội dung CSV | Quên bọc ngoặc kép `"` hoặc đổi dấu phân cách `;` | Dùng `"mặt trước";"mặt sau"` (UTF-8) để import Anki không vỡ cột | `"Aniline + quỳ tím";"Không đổi màu (base rất yếu)"` | *"Nếu trong câu có dấu phẩy thì file CSV có bị lệch cột không?"* |

## 6. Chuẩn giải thích, Khóa trình độ & Cổng kiểm chứng 3 tầng
- **Chuẩn giải thích dễ hiểu cho đa số học sinh (Plain-Vietnamese First):**
  - *Mặt sau luôn ưu tiên lời dễ hiểu đời thường trước công thức/từ chuyên ngành.* Mẹo nhớ phải ngắn, trực quan, đúng khoa học (không dùng mẹo tắt khó hiểu).
- **Khóa trình độ & Cổng kiểm chứng 3 tầng (Chống đi tắt / Anti-Shortcut):**
  - *Khóa trình độ:* Viết đúng cấp học người dùng yêu cầu (THCS ≠ THPT ≠ Đại học), không nhét thuật ngữ vượt lớp vào thẻ cơ bản.
  - *Tầng 1 (Khóa phạm vi & chế độ):* Đúng số thẻ, đúng 1 thẻ/1 ý, đúng chế độ (bảng / CSV / đố từng thẻ / app HTML).
  - *Tầng 2 (Kiểm chứng chuyên môn độc lập):* Rà 100% đáp án mặt sau, công thức, đơn vị, mốc năm, chính tả ngoại ngữ (không tạo thẻ sai kiến thức — nhớ sai còn hại hơn chưa học!).
  - *Tầng 3 (Trung thực & Giao diện sạch trung tính):* Nếu chat thuần không mở web live thì ghi rõ 1 dòng; HTML **nền sáng sạch trung tính (`#F8FAFC`/`#FFFFFF`, chữ `#0F172A`, màu nhấn `#2563EB`)**, **0 mã LaTeX thô (`$...$`, `\frac`)**, **0 comment giữ chỗ**.

## 7. Cách phản biện và tự kiểm chứng
- Kiểm tra lại xem mặt trước có vô tình làm lộ đáp án mặt sau không. Hỏi thử 1 thẻ ngẫu nhiên sau khi học sinh báo đã thuộc.

## 8. Tiêu chí đầu ra chuẩn
- **Markdown:** Bảng/danh sách rõ ràng + lịch ôn 1–3–7–14 ngày + CSV Anki nếu được yêu cầu.
- **HTML lật thẻ (Loại D):** Chạy thật trên trình duyệt, đủ lật thẻ (`click`/`Space`), Trước/Sau, Đã nhớ/Chưa nhớ, Xáo trộn, Lọc thẻ chưa nhớ, Tiến độ, Tải CSV.

## 9. Khung Ứng Dụng Web Lật Thẻ Chạy Thật (Loại D — Single-File HTML)
Điền đầy đủ mảng `CARDS` đúng nội dung người dùng yêu cầu (không để comment giữ chỗ):

```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flashcard Ôn Tập Thông Minh</title>
<style>
  :root{--bg:#F8FAFC;--card:#FFFFFF;--ink:#0F172A;--muted:#475569;--line:#E2E8F0;--pri:#2563EB;--ok:#15803D;--warn:#B45309;}
  *{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,sans-serif;padding:24px}
  .wrap{max-width:680px;margin:0 auto} .bar{height:8px;background:var(--line);border-radius:99px;overflow:hidden;margin:10px 0 18px}
  .bar>i{display:block;height:100%;background:var(--pri);width:0%;transition:.2s}
  .flash{background:var(--card);border:1.5px solid var(--line);border-radius:14px;min-height:240px;padding:28px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;cursor:pointer;user-select:none}
  .tag{font-size:12px;font-weight:700;color:var(--pri);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px}
  .tip{margin-top:12px;font-size:14px;color:var(--muted);background:#F1F5F9;padding:8px 12px;border-radius:8px}
  .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}
  button{padding:9px 14px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--ink);font-weight:600;cursor:pointer}
  button.pri{background:var(--pri);border-color:var(--pri);color:#fff}
  button.ok{border-color:var(--ok);color:var(--ok)} button.warn{border-color:var(--warn);color:var(--warn)}
</style>
</head>
<body><div class="wrap">
  <h1 id="title" style="margin:0;font-size:20px">Bộ Flashcard Ôn Tập</h1>
  <div id="stats" style="color:var(--muted);font-size:14px;margin-top:4px"></div>
  <div class="bar"><i id="fill"></i></div>
  <div class="flash" onclick="flip()" id="cardBox"></div>
  <div class="row">
    <button onclick="move(-1)">← Trước</button>
    <button class="pri" onclick="flip()">Lật thẻ (Space)</button>
    <button onclick="move(1)">Sau →</button>
  </div>
  <div class="row">
    <button class="warn" onclick="mark(false)">Chưa nhớ — Ôn lại</button>
    <button class="ok" onclick="mark(true)">Đã nhớ</button>
  </div>
  <div class="row">
    <button onclick="shuffleDeck()">Xáo trộn</button>
    <button onclick="toggleMissed()" id="modeBtn">Chỉ ôn thẻ Chưa nhớ</button>
    <button onclick="exportCSV()">Tải CSV (Anki)</button>
    <button onclick="resetAll()">Đặt lại</button>
  </div>
</div>
<script>
const DECK_TITLE = "Tên chủ đề ôn tập";
const CARDS = [
  { id: 1, front: "Câu hỏi mặt trước?", back: "Đáp án dễ hiểu 1–2 câu.", tip: "Mẹo nhớ ngắn." }
];
let status = {}, order = CARDS.map(c => c.id), idx = 0, back = false, missedOnly = false;
function pool(){ const base = order.map(id => CARDS.find(c => c.id === id)); return missedOnly ? base.filter(c => status[c.id] === false) : base; }
function render(){
  document.getElementById('title').textContent = DECK_TITLE;
  const known = Object.values(status).filter(v => v === true).length;
  const missed = Object.values(status).filter(v => v === false).length;
  stats.textContent = `Đã nhớ: ${known}/${CARDS.length} • Cần ôn lại: ${missed} • Chế độ: ${missedOnly?'Thẻ chưa nhớ':'Tất cả'}`;
  fill.style.width = `${(known/Math.max(1,CARDS.length))*100}%`;
  const list = pool();
  if (!list.length) { cardBox.innerHTML = `<div class="tag">Hoàn thành</div><div>Không còn thẻ nào cần ôn lại! Bấm "Chỉ ôn thẻ Chưa nhớ" để quay về tất cả.</div>`; return; }
  if (idx >= list.length) idx = 0;
  const c = list[idx];
  cardBox.innerHTML = back
    ? `<div class="tag">Mặt sau • Thẻ ${idx+1}/${list.length}</div><div style="font-size:18px;font-weight:600">${c.back}</div>${c.tip?`<div class="tip">Mẹo nhớ: ${c.tip}</div>`:''}`
    : `<div class="tag">Mặt trước • Thẻ ${idx+1}/${list.length} (Bấm để lật)</div><div style="font-size:20px;font-weight:700">${c.front}</div>`;
}
function flip(){ back = !back; render(); }
function move(d){ const list = pool(); if (!list.length) return; idx = (idx + d + list.length) % list.length; back = false; render(); }
function mark(ok){ const list = pool(); if (!list.length) return; status[list[idx].id] = ok; move(1); }
function shuffleDeck(){ for (let i = order.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [order[i], order[j]] = [order[j], order[i]]; } idx = 0; back = false; render(); }
function toggleMissed(){ missedOnly = !missedOnly; idx = 0; back = false; modeBtn.textContent = missedOnly ? "Hiện tất cả thẻ" : "Chỉ ôn thẻ Chưa nhớ"; render(); }
function exportCSV(){ const rows = CARDS.map(c => `"${c.front.replace(/"/g,'""')}";"${(c.back + (c.tip?' | Mẹo: '+c.tip:'')).replace(/"/g,'""')}"`).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF'+rows], {type:'text/csv;charset=utf-8;'})); a.download = 'flashcards-anki.csv'; a.click(); }
function resetAll(){ status = {}; idx = 0; back = false; missedOnly = false; modeBtn.textContent = "Chỉ ôn thẻ Chưa nhớ"; render(); }
document.addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); flip(); } else if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1); });
render();
</script></body></html>
```

## 10. Datatest Tự kiểm chứng nhanh & Cách hoạt động khi có / không có công cụ
- **Inline Smoke-Test Suite:**
  1. `TEST-1 (Bộ thẻ Markdown + CSV)`: Xin 8 flashcard Hóa/Anh/Sử kèm CSV Anki → **PASS** nếu 1 thẻ = 1 ý, mặt sau ≤ 3 dòng dễ hiểu, CSV chuẩn UTF-8 dấu `;`.
  2. `TEST-2 (App HTML lật thẻ)`: Xin *"làm web lật thẻ"* → **PASS** nếu đủ lật thẻ, xáo trộn, Đã nhớ/Chưa nhớ, lọc thẻ sai, tải CSV, nền sáng trung tính.
  3. `TEST-3 (Chế độ đố qua chat)`: Hỏi 1 thẻ duy nhất rồi dừng chờ, 0% lộ mặt sau.
- **Không có công cụ / Có công cụ:** Đọc thêm [references/spaced-repetition-and-anki.md](references/spaced-repetition-and-anki.md) trong workspace để tra chi tiết lịch ôn 1–3–7–14–30 ngày và hướng dẫn import Anki/Quizlet.

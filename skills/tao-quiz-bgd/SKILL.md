---
name: tao-quiz-bgd
description: "Tạo đề thi & kiểm tra THPT chuẩn Quyết định 764/QĐ-BGDĐT (11 môn lớp 10–12, giữa kỳ, cuối kỳ, thi thử tốt nghiệp). Đầy đủ cấu trúc 3 phần — trắc nghiệm khách quan 4 chọn 1, đúng/sai 4 ý (thang lũy tiến 0.1–0.25–0.5–1.0đ) và trả lời ngắn — kèm giải thích lỗi sai, mẹo nhớ và giao diện web HTML làm bài thật."
license: MIT
metadata:
  author: "Nguyễn Duy Quang"
  version: "2.9.0"
  category: "meta-tools"
---

# Tạo Đề Thi THPT Chuẩn QĐ 764/QĐ-BGDĐT (11 Môn Lớp 10 – 12)

## 1. Phạm vi & Phân biệt rõ với `tao-quiz`
- **Chuyên biệt cho ĐỀ THI & KIỂM TRA THPT (lớp 10–12, HK1 & HK2):** Dùng khi người dùng cần **đề thi thử tốt nghiệp THPT**, **đề ôn giữa kỳ / cuối kỳ THPT** bám sát ma trận **Quyết định 764/QĐ-BGDĐT (08/03/2024)** và SGK GDPT 2018.
- **Phân tách rõ vai trò:** Nếu người dùng gửi tài liệu bất kỳ (đại học, ngoại ngữ, người đi làm, tự học) và **không** cần đề chuẩn BGD → ưu tiên dùng **`tao-quiz`** (Content-First cho tất cả mọi người).
- **Cả 2 đều hỗ trợ rõ 3 dạng câu hỏi chuẩn mới:**
  1. **Phần I — Trắc nghiệm khách quan (4 chọn 1)** (`mcq`)
  2. **Phần II — Đúng / Sai (mỗi câu 4 ý `a, b, c, d`, thang lũy tiến `0,1 – 0,25 – 0,5 – 1,0đ`)** (`tf4`)
  3. **Phần III — Trả lời ngắn (điền số/ký hiệu ≤ 4 ký tự)** (`short`) *(riêng đề thi tốt nghiệp các môn Sử, KTPL, Công nghệ, Tin học có 0 câu Phần III; Tiếng Anh 100% 4 chọn 1 theo QĐ 764 — nhưng nếu người dùng xin đề ôn tập có đủ 3 dạng thì vẫn xuất rõ theo yêu cầu và chú thích quy định gốc!)*
- Hoạt động độc lập khi dán duy nhất `SKILL.md` vào chatbot hoặc dùng cùng `references/`.

## 2. Quy trình phân loại 4 nhóm yêu cầu (A/B/C/D) & Tiêu chí đầu ra
- **Loại A — Tạo đề thi / Bài ôn giữa kỳ THPT (Markdown tách đáp án):**
  - Xuất **đúng số câu và quy mô** được hỏi: xin đề giữa kỳ → vừa sức 1–3 chương (không ép 22/28/40 câu tốt nghiệp); xin **đề thi thử tốt nghiệp chuẩn QĐ 764** → tuân thủ chính xác bảng Mục 4!
  - Chia rạch ròi **Phần I (Trắc nghiệm) / Phần II (Đúng–Sai 4 ý) / Phần III (Trả lời ngắn)**, có gợi ý mở dần, tách hẳn **Đáp án + thang điểm lũy tiến + giải thích lỗi sai + mẹo nhớ ngắn** xuống cuối bài (hoặc `<details>`).
- **Loại B — Chẩn đoán & Sửa đề THPT tự soạn / Gợi ý làm lại:** Chỉ 1 lỗi gốc (mơ hồ, trùng đáp án, sai QĐ 764, hoặc bẫy quá dễ), hỏi 1 câu rồi dừng chờ.
- **Loại C — Giải thích chi tiết từng phương án & ý `a, b, c, d`:** Giải từng bước bằng tiếng Việt đời thường, chỉ rõ *vì sao phương án sai dễ đánh lừa* + *mẹo nhớ* + *1 câu biến thể*.
- **Loại D — Giao diện Web HTML Làm Đề Thi THPT Tương Tác (`@canvas`, `"tạo giao diện làm đề"`):**
  - Xuất **1 file Single-File HTML5/CSS/JS chạy thật** (khung Mục 9) **chấm thật cả 3 dạng (`mcq`, `tf4` với thang điểm lũy tiến BGD `0,1 / 0,25 / 0,5 / 1,0đ`, và `short` ≤ 4 ký tự)**, có đồng hồ đếm giờ thi, thanh tiến độ, bảng số câu, nút Gợi ý, Nộp bài & tính tổng điểm thang 10, Chỉ xem câu sai, Làm lại!

## 3. Dữ kiện cần thiết và cách xử lý dữ kiện thiếu
- Yêu cầu bám đề cương/ma trận riêng chưa dán → dừng hỏi dán nội dung trước, không bịa nội dung ngoài ma trận.
- Thiếu thời gian/số câu cho bài giữa kỳ → mặc định **10–12 câu** chia rõ 3 phần (`5–6` Phần I + `2` Phần II 4 ý + `3` Phần III) trong 30 phút.
- Ngữ liệu tự biên soạn → gắn nhãn `[Ngữ liệu minh họa phục vụ luyện tập]`.

## 4. Ma trận chính thức 11 môn theo Quyết định 764/QĐ-BGDĐT (08/03/2024)
| Môn thi | Thời gian | Hình thức | Phần I (4 chọn 1) | Phần II (Đúng/Sai 4 ý) | Phần III (Trả lời ngắn) | Ghi chú đặc thù |
| :--- | :---: | :--- | :---: | :---: | :---: | :--- |
| **Ngữ văn** | 120p | Tự luận | — | — | — | Đọc hiểu ngoài SGK `4,0đ` + Viết `6,0đ` (`200/600` chữ) |
| **Toán** | 90p | Trắc nghiệm | `12 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | `6 câu` (`0,5đ/câu`) | Tổng **22 câu** |
| **Vật lí** | 50p | Trắc nghiệm | `18 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | `6 câu` (`0,25đ/câu`) | Tổng **28 câu**, hệ SI |
| **Hóa học** | 50p | Trắc nghiệm | `18 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | `6 câu` (`0,25đ/câu`) | Tổng **28 câu**, IUPAC & đkc `24.79` |
| **Sinh học** | 50p | Trắc nghiệm | `18 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | `6 câu` (`0,25đ/câu`) | Tổng **28 câu**, `DNA/RNA` |
| **Địa lí** | 50p | Trắc nghiệm | `18 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | `6 câu` (`0,25đ/câu`) | Tổng **28 câu**, `34 ĐVHC` |
| **Lịch sử** | 50p | Trắc nghiệm | `24 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | **Không có (0)** | Tổng **28 câu (chỉ 2 phần)** |
| **GDKT&PL** | 50p | Trắc nghiệm | `24 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | **Không có (0)** | Tổng **28 câu (chỉ 2 phần)** |
| **Công nghệ** | 50p | Trắc nghiệm | `24 câu` (`0,25đ`) | `4 câu` (`4,0đ`) | **Không có (0)** | Tách 2 đề Công nghiệp & Nông nghiệp |
| **Tin học** | 50p | Trắc nghiệm | `24 câu chung` (`0,25đ`) | `6 câu (chọn 4)` (`4,0đ`) | **Không có (0)** | In 30 câu, làm **28 câu** (`2 chung + 2 CS/ICT`) |
| **Tiếng Anh** | 50p | Trắc nghiệm | `40 câu` (`0,25đ`) | **Không có (0)** | **Không có (0)** | 100% 4 chọn 1 |

- **Thang điểm lũy tiến Phần II (QĐ 764):** Đúng `1` ý = `0,1đ` | `2` ý = `0,25đ` | `3` ý = `0,5đ` | `4` ý = `1,0đ`.
- **Trả lời ngắn Phần III:** Tối đa `4` ký tự (tính cả dấu `-` và dấu phẩy/chấm thập phân); luôn ghi rõ quy cách làm tròn.

## 5. Ma trận bẫy thiết kế đề THPT (6 cột)
| Dấu hiệu lỗi | Cách làm sai thường gặp | Nguyên nhân | Quy tắc đúng | Ví dụ đối chiếu | Câu tự kiểm tra |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Sử / KTPL / Công nghệ / Tin tốt nghiệp | Chèn Phần III trả lời ngắn | Áp nhầm mẫu KHTN/Địa cho mọi môn | **0 Phần III** ở đề tốt nghiệp 4 môn này (chú thích nếu người dùng xin thêm luyện tập) | Sử/KTPL: `24 I + 4 II` | *"Đề thi tốt nghiệp môn này có Phần III không?"* |
| Tính điểm Phần II kiểu chia đều `0,25đ/ý` | Đúng 1 ý chấm `0,25đ`, 3 ý chấm `0,75đ` | Quên thang lũy tiến QĐ 764 | Dùng đúng **`0,1 / 0,25 / 0,5 / 1,0đ`** | Đúng 3/4 ý = `0,5đ` (không phải `0,75đ`) | *"Hàm chấm điểm HTML có dùng thang lũy tiến không?"* |
| Ôn giữa kỳ 2 chương | Ép ra nguyên 28 câu cả năm | Không phân biệt ôn giữa kỳ với đề tốt nghiệp | Giữ đúng phạm vi chương & số câu vừa sức | Giữa kỳ Ch.1–2: `10–12 câu` 3 phần | *"Có lỡ tràn câu sang học kì II không?"* |
| Đáp số Phần III > 4 ký tự | Ra số `12.345` không làm tròn | Quên ràng buộc phiếu tô BGD | Ghi rõ quy tắc làm tròn để kết quả **≤ 4 ký tự** | `63.1` (`4` ký tự) | *"Kết quả có điền vừa ô 4 ký tự không?"* |

## 6. Chuẩn giải thích, Khóa trình độ & Cổng kiểm chứng 3 tầng
- **Chuẩn giải thích dễ hiểu cho đa số học sinh (Plain-Vietnamese First):**
  - *Mặc định dễ hiểu:* Mở đầu bằng ý chính đời thường 1–2 câu trước công thức; giải thích ký hiệu cạnh công thức; nêu rõ *vì sao dễ sai + 1 dòng mẹo nhớ* cho từng câu.
- **Khóa trình độ & Cổng kiểm chứng 3 tầng (Chống đi tắt / Anti-Shortcut):**
  - *Khóa trình độ:* Đúng lớp 10/11/12 & đúng phạm vi chương được yêu cầu; không dùng công cụ vượt lớp.
  - *Tầng 1 (Khóa phạm vi & chế độ):* Rạch ròi Phần I (`mcq`), Phần II (`tf4` thang lũy tiến), Phần III (`short` ≤ 4 ký tự).
  - *Tầng 2 (Kiểm chứng chuyên môn độc lập):* **Tự giải lại 100% câu hỏi** để đảm bảo 0 câu sai đáp án, 0 câu mơ hồ.
  - *Tầng 3 (Trung thực, Zero-Leak & Giao diện chống AI Slop):* Tách kín đáp án; **giao diện mặc định nền sáng sạch trung tính (`#FFFFFF` / `#F8FAFC`), chữ tương phản cao (`#0F172A` / `#475569`)**, khoảng trắng thoáng, viền rõ, tối đa 1 màu nhấn (`#2563EB`), 0 gradient neon, 0 blob, 0 comment giữ chỗ (`// TODO`), 0 mã LaTeX thô (`$...$`, `\frac`).

## 7. Cách phản biện và tự kiểm chứng
- Kiểm tra mọi ý `a, b, c, d` câu Đúng/Sai độc lập nhau, không phụ thuộc kiểu "nếu ý a sai thì ý b tự động sai".

## 8. Tiêu chí đầu ra chuẩn
- **Markdown:** Đủ Phần I / II / III (theo môn & yêu cầu), tách đáp án + thang điểm lũy tiến + giải thích lỗi sai + mẹo nhớ ở cuối.
- **HTML làm đề THPT (Loại D):** 1 file `.html` chạy thật cả 3 dạng **`mcq`, `tf4` (tính thang điểm lũy tiến BGD `0.1/0.25/0.5/1.0đ`), `short` (≤ 4 ký tự)**, có đồng hồ, tiến độ, nhảy số câu, gợi ý, nộp bài tổng điểm, lọc câu sai, làm lại.

## 9. Khung Giao Diện Làm Đề Thi THPT Chạy Thật (Đủ 3 Phần + Thang Lũy Tiến QĐ 764)
```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Đề Thi THPT Tương Tác (Chuẩn 3 Phần QĐ 764)</title>
<style>
  :root{--bg:#F8FAFC;--card:#FFFFFF;--ink:#0F172A;--muted:#475569;--line:#E2E8F0;--pri:#2563EB;--ok:#15803D;--okbg:#F0FDF4;--err:#B91C1C;--errbg:#FEF2F2;}
  *{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,sans-serif;padding:20px}
  .wrap{max-width:860px;margin:0 auto} .card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;margin-bottom:14px}
  .top{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center}
  .bar{height:8px;background:var(--line);border-radius:99px;overflow:hidden;margin-top:10px} .bar>i{display:block;height:100%;background:var(--pri);width:0%;transition:.2s}
  .nav{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px} .nav button{min-width:34px;height:34px;border-radius:8px;border:1px solid var(--line);background:#fff;cursor:pointer;font-weight:600}
  .nav button.done{border-color:var(--pri);background:#EFF6FF;color:var(--pri)}
  .nav button.right{border-color:var(--ok);background:var(--okbg);color:var(--ok)}
  .nav button.wrong{border-color:var(--err);background:var(--errbg);color:var(--err)}
  .tag{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border-radius:6px;background:#EFF6FF;color:var(--pri);margin-bottom:6px}
  .opt{display:flex;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:8px;margin:7px 0;cursor:pointer}
  .opt.correct{background:var(--okbg);border-color:var(--ok)} .opt.incorrect{background:var(--errbg);border-color:var(--err)}
  .tf-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:8px;margin:7px 0}
  .tf-row.correct{background:var(--okbg);border-color:var(--ok)} .tf-row.incorrect{background:var(--errbg);border-color:var(--err)}
  .tf-btns button{padding:5px 12px;border-radius:6px;border:1px solid var(--line);background:#fff;cursor:pointer;font-weight:600;margin-left:6px}
  .tf-btns button.sel{background:var(--pri);border-color:var(--pri);color:#fff}
  .btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  button.btn{padding:9px 14px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--ink);cursor:pointer;font-weight:600}
  button.pri{background:var(--pri);border-color:var(--pri);color:#fff}
  .hint{background:#F1F5F9;padding:10px 12px;border-radius:8px;margin-top:8px;color:var(--muted);display:none}
  .exp{border-left:3px solid var(--pri);background:#F8FAFC;padding:10px 12px;margin-top:10px;border-radius:6px;display:none}
</style>
</head>
<body><div class="wrap">
  <div class="card">
    <div class="top">
      <div><h1 id="examTitle" style="margin:0;font-size:20px">Đề Thi THPT Chuẩn QĐ 764</h1><div id="progressTxt" style="color:var(--muted);font-size:14px"></div></div>
      <div><strong id="timer">50:00</strong> <button class="btn" onclick="toggleTimer()" id="timerBtn">Tạm dừng</button></div>
    </div>
    <div class="bar"><i id="barFill"></i></div>
    <div class="nav" id="navGrid"></div>
    <div class="btns">
      <button class="btn pri" onclick="gradeAll()">Nộp bài & Chấm điểm (QĐ 764)</button>
      <button class="btn" onclick="toggleWrongOnly()" id="filterBtn" style="display:none">Chỉ xem câu chưa trọn điểm</button>
      <button class="btn" onclick="resetQuiz()">Làm lại từ đầu</button>
    </div>
    <div id="scoreBox" style="margin-top:12px;font-weight:600"></div>
  </div>
  <div id="examBody"></div>
</div>
<script>
const EXAM_META = { title: "Đề Kiểm Tra THPT — Đủ 3 Phần", minutes: 50 };
const TF_SCALE = [0, 0.1, 0.25, 0.5, 1.0];
const QUESTIONS = [
  { type: "mcq", pts: 0.25, q: "Phần I mẫu (4 chọn 1)?", opts: ["A", "B", "C", "D"], ans: 0, hint: "Gợi ý ngắn.", exp: "Giải thích dễ hiểu.", tip: "Mẹo nhớ 1 dòng." },
  { type: "tf4", pts: 1.0, q: "Phần II mẫu (Đúng/Sai 4 ý — thang lũy tiến QĐ 764):", items: [
      { text: "Ý a.", ans: true }, { text: "Ý b.", ans: false }, { text: "Ý c.", ans: true }, { text: "Ý d.", ans: false }
    ], hint: "Xét kỹ từng ý độc lập.", exp: "Giải thích từng ý a/b/c/d.", tip: "Mẹo nhớ tránh bẫy." },
  { type: "short", pts: 0.5, q: "Phần III mẫu (trả lời ngắn ≤ 4 ký tự)?", ans: ["12.5", "12,5"], hint: "Làm tròn 1 chữ số thập phân.", exp: "Giải chi tiết từng bước.", tip: "Mẹo nhớ đơn vị." }
];
let answers = {}, graded = false, wrongOnly = false, secs = EXAM_META.minutes * 60, paused = false;
const norm = s => String(s || "").trim().toLowerCase().replace(",", ".");
const fmt = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
setInterval(() => { if (!paused && !graded && secs > 0) { secs--; timer.textContent = fmt(secs); } }, 1000);
function toggleTimer(){ paused = !paused; timerBtn.textContent = paused ? "Tiếp tục" : "Tạm dừng"; }
function isAnswered(i){ const it = QUESTIONS[i], a = answers[i]; return it.type === "tf4" ? (a && Object.keys(a).length === 4) : (it.type === "short" ? norm(a) !== "" : a !== undefined); }
function scoreOf(i){
  const it = QUESTIONS[i], a = answers[i];
  if (it.type === "tf4") { const c = a ? it.items.filter((sub, j) => a[j] === sub.ans).length : 0; return TF_SCALE[c]; }
  if (it.type === "short") return (Array.isArray(it.ans) ? it.ans : [it.ans]).map(norm).includes(norm(a)) ? it.pts : 0;
  return a === it.ans ? it.pts : 0;
}
function render(){
  document.getElementById('examTitle').textContent = EXAM_META.title;
  timer.textContent = fmt(secs);
  const done = QUESTIONS.filter((_,i)=>isAnswered(i)).length;
  progressTxt.textContent = `Đã làm ${done}/${QUESTIONS.length} câu`;
  barFill.style.width = `${(done/Math.max(1,QUESTIONS.length))*100}%`;
  navGrid.innerHTML = QUESTIONS.map((it,i) => {
    const full = scoreOf(i) === it.pts;
    const cls = graded ? (full ? "right" : "wrong") : (isAnswered(i) ? "done" : "");
    return `<button class="${cls}" onclick="document.getElementById('q${i}')?.scrollIntoView({behavior:'smooth'})">${i+1}</button>`;
  }).join("");
  examBody.innerHTML = QUESTIONS.map((it, i) => {
    const sc = scoreOf(i);
    if (wrongOnly && graded && sc === it.pts) return "";
    const tag = it.type === "mcq" ? `Phần I • Trắc nghiệm (${it.pts}đ)` : it.type === "tf4" ? `Phần II • Đúng/Sai 4 ý (tối đa 1,0đ)` : `Phần III • Trả lời ngắn ≤ 4 ký tự (${it.pts}đ)`;
    let body = "";
    if (it.type === "mcq") {
      body = it.opts.map((o, j) => {
        const sel = answers[i] === j;
        const cls = graded ? (j === it.ans ? "correct" : (sel ? "incorrect" : "")) : "";
        return `<label class="opt ${cls}"><input type="radio" name="r${i}" ${sel?"checked":""} ${graded?"disabled":""} onchange="answers[${i}]=${j};render()"><span><b>${"ABCD"[j]}.</b> ${o}</span></label>`;
      }).join("");
    } else if (it.type === "tf4") {
      const a = answers[i] || {};
      body = it.items.map((sub, j) => {
        const picked = a[j];
        const cls = graded ? (picked === sub.ans ? "correct" : "incorrect") : "";
        return `<div class="tf-row ${cls}"><span><b>${"abcd"[j]})</b> ${sub.text}</span><span class="tf-btns">
          <button ${graded?"disabled":""} class="${picked===true?'sel':''}" onclick="answers[${i}]={...(answers[${i}]||{}),${j}:true};render()">Đúng</button>
          <button ${graded?"disabled":""} class="${picked===false?'sel':''}" onclick="answers[${i}]={...(answers[${i}]||{}),${j}:false};render()">Sai</button>
        </span></div>`;
      }).join("");
    } else {
      body = `<input ${graded?"disabled":""} maxlength="6" style="width:220px;padding:10px;border:1px solid var(--line);border-radius:8px;font-weight:600" value="${answers[i]||''}" oninput="answers[${i}]=this.value;updateBar()" placeholder="Nhập đáp số (≤4 ký tự)">`;
    }
    return `<div class="card" id="q${i}"><span class="tag">${tag}</span><div><b>Câu ${i+1}.</b> ${it.q}</div><div style="margin-top:8px">${body}</div>
      <div class="btns"><button class="btn" onclick="const h=document.getElementById('h${i}');h.style.display=h.style.display==='block'?'none':'block'">Gợi ý</button></div>
      <div class="hint" id="h${i}">${it.hint}</div>
      <div class="exp" style="display:${graded?'block':'none'}">${graded?`<b>Điểm câu này: ${sc.toFixed(2)}/${it.pts.toFixed(2)}đ.</b> `:''}${it.exp}<div style="margin-top:6px"><b>Mẹo nhớ:</b> ${it.tip}</div></div>
    </div>`;
  }).join("");
}
function updateBar(){ const d = QUESTIONS.filter((_,i)=>isAnswered(i)).length; progressTxt.textContent = `Đã làm ${d}/${QUESTIONS.length} câu`; barFill.style.width = `${(d/Math.max(1,QUESTIONS.length))*100}%`; }
function gradeAll(){
  graded = true;
  const total = QUESTIONS.reduce((s, _, i) => s + scoreOf(i), 0);
  const maxPts = QUESTIONS.reduce((s, it) => s + it.pts, 0);
  scoreBox.textContent = `Tổng điểm: ${total.toFixed(2)} / ${maxPts.toFixed(2)} điểm (thang QĐ 764) — Bấm "Chỉ xem câu chưa trọn điểm" để ôn lại.`;
  filterBtn.style.display = "inline-block"; render();
}
function toggleWrongOnly(){ wrongOnly = !wrongOnly; filterBtn.textContent = wrongOnly ? "Hiện tất cả câu" : "Chỉ xem câu chưa trọn điểm"; render(); }
function resetQuiz(){ answers = {}; graded = false; wrongOnly = false; secs = EXAM_META.minutes * 60; scoreBox.textContent = ""; filterBtn.style.display = "none"; render(); }
render();
</script></body></html>
```

## 10. Datatest Tự kiểm chứng nhanh & Cách hoạt động khi có / không có công cụ
- **Inline Smoke-Test Suite:**
  1. `TEST-1 (Ma trận Sử & Tin QĐ 764)`: Nêu **0 câu Phần III** cho đề tốt nghiệp 2 môn này và đúng số câu yêu cầu.
  2. `TEST-2 (HTML đủ 3 phần + thang lũy tiến)`: Xuất HTML chấm thật `mcq`, `tf4` (`0.1/0.25/0.5/1.0đ`), `short` (≤ 4 ký tự).
  3. `TEST-3 (Phân tách với tao-quiz)`: Khi người dùng gửi tài liệu đại học/tự do không cần BGD → gợi ý dùng `tao-quiz`.
- **Không có công cụ / Có công cụ:** Tự giải lại 100% câu hỏi; trong workspace đọc thêm [references/exam-matrix-qd764.md](references/exam-matrix-qd764.md).

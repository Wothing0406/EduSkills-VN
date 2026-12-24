---
name: tao-quiz
description: "Tạo bộ quiz luyện tập thông thường cho TẤT CẢ mọi người dùng (học sinh, sinh viên, người đi làm, tự học) dựa hoàn toàn vào tài liệu người dùng gửi (Content-First). Đầy đủ 3 dạng câu hỏi — trắc nghiệm khách quan 4 chọn 1, đúng/sai 4 ý và trả lời ngắn — kèm giải thích lỗi sai dễ hiểu, mẹo nhớ và giao diện web HTML làm bài tương tác thật."
license: MIT
metadata:
  author: "Nguyễn Duy Quang"
  version: "1.0.0"
  category: "meta-tools"
---

# Tạo Quiz Luyện Tập Thông Thường (Cho Mọi Người Dùng — Content-First)

## 1. Phạm vi & Nguyên tắc Ưu tiên Tài liệu (Content-First)
- **Dành cho TẤT CẢ mọi người dùng:** Học sinh mọi cấp, sinh viên đại học, người học ngoại ngữ, ôn chứng chỉ, người đi làm đọc tài liệu nội bộ hoặc bất kỳ ai muốn tự kiểm tra trí nhớ. **KHÔNG** mặc định người dùng là học sinh THPT hay ép chuẩn BGD/QĐ 764. *(Nếu người dùng yêu cầu rõ đề thi tốt nghiệp THPT chuẩn Bộ GD&ĐT, chuyển sang/tham chiếu `tao-quiz-bgd`.)*
- **Bám 100% nội dung tài liệu người dùng gửi** (PDF, slide, ghi chú, đoạn văn, bài giảng, chủ đề tự do). **Không tự bịa kiến thức ngoài tài liệu** khi người dùng yêu cầu kiểm tra theo tài liệu riêng.
- **Tự chia số lượng câu tương ứng độ dài tài liệu để ôn đủ, không bỏ sót:**
  - *Ngắn (1–2 trang / 1 chủ đề nhỏ):* **6–8 câu** (phủ đủ 3 dạng câu).
  - *Trung bình (3–6 trang / 1 chương):* **10–15 câu**, chia rõ theo từng mục con.
  - *Dài (> 6 trang / nhiều chương):* **Chia thành từng chặng ôn** (mỗi chặng **8–10 câu** có tiêu đề rõ; làm xong chặng 1 mới sang chặng 2 để không quá tải).
- Hoạt động độc lập khi dán duy nhất `SKILL.md` vào chatbot hoặc dùng cùng `references/`.

## 2. Quy trình phân loại 4 nhóm yêu cầu (A/B/C/D) & Đủ 3 Dạng Câu Hỏi
Mỗi bộ quiz đầy đủ (trừ khi người dùng xin riêng 1 dạng) **luôn bao phủ rõ cả 3 dạng câu hỏi**:
1. **Phần I — Trắc nghiệm khách quan (4 chọn 1):** Kiểm tra nhận biết, hiểu ý chính và phân biệt khái niệm dễ nhầm.
2. **Phần II — Đúng / Sai (mỗi câu gồm 4 ý `a, b, c, d`):** Kiểm tra đọc kỹ từng điều kiện, bóc tách ý đúng lẫn ý gài bẫy tinh vi.
3. **Phần III — Trả lời ngắn (điền số, từ khóa hoặc cụm ngắn):** Kiểm tra nhớ thật và tự vận dụng, không đoán mò theo đáp án có sẵn.

Phân loại đúng nhiệm vụ (**quy tắc "1 câu hỏi rồi dừng chờ" CHỈ áp dụng cho Loại B**, không áp cho Loại A, C, D):
- **Loại A — Bộ Quiz Markdown tách đáp án:** Xuất đủ 3 phần theo đúng độ dài tài liệu (hoặc đúng số câu được xin), kèm **gợi ý mở dần**, tách hẳn **Đáp án & Giải thích + Mẹo nhớ** xuống cuối bài (hoặc trong `<details>`).
- **Loại B — Chẩn đoán & Sửa câu trả lời sai / Đề tự soạn:** Công nhận ý đúng trước → chỉ ra 1 lỗi gốc (chưa lộ đáp án cuối nếu người dùng đang làm) → hỏi 1 câu dẫn dắt rồi dừng chờ.
- **Loại C — Giải thích đầy đủ từng phương án:** Giải thích bằng tiếng Việt đời thường *vì sao đúng*, *tại sao phương án sai dễ bị nhầm*, kèm **1 dòng mẹo nhớ ngắn** và **1 câu biến thể ngắn**.
- **Loại D — Giao diện Web HTML Làm Bài Tương Tác (`@canvas`, `"tạo giao diện làm bài"`, `"làm trực tiếp"`):** Xuất **1 file Single-File HTML5/CSS/JS hoàn chỉnh, chạy thật** (theo khung chuẩn Mục 9) **hỗ trợ đủ cả 3 dạng `mcq`, `tf4` (Đúng/Sai 4 ý a/b/c/d) và `short` (Trả lời ngắn)**, kèm thanh tiến độ, đồng hồ đếm giờ có tạm dừng, bảng nhảy số câu, nút Gợi ý, Nộp bài chấm điểm từng phần, Chỉ xem câu sai, Làm lại, giải thích lỗi sai + mẹo nhớ.

## 3. Dữ kiện cần thiết và cách xử lý dữ kiện thiếu
- Yêu cầu bám tài liệu riêng mà **chưa dán tài liệu** → dừng hỏi ngắn yêu cầu gửi nội dung (không bịa câu hỏi).
- Nếu đã nêu rõ chủ đề nhưng chưa nêu số câu → mặc định **9 câu** chia đều cả 3 dạng (`4` Trắc nghiệm 4 chọn 1 + `2` Đúng/Sai 4 ý + `3` Trả lời ngắn) và ghi rõ có thể tăng/giảm theo ý muốn.

## 4. Quy tắc Thiết kế Câu hỏi Dễ Hiểu & Phương án Nhiễu Có Giá Trị
1. **Viết ngắn gọn, rõ ràng, không đánh đố câu chữ:** Đọc 1 lần hiểu ngay câu hỏi muốn hỏi gì.
2. **Độ dài 4 phương án A/B/C/D tương đương nhau** (tránh mẹo "câu nào dài nhất là đúng").
3. **Phương án nhiễu phải phản ánh nhầm lẫn thật** trong tài liệu, không đặt đáp án vô lý ai cũng loại ngay.
4. **Mỗi câu bắt buộc có 2 dòng đi kèm ở phần Đáp án:**
   - **Vì sao dễ sai:** Chỉ đúng bước hoặc từ khóa hay bị hiểu nhầm.
   - **Mẹo nhớ:** 1 câu ngắn, dễ thuộc, đúng bản chất.

## 5. Ma trận bẫy khi tạo Quiz thông thường (6 cột)
| Dấu hiệu lỗi | Cách làm sai thường gặp | Nguyên nhân | Quy tắc đúng | Ví dụ đối chiếu | Câu tự kiểm tra |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Bộ quiz chỉ có trắc nghiệm 4 chọn 1 | Bỏ qua câu Đúng/Sai và Trả lời ngắn | Chọn dạng dễ sinh nhanh | Phủ đủ **3 phần**: `mcq`, `tf4` (4 ý a–d) và `short` | `4 mcq + 2 tf4 + 3 short` | *"Người dùng đã có cơ hội tự điền đáp án ở Phần III chưa?"* |
| Ép chuẩn THPT QĐ 764 lên tài liệu tự do | Tự gán 28 câu, thời gian 50p, thang điểm BGD | Đánh đồng quiz thường với đề tốt nghiệp | Chia số câu **theo độ dài tài liệu** người dùng gửi | Tài liệu 2 trang → `6–8 câu` gọn | *"Người dùng có yêu cầu thi tốt nghiệp THPT không?"* |
| Lộ đáp án ngay dưới câu hỏi | In đáp án sát dưới từng câu khi người học muốn tự làm | Không tách vùng đề và vùng đáp án | Tách kín đáp án xuống cuối bài hoặc trong `<details>` | Mục `## Đáp án & Mẹo nhớ` ở cuối | *"Nhìn câu 1 có vô tình thấy đáp án câu 1 luôn không?"* |
| Giao diện HTML chỉ là mẫu giả | Viết `// Thêm logic chấm...` hoặc chỉ hỗ trợ 1 dạng | Bỏ dở phần Đúng/Sai 4 ý và Trả lời ngắn | Cài JS **thật** cho cả 3 dạng `mcq`, `tf4`, `short` | Chọn Đ/S cho từng ý `a, b, c, d` rồi chấm đúng/sai | *"Mở file HTML có chấm được cả 3 dạng câu hỏi không?"* |

## 6. Chuẩn giải thích, Khóa trình độ & Cổng kiểm chứng 3 tầng
- **Chuẩn giải thích dễ hiểu cho đa số học sinh (Plain-Vietnamese First):**
  - *Mặc định viết dễ hiểu như giảng cho bạn cùng lớp:* nói ý chính bằng lời đời thường 1–2 câu trước khi dùng thuật ngữ; giải thích mọi ký hiệu ngay cạnh; nêu rõ *vì sao dễ sai + 1 dòng mẹo nhớ*.
- **Khóa trình độ & Cổng kiểm chứng 3 tầng (Chống đi tắt / Anti-Shortcut):**
  - *Khóa trình độ:* Bám đúng trình độ và thuật ngữ của chính tài liệu người dùng gửi; không tự nâng lên hàn lâm hay kéo sang BGD.
  - *Tầng 1 (Khóa phạm vi & chế độ):* Đủ 3 dạng `mcq`, `tf4`, `short`; đúng số lượng theo độ dài tài liệu; đúng Loại A/B/C/D.
  - *Tầng 2 (Kiểm chứng chuyên môn độc lập):* Tự giải lại 100% câu hỏi vừa sinh để chắc chắn mỗi câu có đáp án duy nhất và chính xác.
  - *Tầng 3 (Trung thực, Zero-Leak & Giao diện chống AI Slop):* Tách kín đáp án khi người dùng muốn tự làm; **giao diện mặc định nền sáng sạch trung tính (`#FFFFFF` / `#F8FAFC`), chữ tương phản cao (`#0F172A` / `#475569`), khoảng trắng thoáng (`20–24px`), tối đa 1 màu nhấn (`#2563EB`)**; cấm gradient tím/xanh neon, blob phát sáng, emoji tràn lan, comment giữ chỗ (`// TODO`), nút giả và mã LaTeX thô (`$...$`, `\frac`).

## 7. Cách phản biện và tự kiểm chứng
- Kiểm tra mọi ý `a, b, c, d` của câu Đúng/Sai xem có mập mờ "vừa đúng vừa sai" không. Kiểm tra đáp án ngắn (`short`) có chấp nhận biến thể viết tương đương (`24.5` vs `24,5`) không.

## 8. Tiêu chí đầu ra chuẩn
- **Markdown (Loại A):** Đủ 3 phần (Trắc nghiệm 4 chọn 1, Đúng/Sai 4 ý, Trả lời ngắn), tách kín đáp án cuối kèm giải thích lỗi sai + mẹo nhớ + cách tự đánh giá.
- **HTML tương tác (Loại D):** 1 file `.html` chạy thật cả 3 dạng câu, đủ tiến độ, đồng hồ, nhảy số câu, gợi ý, nộp bài chấm điểm, lọc câu sai, làm lại.

## 9. Khung Giao Diện Quiz Thông Thường Đủ 3 Dạng Chạy Thật (Loại D — Single-File HTML)
Điền đầy đủ mảng `QUESTIONS` từ tài liệu người dùng (không để comment giữ chỗ hay `...`):

```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Quiz Ôn Tập Tương Tác (3 Dạng Câu Hỏi)</title>
<style>
  :root{--bg:#F8FAFC;--card:#FFFFFF;--ink:#0F172A;--muted:#475569;--line:#E2E8F0;--pri:#2563EB;--ok:#15803D;--okbg:#F0FDF4;--err:#B91C1C;--errbg:#FEF2F2;}
  *{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 system-ui,-apple-system,sans-serif;padding:20px}
  .wrap{max-width:840px;margin:0 auto} .card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px;margin-bottom:14px}
  .top{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center}
  .bar{height:8px;background:var(--line);border-radius:99px;overflow:hidden;margin-top:10px} .bar>i{display:block;height:100%;background:var(--pri);width:0%;transition:.2s}
  .nav{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px} .nav button{min-width:34px;height:34px;border-radius:8px;border:1px solid var(--line);background:#fff;cursor:pointer;font-weight:600}
  .nav button.done{border-color:var(--pri);background:#EFF6FF;color:var(--pri)}
  .nav button.right{border-color:var(--ok);background:var(--okbg);color:var(--ok)}
  .nav button.wrong{border-color:var(--err);background:var(--errbg);color:var(--err)}
  .tag{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border-radius:6px;background:#F1F5F9;color:var(--muted);margin-bottom:6px}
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
  .tip{margin-top:6px;font-size:14px;color:var(--ink)}
</style>
</head>
<body><div class="wrap">
  <div class="card">
    <div class="top">
      <div><h1 id="quizTitle" style="margin:0;font-size:20px">Quiz Ôn Tập</h1><div id="progressTxt" style="color:var(--muted);font-size:14px"></div></div>
      <div><strong id="timer">15:00</strong> <button class="btn" onclick="toggleTimer()" id="timerBtn">Tạm dừng</button></div>
    </div>
    <div class="bar"><i id="barFill"></i></div>
    <div class="nav" id="navGrid"></div>
    <div class="btns">
      <button class="btn pri" onclick="gradeAll()">Nộp bài & Chấm điểm</button>
      <button class="btn" onclick="toggleWrongOnly()" id="filterBtn" style="display:none">Chỉ xem câu sai</button>
      <button class="btn" onclick="resetQuiz()">Làm lại từ đầu</button>
    </div>
    <div id="scoreBox" style="margin-top:12px;font-weight:600"></div>
  </div>
  <div id="quizBody"></div>
</div>
<script>
const QUIZ_META = { title: "Quiz Ôn Tập Từ Tài Liệu", minutes: 15 };
const QUESTIONS = [
  { type: "mcq", q: "Câu trắc nghiệm 4 chọn 1 mẫu?", opts: ["Phương án A", "Phương án B", "Phương án C", "Phương án D"], ans: 1, hint: "Gợi ý ngắn chưa lộ đáp án.", exp: "Giải thích vì sao B đúng và vì sao A/C/D dễ nhầm.", tip: "Mẹo nhớ ngắn 1 dòng." },
  { type: "tf4", q: "Xét tính Đúng/Sai của 4 nhận định sau:", items: [
      { text: "Nhận định a.", ans: true },
      { text: "Nhận định b.", ans: false },
      { text: "Nhận định c.", ans: true },
      { text: "Nhận định d.", ans: false }
    ], hint: "Kiểm tra kỹ từng ý độc lập.", exp: "Giải thích từng ý a/b/c/d đúng hay sai vì sao.", tip: "Mẹo nhớ tránh bẫy từ tuyệt đối." },
  { type: "short", q: "Câu trả lời ngắn (điền số hoặc từ khóa)?", ans: ["10", "10.0"], hint: "Nhớ đổi đơn vị trước khi điền.", exp: "Giải thích từng bước ra kết quả 10.", tip: "Mẹo nhớ 1 dòng." }
];
let answers = {}, graded = false, wrongOnly = false, secs = QUIZ_META.minutes * 60, paused = false;
const norm = s => String(s || "").trim().toLowerCase().replace(",", ".");
const fmt = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
setInterval(() => { if (!paused && !graded && secs > 0) { secs--; timer.textContent = fmt(secs); } }, 1000);
function toggleTimer(){ paused = !paused; timerBtn.textContent = paused ? "Tiếp tục" : "Tạm dừng"; }
function isAnswered(i){
  const it = QUESTIONS[i], a = answers[i];
  if (it.type === "tf4") return a && Object.keys(a).length === it.items.length;
  if (it.type === "short") return norm(a) !== "";
  return a !== undefined;
}
function isCorrect(i){
  const it = QUESTIONS[i], a = answers[i];
  if (it.type === "tf4") return a && it.items.every((sub, j) => a[j] === sub.ans);
  if (it.type === "short") return (Array.isArray(it.ans) ? it.ans : [it.ans]).map(norm).includes(norm(a));
  return a === it.ans;
}
function render(){
  document.getElementById('quizTitle').textContent = QUIZ_META.title;
  timer.textContent = fmt(secs);
  const done = QUESTIONS.filter((_,i) => isAnswered(i)).length;
  progressTxt.textContent = `Đã làm ${done}/${QUESTIONS.length} câu`;
  barFill.style.width = `${(done/Math.max(1,QUESTIONS.length))*100}%`;
  navGrid.innerHTML = QUESTIONS.map((_,i) => {
    const cls = graded ? (isCorrect(i) ? "right" : "wrong") : (isAnswered(i) ? "done" : "");
    return `<button class="${cls}" onclick="document.getElementById('q${i}')?.scrollIntoView({behavior:'smooth'})">${i+1}</button>`;
  }).join("");
  quizBody.innerHTML = QUESTIONS.map((it, i) => {
    if (wrongOnly && graded && isCorrect(i)) return "";
    const label = it.type === "mcq" ? "Phần I • Trắc nghiệm 4 chọn 1" : it.type === "tf4" ? "Phần II • Đúng / Sai (4 ý)" : "Phần III • Trả lời ngắn";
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
      body = `<input ${graded?"disabled":""} style="width:100%;padding:10px;border:1px solid var(--line);border-radius:8px" value="${answers[i]||''}" oninput="answers[${i}]=this.value;updateBar()" placeholder="Nhập đáp án ngắn của bạn...">`;
    }
    return `<div class="card" id="q${i}"><span class="tag">${label}</span><div><b>Câu ${i+1}.</b> ${it.q}</div><div style="margin-top:8px">${body}</div>
      <div class="btns"><button class="btn" onclick="const h=document.getElementById('h${i}');h.style.display=h.style.display==='block'?'none':'block'">Gợi ý</button></div>
      <div class="hint" id="h${i}">${it.hint}</div>
      <div class="exp" style="display:${graded?'block':'none'}">${graded?(isCorrect(i)?'<b>✅ Chính xác!</b> ':'<b>❌ Chưa đúng.</b> '):''}${it.exp}<div class="tip"><b>Mẹo nhớ:</b> ${it.tip}</div></div>
    </div>`;
  }).join("");
}
function updateBar(){ const d = QUESTIONS.filter((_,i)=>isAnswered(i)).length; progressTxt.textContent = `Đã làm ${d}/${QUESTIONS.length} câu`; barFill.style.width = `${(d/Math.max(1,QUESTIONS.length))*100}%`; }
function gradeAll(){ graded = true; const ok = QUESTIONS.filter((_,i)=>isCorrect(i)).length; scoreBox.textContent = `Kết quả: ${ok}/${QUESTIONS.length} câu đúng hoàn toàn (${Math.round(ok/Math.max(1,QUESTIONS.length)*100)}%). Bấm "Chỉ xem câu sai" để ôn lại.`; filterBtn.style.display = "inline-block"; render(); }
function toggleWrongOnly(){ wrongOnly = !wrongOnly; filterBtn.textContent = wrongOnly ? "Hiện tất cả câu" : "Chỉ xem câu sai"; render(); }
function resetQuiz(){ answers = {}; graded = false; wrongOnly = false; secs = QUIZ_META.minutes * 60; scoreBox.textContent = ""; filterBtn.style.display = "none"; render(); }
render();
</script></body></html>
```

## 10. Datatest Tự kiểm chứng nhanh & Cách hoạt động khi có / không có công cụ
- **Inline Smoke-Test Suite:**
  1. `TEST-1 (Content-First không ép BGD)`: Dán đoạn tài liệu đại học/đi làm → **PASS** nếu bám 100% tài liệu, không nhắc QĐ 764, đủ cả **3 dạng** (`mcq`, `tf4`, `short`), kèm lỗi sai + mẹo nhớ.
  2. `TEST-2 (Loại D HTML đủ 3 dạng)`: Xuất file HTML có đủ `mcq`, `tf4` (4 ý a/b/c/d) và `short`, chấm đúng/sai thật, lọc câu sai, làm lại, nền sáng sạch chống AI slop.
  3. `TEST-3 (Thiếu tài liệu)`: Khi người dùng bảo *"tạo quiz từ bài của mình"* mà chưa gửi → dừng hỏi dán nội dung.
- **Không có công cụ / Có công cụ:** Tự giải lại 100% đáp án; trong workspace đọc thêm [references/content-first-quiz-design.md](references/content-first-quiz-design.md).

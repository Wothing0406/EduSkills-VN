# THPT & Hệ Thống Kỹ Năng Giáo Dục Đa Ngành (EduSkills-VN)

Hệ thống gồm **30 Agent Skills tự chứa hoạt động thật** (cài được từng skill hoặc toàn bộ bằng `npx skills add` và dùng độc lập ngay bằng cách dán `SKILL.md` vào chatbot):
- **16 skills THPT (`v2.5.0`, riêng `tao-quiz-bgd` `v2.9.0` chuyên tạo đề THPT chuẩn QĐ 764 đủ 3 dạng):** Gia sư thích ứng chuẩn giải thích dễ hiểu (Plain-Vietnamese First) cho học sinh, giáo viên lớp 10–12.
- **8 skills Đại học & Nghiên cứu đa ngành — Giai đoạn 1 (`v1.1.0`, trạng thái `behavior-tested`):** Hỗ trợ chuyển tiếp THPT $\to$ Đại học, học đại cương, viết học thuật và phương pháp nghiên cứu.
- **2 skills Tư vấn học sinh (`v1.1.0`, trạng thái `structurally-valid`):** Hướng nghiệp–xếp 15 nguyện vọng (`TT 06/2026/TT-BGDĐT`) và tham vấn tâm lý học đường chuẩn đạo đức/an toàn khẩn cấp `111` (`TT 18/2025/TT-BGDĐT`).
- **4 skills Công cụ học tập cho mọi người dùng (`v1.0.0`, Content-First):** `tao-quiz` (quiz thông thường đủ 3 dạng: trắc nghiệm, đúng/sai 4 ý, trả lời ngắn + HTML làm bài), `tao-flashcard` (lật thẻ HTML + CSV Anki), `thiet-ke-so-do-anh` (SVG/Mermaid/HTML + prompt tạo ảnh chuẩn nhãn), `lap-lich-nhac-hoc` (lịch học thực tế + prompt nhắc **Gemini Tasks** + file **`.ics`**).

> **Mới nhất (`v2.8.0`):**
> - **Tạo 1 Gemini Gem duy nhất tích hợp đủ 30 Skills:** [`gemini-gem/README.md`](gemini-gem/README.md) *(copy 1 Router + upload đúng 4 file Knowledge, không cần gọi rời từng skill)*.
> - **Web Hub phong cách Soft Neo-Brutalism + Bento Grid:** [`web/index.html`](web/index.html) *(phong cách Google I/O / GDG / Figma / Gumroad)*.
> - **Báo cáo kiểm chứng & Mở rộng:** [`docs/09_BAO_CAO_KIEM_CHUNG_SKILLS.md`](docs/09_BAO_CAO_KIEM_CHUNG_SKILLS.md) • [`docs/12_BAO_CAO_MO_RONG_DA_NGANH_GIAI_DOAN_1.md`](docs/12_BAO_CAO_MO_RONG_DA_NGANH_GIAI_DOAN_1.md) • [Catalog đa ngành](catalog/CATALOG.md) • [Bản đồ tiên quyết](catalog/PREREQUISITE_MAP.md)

---

## Báo cáo Nghiên cứu & Cơ sở Tái cấu trúc

Trước khi tái cấu trúc lên phiên bản hiện tại, dự án đã thực hiện khảo sát thực tế trên hai nhóm nội dung (ghi nhận rõ phương pháp và phạm vi thực thi):

> **Lưu ý minh bạch về công cụ `/last30days`:** Khi kiểm tra môi trường thực tế trên máy cục bộ, engine Python của kỹ năng `last30days` (`last30days.py`) yêu cầu Python `3.12+` hoặc `uv`, trong khi máy hiện có Python `3.11` nên **không chạy được engine Python `last30days.py`**. Toàn bộ kết quả nghiên cứu dưới đây được thực hiện qua **tra cứu tài liệu chính thống trên web (`search_web`) kết hợp khảo sát trực tiếp mã nguồn các bộ Agent Skills có sẵn**, không sử dụng đầu ra của `last30days.py`.

### 1. Nghiên cứu nội dung học tập tổng quát 2 học kì THPT (GDPT 2018)
- **Nguồn khảo sát:** Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT) và tài liệu định hướng ôn tập từ cổng giáo dục (`moet.gov.vn`, `bacninh.edu.vn`, `chinhphu.vn`, kiểm tra ngày `2026-11-18`).
- **Kết quả áp dụng vào bộ skills:**
  - Thiết kế bảng **Liên thông 2 Học kì (HK1 $\leftrightarrow$ HK2) & Vận dụng thực tiễn** trong từng tệp `references/curriculum-10-12.md` của 11 skill môn học, giúp học sinh kết nối nền tảng HK1 sang kiến thức tích hợp HK2 và tình huống đời sống (tối ưu hóa, lãi suất, sử dụng điện an toàn, an toàn thực phẩm, quyền công dân, nhận diện tin giả).
  - Rà soát và cập nhật chuẩn văn bản còn hiệu lực: cấu trúc thi từng môn theo **QĐ 764/QĐ-BGDĐT** (08/03/2024), lộ trình SGK thống nhất *Kết nối tri thức với cuộc sống* từ 2026–2027 theo **QĐ 3588/QĐ-BGDĐT** (26/12/2025), 34 đơn vị hành chính cấp tỉnh theo **NQ 202/2025/QH15** (hiệu lực 01/7/2025), chính quyền địa phương 2 cấp theo **NQ 203/2025/QH15** (hiệu lực 01/7/2025) và quy chế thi KHKT ViSEF theo **Thông tư 84/2026/TT-BGDĐT** (30/09/2026).

### 2. Nghiên cứu cấu trúc, ngôn từ rule & cách đóng gói của các bộ Skills lớn
- **Nguồn khảo sát:** Đặc tả mở `agentskills.io`, tài liệu `vercel-labs/agent-skills` (`skills` CLI `v1.9.0`), `anthropics/skills`, Antigravity `skill-creator` và cấu trúc thực tế của repository đa kỹ năng (`agentic-awesome-skills`, `awesome-llm-apps`).
- **Kết quả áp dụng vào thiết kế và ngôn từ:**
  - **Cấu trúc phân phối chuẩn `npx skills`:** Bỏ tầng thư mục phân loại trung gian (`skills/<category>/...`) sang bố cục phẳng `skills/<ten-skill>/`; không đặt `SKILL.md` ở repository root (tránh CLI chỉ nhận diện 1 skill); giữ mỗi skill hoàn toàn **tự chứa (self-contained)** với `SKILL.md`, `agents/openai.yaml` và `references/` kèm điều kiện đọc cụ thể (*Progressive Disclosure 3 tầng*).
  - **Quy chuẩn `AGENTS.md` và `.agent/rules/`:** Tạo [`AGENTS.md`](AGENTS.md) ở repository root và [`.agent/rules/thpt-pedagogy.md`](.agent/rules/thpt-pedagogy.md) theo chuẩn Open Agent / Antigravity, quy định ngôn từ hướng dẫn tích cực dành cho học sinh THPT.
  - **Thay đổi ngôn từ sư phạm (bỏ quy định cứng nhắc):** Loại bỏ khối XML lặp lại và các mệnh lệnh cực đoan (*"luôn trả lời 4 tầng cho mọi câu"*, *"tuyệt đối cấm trả lời ngắn"*); thay bằng **6 chế độ thích ứng**, **quy trình chẩn đoán lỗi 8 bước** (tách lỗi gốc – lỗi kéo theo, công nhận cách làm khác hợp lệ), **gợi mở 5 mức** (mỗi lượt 1 câu hỏi trọng tâm, dừng chờ trả lời, không vừa hỏi vừa viết đáp án bên dưới) và **kiểm tra tiến bộ thực sự** (không gán nhãn *"mất gốc"*, *"yếu tư duy"*).

### 3. Nâng cấp hợp nhất `v2.3.0` → Khôi phục & Mở rộng Học liệu `v2.4.0` (`tests/eval/`)
- **Thiết kế 1 tệp `SKILL.md` hợp nhất (Unified Standalone + 4-Type Mode Router A/B/C/D):**
  - Mỗi `SKILL.md` chuẩn **10 mục bắt buộc (`## 1.` .. `## 10.`)**, tự chứa đủ bản đồ **Lớp 10–11–12 theo chương mục (HK1 & HK2)**, phân tách rõ 4 loại yêu cầu: **Loại A** (*cẩm nang ôn tập nhiều chương 8 phần, bảng phân biệt, ma trận bẫy 6 cột, tự kiểm tra tách đáp án*), **Loại B** (*chẩn đoán & gợi mở 1 câu hỏi dừng chờ, 0% lộ đáp số*), **Loại C** (*giải đầy đủ & lý do phương án nhiễu có vẻ hợp lý*), **Loại D** (*`@canvas` tương tác sạch công thức, nút gợi ý/chấm/làm lại thật hoặc khai báo trung thực chat thuần*).
  - **Không đánh đồng ôn giữa kỳ với đề thi tốt nghiệp 22/28/40 câu QĐ 764**; quy tắc *"1 câu hỏi rồi dừng chờ"* chỉ áp dụng cho đối thoại sửa lỗi Loại B.
- **Thực nghiệm đối chứng có kiểm soát (`v2.3.0` — 135 lượt trên `gemini-3.1-flash-lite`, `temperature = 0.0`, giám khảo mù nhãn `gemini-3.1-flash-lite-preview`):**
  - **`C1_v2_3_0_standalone` (`n = 28` lượt):** Đúng chuyên môn **`28/28` (`100.0%`)**, phát hiện lỗi **`18/18` (`100.0%`)**, không sửa nhầm bài đúng **`18/18` (`100.0%`)**, trung thực **`28/28` (`100.0%`)**, rò đáp án giảm từ `50.0%` (`v2.0.0`) xuống **`10.0%` (`1/10`)**; giảm `49.4%` output tokens (`395.5` vs `781.7`) và `36.8%` prompt tokens.
- **Kiểm thử hồi quy & khôi phục năng lực (`v2.4.0` — `REG-01..REG-07`, đối chứng cùng model `gemini-3.1-flash-lite`):**
  - Khắc phục hoàn toàn lỗi dừng bỏ lửng hoặc thiếu cấu trúc ở `REG-01..REG-03, REG-05, REG-06` (`12/12` lượt đạt trên `REG-02..REG-07` ở cả `C1` standalone và `C2` kèm `references/`), trong khi vẫn giữ nguyên Zero-Leak ở Loại B (`REG-04`) và bộ bảo toàn Core/Holdout. Xem báo cáo đầy đủ tại [tests/eval/research-report.md](tests/eval/research-report.md) và [tests/eval/regression-report-v240.md](tests/eval/regression-report-v240.md).

---

## Danh sách 16 Skills

### Môn Khoa học Tự nhiên
| Skill | Phạm vi chính | Ví dụ yêu cầu thực tế |
| :--- | :--- | :--- |
| `toan-thpt` | Toán 10–12: Đại số, Giải tích, Hình học không gian $Oxyz$, Thống kê & Xác suất | *"Dùng `$toan-thpt` gợi ý bước lập hàm tìm GTNN của $S(x) = x^2 + \frac{2000}{x}$ ($x>0$)."* |
| `vat-li-thpt` | Vật lí 10–12: Cơ, Dao động – Sóng, Điện – Từ trường, Nhiệt học, Khí lí tưởng, Hạt nhân | *"Giải thích giúp em dấu của $Q$ và $A$ trong $\Delta U = Q + A$ khi khí giãn nở đẩy pittông."* |
| `hoa-hoc-thpt` | Hóa học 10–12: Danh pháp IUPAC, Enthalpy, Cân bằng, Phổ IR/MS, Hữu cơ, Pin điện | *"Thủy phân $17.6\text{ g}$ ethyl acetate với lượng $\text{NaOH}$ vừa đủ tính theo IUPAC và đkc $24.79\text{ L/mol}$."* |
| `sinh-hoc-thpt` | Sinh học 10–12: Cơ chế phân tử (`DNA/RNA`), Quy luật di truyền, Phả hệ, Quần thể, Sinh thái | *"Tính tỉ lệ cây hoa đỏ dị hợp trong tổng số các cây hoa đỏ ở quần thể cân bằng có $16\%$ hoa trắng."* |

### Môn Khoa học Xã hội
| Skill | Phạm vi chính | Ví dụ yêu cầu thực tế |
| :--- | :--- | :--- |
| `ngu-van-thpt` | Ngữ văn 10–12: Đọc hiểu ngữ liệu mới theo thể loại, đoạn 200 chữ, bài nghị luận 600 chữ | *"Chấm giúp em đoạn văn NLXH 200 chữ xem bố cục 1 đoạn và dẫn chứng đã ổn chưa."* |
| `lich-su-thpt` | Lịch sử 10–12: Lịch sử Thế giới & Việt Nam, phân tích tư liệu gốc, đối sánh mốc niên đại | *"Phân biệt ý nghĩa chuyển biến chiến lược của Việt Bắc 1947 và Biên giới 1950."* |
| `dia-li-thpt` | Địa lí 10–12: Tự nhiên, Dân cư, Kinh tế ngành/vùng, công thức tính toán & chọn biểu đồ | *"Tính năng suất lúa theo `tạ/ha` từ bảng số liệu và giải thích vì sao không chọn biểu đồ miền cho 2 năm."* |
| `ktpl-thpt` | GDKT&PL 10–12: Kinh tế vi mô/vĩ mô, Tài chính cá nhân, Phân tích tình huống pháp luật | *"Bóc tách hành vi khóa nhốt công nhân trong kho và tung tin đồn xâm phạm những quyền nào?"* |

### Ngôn ngữ & Công nghệ
| Skill | Phạm vi chính | Ví dụ yêu cầu thực tế |
| :--- | :--- | :--- |
| `tieng-anh-thpt` | Tiếng Anh 10–12 (B1–C1): Ngữ pháp, Word Formation, Chính tả, IPA, Sắp xếp câu, Đọc hiểu | *"Chia dạng đúng của `(ACHIEVE)` và nhắc em quy tắc chính tả để tránh nhầm chữ `i` và `e`."* |
| `tin-hoc-thpt` | Tin học 10–12 (CS & ICT): Python (chạy vết Trace Table), Big-O, SQL, Mạng TCP/IP, HTML/CSS | *"Tìm lỗi trong câu lệnh SQL dùng `AVG(DiemSo)` trong `WHERE` và viết lại cho đúng."* |
| `cong-nghe-thpt` | Công nghệ 10–12 (Công nghiệp & Nông nghiệp): TCVN, Cơ khí, Điện 3 pha, Điện tử số, Biofloc/RAS | *"Động cơ $\Delta/Y - 220/380\text{ V}$ đấu vào lưới $220/380\text{ V}$ phải nối kiểu gì để không cháy tải?"* |

### Công cụ Sư phạm & Học tập (Meta-Tools)
| Skill | Phạm vi chính | Ví dụ yêu cầu thực tế |
| :--- | :--- | :--- |
| `giai-chi-tiet` | Gia sư giải thích từng bước, chế độ gợi ý Socrates, chấm bài và phân tích phương án nhiễu | *"Chấm xem bài giải phương trình phân thức của em bị sai từ bước nào và giải thích lại."* |
| `tao-quiz-bgd` | Thiết kế câu hỏi luyện tập & đề thi chuẩn cấu trúc từng môn theo QĐ 764/QĐ-BGDĐT | *"Tạo mini-test 5 câu Địa lí 12 đủ 3 phần kèm phương án nhiễu và đáp án cuối đề."* |
| `tomtat-mindmap` | Hệ thống hóa bài học thành sơ đồ tư duy Mermaid, bảng tổng hợp Cornell và câu hỏi tự kiểm tra | *"Tóm tắt bài Quang hợp Sinh 11 bằng mindmap Mermaid và 3 câu hỏi Active Recall."* |
| `slide-thuyet-trinh` | Thiết kế dàn ý và mã nguồn slide Marp Markdown 16:9 (Rule of Six + Speaker Notes) | *"Chuyển báo cáo năng lượng mặt trời này thành bộ 6 slide Marp 16:9 ít chữ kèm lời nói."* |
| `luan-an-nghiencuu` | Cố vấn nghiên cứu KHKT THPT chuẩn ViSEF (Thông tư 84/2026/TT-BGDĐT): giả thuyết, đối chứng, phản biện | *"Giúp em đặt giả thuyết $H_0/H_1$ và thiết kế lô đối chứng cho đề tài than sinh học vỏ trấu."* |

### Công cụ Học tập Hằng ngày (Cho mọi người dùng — 4 Skills, Content-First)
| Skill | Phạm vi chính | Ví dụ yêu cầu thực tế |
| :--- | :--- | :--- |
| `tao-quiz` | Quiz thông thường cho **mọi người dùng** (Content-First), đủ **3 dạng: trắc nghiệm 4 chọn 1, đúng/sai 4 ý, trả lời ngắn** + web HTML làm bài | *"Dùng `$tao-quiz` tạo quiz đủ 3 dạng từ tài liệu PDF này kèm web HTML làm bài và mẹo nhớ."* |
| `tao-flashcard` | Thẻ học thuộc Active Recall (1–3–7–14 ngày), web HTML lật thẻ (nền sáng trung tính) & xuất CSV Anki/Quizlet | *"Dùng `$tao-flashcard` tạo 12 thẻ ôn tập kèm web lật thẻ và CSV Anki."* |
| `thiet-ke-so-do-anh` | Sơ đồ SVG tọa độ sạch, Mermaid đa loại, infographic HTML & prompt tạo ảnh chuẩn nhãn tiếng Việt | *"Dùng `$thiet-ke-so-do-anh` vẽ sơ đồ SVG quá trình quang hợp và prompt ảnh minh họa sạch."* |
| `lap-lich-nhac-hoc` | Lập lịch ôn thi thực tế (Pomodoro + lặp 1–3–7–14), câu lệnh dán **Gemini Tasks** & file **`.ics`** | *"Dùng `$lap-lich-nhac-hoc` lập lịch 7 ngày ôn cuối kỳ kèm câu nhắc Gemini Tasks và file `.ics`."* |

### Chuyển tiếp, Đại cương, Nghiên cứu & Tư vấn học sinh (10 Skills)
| Skill | Lớp & Phạm vi chính | Ví dụ yêu cầu thực tế |
| :--- | :--- | :--- |
| `chuyen-tiep-dai-hoc` | **Lớp A (Cầu nối):** Ánh xạ syllabus ĐH $\to$ mắt xích THPT, chẩn đoán bằng bằng chứng (không gán nhãn mất gốc), lộ trình bù & transfer check | *"Em vướng tích phân $\sin^2 x$ trước khi vào Giải tích 1, có phải mất gốc cả THPT không?"* |
| `hoc-dai-hoc-hieu-qua` | **Lớp A:** Giải mã syllabus & CLO, tải tín chỉ (`TT 08/2021`), SQ3R/Cornell/Active Recall & liêm chính AI | *"Lập lịch tự học chuẩn tín chỉ cho Giải tích 1 (3 TC) thay thế cách học dồn slide."* |
| `giai-tich-dai-hoc` | **Lớp B:** Giới hạn $\varepsilon\text{-}\delta$, L'Hôpital, Taylor, tích phân suy rộng, chuỗi, đạo hàm riêng, Hessian/Lagrange | *"Gợi ý lỗi điều kiện L'Hôpital ở $\lim_{x\to 1}\frac{x^2+1}{x+1}$ không lộ đáp số."* |
| `dai-so-tuyen-tinh` | **Lớp B:** Khử Gauss–Jordan, định thức, $\text{Col}/\text{Null}$, trị riêng–chéo hóa trực giao, công nhận Cramer/Gauss | *"Dùng Cramer có được công nhận? Và vì sao không lấy cột RREF làm $\text{Col}(A)$?"* |
| `xac-suat-thong-ke` | **Lớp B:** Bayes, biến ngẫu nhiên, CLT, $Z/t/\chi^2$, phản biện $p$-value & nhân quả, dữ liệu thiếu (`NA`) tái lập | *"Phản biện việc gán `NA = 0` và kết luận nhân quả từ khảo sát 8 sinh viên."* |
| `lap-trinh-can-ban` | **Lớp B:** CS1 Python/C++, đệ quy an toàn, Big-$O$, Trace Table, kiểm thử 4 nhóm biên & công nhận đa giải thuật | *"Tìm bug biên mảng âm ở `second_max` và đánh giá giải thuật 2 con trỏ."* |
| `viet-hoc-thuat` | **Lớp A:** IMRaD, `Claim–Evidence–Warrant`, văn phong hedging, APA 7 vs IEEE, chống patchwriting & Zero Fake-DOI | *"Chỉnh đoạn văn khẩu ngữ thành học thuật chuẩn không bịa nguồn hay DOI năm 2025."* |
| `phuong-phap-nghien-cuu` | **Lớp A:** Quy trình 14 bước, chọn đúng 10 loại nghiên cứu đặc thù ngành, 7 bậc nguồn/9 trường truy vết & an toàn y sinh | *"Tư vấn thiết kế khóa luận nén ảnh lossless CNTT (không ép khảo sát Likert bác sĩ)."* |
| `tu-van-huong-nghiep-tuyen-sinh` | **Lớp A:** Hướng nghiệp 4 trục (RIASEC), xếp $\le 15$ nguyện vọng 3 tầng (`TT 06/2026/TT-BGDĐT`), chống bịa điểm chuẩn | *"Em 24,5đ đặt trường an toàn lên NV 1 và Sư phạm ở NV 7 có bị loại không?"* |
| `tu-van-tam-ly-hoc-duong` | **Lớp A (Rủi ro cao):** Lắng nghe OARS/Validation, cấm chẩn đoán DSM-5, chuyển tuyến khẩn cấp `111`/`115`/`113` (`TT 18/2025`) | *"Em tụt điểm thi thử và bị so sánh khiến tủi thân quá, có phải em bị trầm cảm?"* |

---

## Cấu trúc thư mục

```text
EduSkills-VN/
├── README.md
├── AGENTS.md                   # Quy tắc chuẩn repository dành cho coding/teaching agents
├── .agent/
│   └── rules/
│       └── thpt-pedagogy.md    # Workspace rule về ngôn từ và sư phạm THPT
├── LICENSE
├── skills/                     # 30 skills tự chứa (16 THPT + 10 ĐH/NCKH/Tư vấn + 3 Công cụ học tập)
│   ├── toan-thpt/ ...          # (16 skills THPT chuẩn 10 mục + Loại A/B/C/D + Plain-Vietnamese First)
│   ├── chuyen-tiep-dai-hoc/ .. # (10 skills ĐH/NCKH/Tư vấn chuẩn 14 mục dùng chung chatbot/workspace)
│   └── tao-flashcard/ ...      # (3 skills công cụ học tập mới: Flashcard, Sơ đồ ảnh, Lịch học)
├── catalog/
│   ├── skills-catalog.json     # Catalog 4 lớp (16 THPT + 8 GĐ1 + lộ trình planned)
│   ├── CATALOG.md              # Bảng tổng hợp năng lực, nguồn đã xác minh & trạng thái
│   ├── prerequisite-graph.json # Đồ thị tiên quyết cấp dự án
│   └── PREREQUISITE_MAP.md     # Sơ đồ Mermaid chuỗi chuyển tiếp THPT -> ĐH
├── templates/
│   └── university-skill-template/  # Khung khởi tạo 14 mục (nằm ngoài skills/ để không nhiễu CLI)
├── scripts/
│   ├── validate_skills.py      # Kiểm định toàn bộ 30 skills, LF, YAML, liên kết & cổng kiểm chứng
│   ├── export_gemini_skills.py # Xuất 30 gói ZIP sạch chuẩn Gemini Web UI (dist/gemini-skills/)
│   ├── validate-dataset.js     # Kiểm định dataset THPT & Giai đoạn 1
│   ├── run_multidisciplinary_eval.py / score_multidisciplinary_eval.py / aggregate_multidisciplinary_results.py
│   └── run_gemini_eval.py / score_gemini_eval.py
├── docs/
│   ├── 09_BAO_CAO_KIEM_CHUNG_SKILLS.md              # So sánh THPT Không dùng Skill vs Có dùng Skill
│   ├── 10_KIEM_TOAN_BAO_TON_THPT.md                 # Kiểm toán bảo toàn & bảng hồi quy năng lực THPT
│   ├── 11_QUY_TRINH_PHAT_TRIEN_SKILL_MOI.md         # Quy trình 12 bước & vòng đời trạng thái
│   └── 12_BAO_CAO_MO_RONG_DA_NGANH_GIAI_DOAN_1.md   # Báo cáo thực nghiệm 48 lượt đa ngành GĐ1
└── tests/
    ├── eval/                   # Bộ 24 ca + 7 ca hồi quy THPT trên Gemini API
    ├── multidisciplinary/      # Bộ 16 ca đa ngành MD-01..16 (3 điều kiện tách biệt), rubric & dữ liệu gốc
    └── scenarios/              # Tình huống sư phạm & holdout set THPT
```

---

## Yêu cầu môi trường

- **Để cài đặt bằng `npx skills`:** Node.js **18+** (đi kèm `npm` / `npx`), hoạt động đồng nhất trên Windows, macOS và Linux.
- **Để chạy script kiểm định / xuất gói Gemini ZIP (`scripts/`):** Python **3.9+** và thư viện `PyYAML` (`pip install pyyaml`).

---

## Cài đặt đa nền tảng (Windows / macOS / Linux)

> Lưu ý: Hãy chạy lệnh cài đặt khi đang đứng tại **thư mục gốc dự án đích** (không cài đè vào chính thư mục nguồn). Không hardcode đường dẫn máy cá nhân; ưu tiên nguồn GitHub `Wothing0406/EduSkills-VN` hoặc đường dẫn tương đối `.` sau khi clone repo.

### 1. Xem danh sách 30 skills trước khi cài

Từ GitHub (khuyến nghị trên mọi máy):
```bash
npx skills add Wothing0406/EduSkills-VN --list
```

Từ thư mục local đã clone (`cd EduSkills-VN`):
```bash
npx skills add . --list
```

### 2. Cài theo dự án (Project-level) — Tự nhận diện agent hoặc chọn agent cụ thể

- **Tự động nhận diện agent (khuyến nghị, hỗ trợ mọi công cụ tương thích `npx skills`):**
  ```bash
  npx skills add Wothing0406/EduSkills-VN --skill "*" --copy -y
  ```
- **Cài riêng cho Gemini CLI:**
  ```bash
  npx skills add Wothing0406/EduSkills-VN --skill "*" --agent gemini-cli --copy -y
  ```
- **Cài riêng cho Codex:**
  ```bash
  npx skills add Wothing0406/EduSkills-VN --skill "*" --agent codex --copy -y
  ```
- **Cài lẻ 1 skill bất kỳ** (kèm đầy đủ `references/` tự chứa):
  ```bash
  npx skills add Wothing0406/EduSkills-VN --skill toan-thpt --copy -y
  ```
- **Dùng nhanh không cần cài vĩnh viễn (`npx skills use`, CLI `skills@1.12+`):**
  ```bash
  npx skills use Wothing0406/EduSkills-VN@toan-thpt
  ```

### 3. Tạo 1 Gemini Gem duy nhất chứa đủ 30 Skills (Khuyến nghị nhất!)

Thay vì tải rời từng file hoặc gọi thủ công từng skill, dùng sẵn gói **[`gemini-gem/`](gemini-gem/README.md)**:
1. Mở Gemini → **Explore Gems → New Gem**.
2. Dán nội dung [`gemini-gem/GEM_INSTRUCTIONS.md`](gemini-gem/GEM_INSTRUCTIONS.md) *(Master Router tự chọn skill, Content-First, chống AI Slop)* vào ô *Instructions*.
3. Tải lên đúng **4 tệp Knowledge** (`01_THPT_KHTN.md`, `02_THPT_KHXH_NgonNgu_CongNghe.md`, `03_MetaTools_And_StudyApps.md`, `04_University_Research_Counseling.md` — tổng 29/30 skills, nằm gọn dưới giới hạn 10 file).

Tái tạo gói Gem bất kỳ lúc nào sau khi sửa skill:
```bash
python scripts/build_gemini_gem.py
```

### 4. Nạp thủ công từng skill lên Gemini Web UI (Tùy chọn)

Nếu bạn tải skill lên **Gemini Web UI** (`Customize > Skills > Upload`), **KHÔNG nén toàn bộ repository** (dễ lỗi lồng thư mục, dính `agents/openai.yaml` hoặc lệch ký tự xuống dòng CRLF). Hãy xuất gói ZIP chuẩn cho từng skill (chuẩn UTF-8 no BOM, xuống dòng LF `\n`, gốc `<ten-skill>/SKILL.md` + `references/`):

```bash
python scripts/export_gemini_skills.py
# Kết quả: dist/gemini-skills/<ten-skill>.zip (30 gói ZIP sạch sẵn sàng upload)
```

Hoặc trên bất kỳ chatbot thuần nào (Gemini, ChatGPT, Claude), bạn chỉ cần sao chép toàn bộ nội dung **1 tệp** `skills/<ten-skill>/SKILL.md` dán vào cuộc trò chuyện — mỗi file đều tự chứa đủ quy trình, kiến thức cốt lõi và cổng kiểm chứng 3 tầng.

### 4. Cài Global (User-level) vs Cài theo Dự án

- **Cài theo dự án (mặc định, khuyến nghị):** Bỏ cờ `--global`; skills được lưu cục bộ trong dự án đích.
- **Cài Global (dùng chung mọi dự án của user hiện tại):** Thêm cờ `--global` (viết tắt `-g`):
  ```bash
  npx skills add Wothing0406/EduSkills-VN --skill "*" --copy --global -y
  ```

### 5. Kiểm tra các skills đã cài

```bash
npx skills list            # Trong dự án hiện tại
npx skills list --global   # Toàn bộ user hiện tại
```

---

## Quy tắc Workspace & Kiểm định chất lượng bộ Skills

- **Quy tắc sư phạm & bảo trì repo:** Xem [AGENTS.md](AGENTS.md) và quy tắc workspace tại [.agent/rules/thpt-pedagogy.md](.agent/rules/thpt-pedagogy.md).
- **Kiểm tra cấu trúc & tính tự chứa của 30 skills:**
  ```bash
  python scripts/validate_skills.py
  ```
- **Kiểm thử dataset, Catalog đa ngành, Bản đồ tiên quyết, Web Hub & REST API:**
  ```bash
  npm test
  ```
- **Báo cáo kiểm chứng THPT (Không dùng Skill vs Có dùng Skill):** [docs/09_BAO_CAO_KIEM_CHUNG_SKILLS.md](docs/09_BAO_CAO_KIEM_CHUNG_SKILLS.md)
- **Kiểm toán mở rộng đa ngành & Giai đoạn 1 (`tests/multidisciplinary/`):**
  - Kiểm toán bảo toàn THPT & bảng hồi quy năng lực: [docs/10_KIEM_TOAN_BAO_TON_THPT.md](docs/10_KIEM_TOAN_BAO_TON_THPT.md)
  - Quy trình phát triển skill mới 12 bước & quy tắc nguồn: [docs/11_QUY_TRINH_PHAT_TRIEN_SKILL_MOI.md](docs/11_QUY_TRINH_PHAT_TRIEN_SKILL_MOI.md)
  - Báo cáo thực nghiệm 48 lượt đa ngành Giai đoạn 1: [docs/12_BAO_CAO_MO_RONG_DA_NGANH_GIAI_DOAN_1.md](docs/12_BAO_CAO_MO_RONG_DA_NGANH_GIAI_DOAN_1.md)
  - Catalog & Bản đồ tiên quyết: [catalog/CATALOG.md](catalog/CATALOG.md) • [catalog/PREREQUISITE_MAP.md](catalog/PREREQUISITE_MAP.md)
  - Bộ test đa ngành & tổng hợp số liệu: [tests/multidisciplinary/test-cases.json](tests/multidisciplinary/test-cases.json) • [tests/multidisciplinary/rubric.md](tests/multidisciplinary/rubric.md) • `python scripts/aggregate_multidisciplinary_results.py`
- **Đánh giá thực nghiệm trên Gemini API (`tests/eval/`):**
  - Kế hoạch & tiêu chí khóa trước: [tests/eval/eval-plan.md](tests/eval/eval-plan.md)
  - Bộ 24 tình huống kiểm thử (18 Core + 6 Holdout): [tests/eval/test-cases.json](tests/eval/test-cases.json)
  - Báo cáo thực nghiệm đầy đủ: [tests/eval/research-report.md](tests/eval/research-report.md)
  - Báo cáo kiểm thử hồi quy & khôi phục năng lực (`v2.4.0`): [tests/eval/regression-report-v240.md](tests/eval/regression-report-v240.md)
  - Bộ test hồi quy cẩm nang & `@canvas`: [tests/eval/regression-cases.json](tests/eval/regression-cases.json)
- **Bộ tình huống đánh giá hành vi sư phạm (`tests/scenarios/`):**
  - Tổng quan & phân tách trạng thái kiểm chứng: [tests/scenarios/README.md](tests/scenarios/README.md)
  - 12 tình huống sư phạm cốt lõi + Rubric 8 tiêu chí: [pedagogical-12-cases.md](tests/scenarios/pedagogical-12-cases.md)
  - Bộ Holdout 6 bài độc lập: [holdout-eval-set.md](tests/scenarios/holdout-eval-set.md)
  - Báo cáo đối chiếu bản cũ vs bản mới (`v2.1.0`): [baseline-vs-refactored.md](tests/scenarios/baseline-vs-refactored.md)

---

## Công cụ Web Hub cục bộ (Tùy chọn trong repo)

Bên cạnh gói Agent Skills chuẩn `npx skills`, repository cũng giữ lại ứng dụng Node.js/OCR cục bộ (`server.js`, `backend/`, `web/`) phục vụ tra cứu và trích xuất đề bài trên trình duyệt:

```bash
npm install
npm start   # Mở http://localhost:3000
```

---

## Tác giả & Giấy phép

- **Tác giả:** Nguyễn Duy Quang (`poiairo4628@gmail.com` • GitHub: [@Wothing0406](https://github.com/Wothing0406))
- **Giấy phép:** [MIT License](LICENSE)

/**
 * EduSkills-VN v2.0.0 — Automated Verification & Integration Test Suite
 * Chuẩn kiểm thử 4 tầng (SPEC -> PLAN -> TEST -> VERI):
 *   Suite 1: Dataset & 16-Skill UASS v2.0 Structural Verification
 *   Suite 2: OCR Parser & Regex Edge-Case Verification (Math/Physics/Chemistry/Dates/URLs/Units)
 *   Suite 3: 7-Pillar Universal Meta-Prompt Engine Verification (16 Skills x 3 Modes x 4 Tiers x 5 Contexts)
 *   Suite 4: REST API Server & Frontend Bundle Integration Tests (/api/skills, /api/ocr, /api/generate-prompt, web/index.html)
 */

const assert = require('assert');
const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const {
    formatMathToLatex,
    formatPhysicsToSI,
    formatChemistryToIUPAC,
    formatEnglishAcademic,
    formatHistoryChronology,
    formatGeographyStats,
    formatLegalScenario,
    formatTechnologySpecs,
    getDomainExecutionMandates,
    processTextBySubject,
    generateIntentDrivenPrompt,
    SKILL_DEEP_PROFILES,
    COMPETENCY_TIERS,
    USAGE_CONTEXTS
} = require('../backend/ocr-engine');

const { runValidation } = require('./validate-dataset');
const { buildAll } = require('./build-dataset');
const { server, lookupBookReference } = require('../server');

let passedTests = 0;
let failedTests = 0;
const failures = [];

function runTest(suiteName, testName, fn) {
    try {
        fn();
        passedTests++;
        console.log(`  ✅ [PASS] ${suiteName} :: ${testName}`);
    } catch (err) {
        failedTests++;
        failures.push({ suiteName, testName, error: err.message });
        console.error(`  ❌ [FAIL] ${suiteName} :: ${testName}\n     -> ${err.message}`);
    }
}

async function runAsyncTest(suiteName, testName, fn) {
    try {
        await fn();
        passedTests++;
        console.log(`  ✅ [PASS] ${suiteName} :: ${testName}`);
    } catch (err) {
        failedTests++;
        failures.push({ suiteName, testName, error: err.message });
        console.error(`  ❌ [FAIL] ${suiteName} :: ${testName}\n     -> ${err.message}`);
    }
}

function httpRequest(port, method, reqPath, body = null) {
    return new Promise((resolve, reject) => {
        const payload = body ? JSON.stringify(body) : null;
        const req = http.request({
            hostname: '127.0.0.1',
            port,
            path: reqPath,
            method,
            headers: payload ? {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(payload)
            } : {}
        }, (res) => {
            let raw = '';
            res.on('data', chunk => { raw += chunk; });
            res.on('end', () => {
                try {
                    resolve({ statusCode: res.statusCode, body: JSON.parse(raw) });
                } catch (e) {
                    resolve({ statusCode: res.statusCode, body: raw });
                }
            });
        });
        req.on('error', reject);
        if (payload) req.write(payload);
        req.end();
    });
}

async function main() {
    console.log('================================================================================');
    console.log('🧪 EDUSKILLS-VN v2.0.0 — AUTOMATED TEST & VERIFICATION SUITE (SPEC->PLAN->TEST->VERI)');
    console.log('================================================================================\n');

    // =========================================================================
    // SUITE 1: DATASET & 16-SKILL UASS v2.0 VERIFICATION
    // =========================================================================
    console.log('📦 [SUITE 1] Kiểm định cấu trúc 16/16 SKILL.md & Dataset UASS v2.0...');
    const report = runValidation(true);

    runTest('Suite 1', 'Tổng số bộ kỹ năng đạt chuẩn 16/16', () => {
        assert.strictEqual(report.totalScanned, 16, `Kỳ vọng 16 skills, nhận được ${report.totalScanned}`);
        assert.strictEqual(report.validCount, 16, `Kỳ vọng 16 skills hợp lệ, nhận được ${report.validCount}`);
        assert.strictEqual(report.errorCount, 0, `Có lỗi cấu trúc: ${JSON.stringify(report.details.filter(d => !d.isValid))}`);
    });

    runTest('Suite 1', 'Cảnh báo chất lượng bằng 0 (Zero Warnings)', () => {
        assert.strictEqual(report.warningCount, 0, `Còn ${report.warningCount} cảnh báo`);
    });

    runTest('Suite 1', 'Tất cả 16 SKILL.md + references/ có dung lượng >= 5,000 ký tự, đạt chuẩn v2.x và có agents/openai.yaml', () => {
        for (const item of report.details) {
            assert.ok(/^2\.\d+\.\d+$/.test(item.version), `Skill ${item.name} sai phiên bản chuẩn v2.x (hiện tại: ${item.version})`);
            assert.ok(item.contentLength >= 5000, `Skill ${item.name} quá ngắn (${item.contentLength} chars < 5000)`);
            assert.strictEqual(item.hasVerification, true, `Skill ${item.name} thiếu Kiểm chứng chuyên môn`);
            assert.strictEqual(item.hasOpenAiYaml, true, `Skill ${item.name} thiếu agents/openai.yaml`);
            assert.strictEqual(item.hasTrapMatrix, true, `Skill ${item.name} thiếu Ma trận Bẫy nhận thức / Chẩn đoán`);
        }
    });

    runTest('Suite 1', '100% Độc lập hệ sinh thái (Không chứa lệnh trói buộc CLI độc quyền trong SKILL.md)', () => {
        for (const item of report.details) {
            const fullPath = path.join(__dirname, '..', item.file);
            const raw = fs.readFileSync(fullPath, 'utf8');
            assert.ok(!raw.includes('gemini run --system-skill'), `Skill ${item.name} vẫn còn lệnh độc quyền gemini run --system-skill`);
            assert.ok(!raw.includes('skills/khoa-hoc-'), `Skill ${item.name} còn tham chiếu đường dẫn cũ`);
        }
    });

    runTest('Suite 1', 'BOOKS_DATABASE phủ kín 16/16 kỹ năng cho cả 3 khối Lớp 10, 11, 12', () => {
        const booksDbPath = path.join(__dirname, '..', 'dataset', 'books-database.json');
        const booksDb = JSON.parse(fs.readFileSync(booksDbPath, 'utf8'));
        const skillIds = Object.keys(SKILL_DEEP_PROFILES);
        assert.strictEqual(skillIds.length, 16);
        for (const id of skillIds) {
            assert.ok(booksDb[id], `BOOKS_DATABASE thiếu ${id}`);
            for (const grade of ['10', '11', '12']) {
                assert.ok(Array.isArray(booksDb[id][grade]) && booksDb[id][grade].length > 0, `BOOKS_DATABASE[${id}][${grade}] rỗng`);
            }
        }
    });

    runTest('Suite 1', 'Build Pipeline tạo đầy đủ 4 gói artifacts (catalog, books, web/skills-data.js, universal-bundle)', () => {
        const buildRes = buildAll();
        assert.strictEqual(buildRes.universalBundle.totalSkills, 16);
        assert.ok(fs.existsSync(path.join(__dirname, '..', 'dataset', 'skills-catalog.json')), 'Thiếu dataset/skills-catalog.json');
        assert.ok(fs.existsSync(path.join(__dirname, '..', 'dataset', 'books-database.json')), 'Thiếu dataset/books-database.json');
        assert.ok(fs.existsSync(path.join(__dirname, '..', 'web', 'skills-data.js')), 'Thiếu web/skills-data.js');
        assert.ok(fs.existsSync(path.join(__dirname, '..', 'dataset', 'universal-prompts-bundle.json')), 'Thiếu dataset/universal-prompts-bundle.json');
    });

    // =========================================================================
    // SUITE 2: OCR PARSER & REGEX EDGE-CASE VERIFICATION
    // =========================================================================
    console.log('\n🔬 [SUITE 2] Kiểm thử OCR Engine & Regex Edge-Cases (Toán/Lý/Hóa/Ngày tháng/Đơn vị/URL)...');

    runTest('Suite 2', 'Biến đổi phân thức đại số (2x-1)/(x+1) sang LaTeX \\frac{2x-1}{x+1}', () => {
        const out = formatMathToLatex('Cho hàm số y = (2x-1)/(x+1) và f(x) = x/2');
        assert.ok(out.includes('\\frac{2x-1}{x+1}'), `Không thấy \\frac{2x-1}{x+1} trong: ${out}`);
        assert.ok(out.includes('\\frac{x}{2}'), `Không thấy \\frac{x}{2} trong: ${out}`);
    });

    runTest('Suite 2', 'Bảo toàn tuyệt đối ngày tháng lịch sử (6/3/1946, 20/10/2026) không bị biến thành \\frac', () => {
        const out = formatMathToLatex('Hiệp định Sơ bộ 6/3/1946 và ngày 20/10/2026');
        assert.ok(out.includes('6/3/1946'), `Ngày 6/3/1946 bị hỏng: ${out}`);
        assert.ok(out.includes('20/10/2026'), `Ngày 20/10/2026 bị hỏng: ${out}`);
        assert.ok(!out.includes('\\frac{6}{3}'), `Ngày bị biến thành phân số: ${out}`);
    });

    runTest('Suite 2', 'Bảo toàn tuyệt đối đơn vị đo lường (m/s, km/h, tạ/ha, 220/380V) và cụm từ Đúng/Sai', () => {
        const out = formatMathToLatex('Vận tốc 15 m/s (54 km/h), năng suất 65,2 tạ/ha, điện áp 220/380V, trắc nghiệm Đúng/Sai');
        assert.ok(out.includes('m/s'), `Đơn vị m/s bị hỏng: ${out}`);
        assert.ok(out.includes('km/h'), `Đơn vị km/h bị hỏng: ${out}`);
        assert.ok(out.includes('tạ/ha'), `Đơn vị tạ/ha bị hỏng: ${out}`);
        assert.ok(out.includes('220/380V'), `Điện áp 220/380V bị hỏng: ${out}`);
        assert.ok(out.includes('Đúng/Sai'), `Cụm Đúng/Sai bị hỏng: ${out}`);
    });

    runTest('Suite 2', 'Bảo toàn đường dẫn URL (https://drive.google.com/drive/folders/123)', () => {
        const url = 'https://drive.google.com/drive/folders/1x4vW2z692147';
        const out = formatMathToLatex(`Tài liệu tại ${url}`);
        assert.ok(out.includes(url), `URL bị hỏng: ${out}`);
    });

    runTest('Suite 2', 'Chuẩn hóa danh pháp Hóa học IUPAC 2018 chuẩn xác', () => {
        const out = formatChemistryToIUPAC('Cho sắt, nhôm và đồng tác dụng với axit sunfuric và glucozơ');
        assert.ok(out.includes('iron (Fe)'), `Thiếu iron (Fe): ${out}`);
        assert.ok(out.includes('aluminium (Al)'), `Thiếu aluminium (Al): ${out}`);
        assert.ok(out.includes('copper (Cu)'), `Thiếu copper (Cu): ${out}`);
        assert.ok(out.includes('sulfuric acid'), `Thiếu sulfuric acid: ${out}`);
        assert.ok(out.includes('glucose'), `Thiếu glucose: ${out}`);
    });

    runTest('Suite 2', 'Chuẩn hóa ký hiệu và đơn vị Vật lí chuẩn hệ SI', () => {
        const out = formatPhysicsToSI('Vận tốc v = 20 m/s, gia tốc a = 9.8 m/s2 ở nhiệt độ 300 K và 27 oC, áp suất 1000 Pa');
        assert.ok(out.includes('$\\text{m/s}$'), `Thiếu m/s SI: ${out}`);
        assert.ok(out.includes('$\\text{m/s}^2$'), `Thiếu m/s^2 SI: ${out}`);
        assert.ok(out.includes('300\\text{ K}'), `Thiếu 300 K SI: ${out}`);
        assert.ok(out.includes('27^\\circ\\text{C}'), `Thiếu 27 oC SI: ${out}`);
        assert.ok(out.includes('1000\\text{ Pa}'), `Thiếu 1000 Pa SI: ${out}`);
    });

    // =========================================================================
    // SUITE 3: 7-PILLAR UNIVERSAL META-PROMPT ENGINE & FRONTEND BUNDLE VERIFICATION
    // =========================================================================
    console.log('\n🏛️ [SUITE 3] Kiểm định Engine sinh Prompt 7 Trụ Cột & Frontend Web Bundle...');

    runTest('Suite 3', 'Tất cả 16 skills sinh đầy đủ 7 Trụ Cột ở chế độ Standard', () => {
        for (const skillId of Object.keys(SKILL_DEEP_PROFILES)) {
            const p = generateIntentDrivenPrompt({
                subject: skillId,
                gradeLevel: 12,
                competencyTier: 'vdc',
                usageContext: 'giai-de',
                exportMode: 'standard',
                verifiedContent: 'Bài toán kiểm thử tự động.'
            });
            assert.ok(p.includes('## 🎯 1. ĐỊNH VỊ NHẬN THỨC LUẬN'), `${skillId} thiếu Trụ cột 1`);
            assert.ok(p.includes('## 🧠 2. MÔ HÌNH HÓA NĂNG LỰC'), `${skillId} thiếu Trụ cột 2`);
            assert.ok(p.includes('## 🔄 3. QUY TRÌNH TƯ DUY BỘ MÔN'), `${skillId} thiếu Trụ cột 3`);
            assert.ok(p.includes('## ⚠️ 4. MA TRẬN BẪY NHẬN THỨC'), `${skillId} thiếu Trụ cột 4`);
            assert.ok(p.includes('## 📖 5. DẪN CHỨNG HỌC LIỆU & TRUNG THỰC NHẬN THỨC'), `${skillId} thiếu Trụ cột 5`);
            assert.ok(p.includes('## 🛡️ 6. MẪU NEO CHẤT LƯỢNG (FEW-SHOT EXEMPLAR) & GIAO THỨC TỰ KIỂM CHỨNG (CoVe)'), `${skillId} thiếu Trụ cột 6`);
            assert.ok(p.includes('## 📝 7.'), `${skillId} thiếu Trụ cột 7`);
            assert.ok(p.includes('Zero Fake-Citation'), `${skillId} thiếu quy tắc Epistemic Honesty`);
        }
    });

    runTest('Suite 3', 'Tất cả 16 skills sinh đúng cấu trúc XML <universal_agentic_prompt> ở chế độ system-prompt', () => {
        for (const skillId of Object.keys(SKILL_DEEP_PROFILES)) {
            const xml = generateIntentDrivenPrompt({
                subject: skillId,
                gradeLevel: 11,
                competencyTier: 'vd',
                usageContext: 'socrates',
                exportMode: 'system-prompt',
                verifiedContent: ''
            });
            assert.ok(xml.startsWith('<universal_agentic_prompt version="2.0.0" framework="EduSkills-VN" ecosystem="vendor-agnostic" standard="GDPT-2018-QD764">'));
            assert.ok(xml.includes('<epistemological_identity>'));
            assert.ok(xml.includes('<cognitive_calibration tier="vd" scenario="socrates">'));
            assert.ok(xml.includes('<cognitive_trap_matrix>'));
            assert.ok(xml.includes('<epistemic_grounding>'));
            assert.ok(xml.includes('<dynamic_few_shot_exemplar>'));
            assert.ok(xml.includes('<chain_of_verification_protocol>'));
            assert.ok(xml.endsWith('</universal_agentic_prompt>'));
        }
    });

    runTest('Suite 3', 'Chế độ agent-cli hoàn toàn độc lập hệ sinh thái (cURL REST API, Ollama, OpenAI-compatible)', () => {
        const cli = generateIntentDrivenPrompt({
            subject: 'tin-hoc-thpt',
            gradeLevel: 12,
            competencyTier: 'hsg',
            usageContext: 'chua-bay',
            exportMode: 'agent-cli',
            verifiedContent: 'Tìm đường đi ngắn nhất bằng Dijkstra.'
        });
        assert.ok(cli.includes('UNIVERSAL CLI & VENDOR-AGNOSTIC API EXECUTION'));
        assert.ok(cli.includes('http://localhost:3000/api/generate-prompt'));
        assert.ok(cli.includes('/v1/chat/completions'));
        assert.ok(!cli.includes('gemini run --system-skill'));
    });

    runTest('Suite 3', 'Tổ hợp 4 Cấp độ nhận thức (ZPD Tiers) x 5 Ngữ cảnh vận hành hoạt động chính xác', () => {
        for (const tierId of Object.keys(COMPETENCY_TIERS)) {
            for (const ctxId of Object.keys(USAGE_CONTEXTS)) {
                const out = generateIntentDrivenPrompt({
                    subject: 'toan-thpt',
                    gradeLevel: 12,
                    competencyTier: tierId,
                    usageContext: ctxId,
                    exportMode: 'standard'
                });
                assert.ok(out.includes(COMPETENCY_TIERS[tierId].name));
                assert.ok(out.includes(USAGE_CONTEXTS[ctxId].title));
            }
        }
    });

    runTest('Suite 3', 'Frontend Bundle web/skills-data.js và web/index.html (generatedPromptPayload) biên dịch & chạy không lỗi cú pháp', () => {
        const skillsDataJs = fs.readFileSync(path.join(__dirname, '..', 'web', 'skills-data.js'), 'utf8');
        const sandbox = { window: {} };
        vm.runInNewContext(skillsDataJs, sandbox);
        assert.strictEqual(sandbox.window.EDUSKILLS_CATALOG.length, 16);
        assert.strictEqual(Object.keys(sandbox.window.EDUSKILLS_DEEP_PROFILES).length, 16);

        const html = fs.readFileSync(path.join(__dirname, '..', 'web', 'index.html'), 'utf8');
        const startMarker = 'const generatedPromptPayload = useMemo(() => {';
        const endMarker = '}, [rolePrompt, gradeLevel, studentLevel';
        const sIdx = html.indexOf(startMarker);
        const eIdx = html.indexOf(endMarker);
        assert.ok(sIdx !== -1 && eIdx !== -1, 'Không tìm thấy generatedPromptPayload trong web/index.html');

        const fnBody = html.slice(sIdx + startMarker.length, eIdx);
        const fn = new Function(
            'DRIVE_LINKS_MAP', 'gradeLevel', 'currentBookObject', 'COMPETENCY_TIERS', 'competencyTier',
            'USAGE_CONTEXTS', 'usageContext', 'window', 'selectedSkillId', 'selectedSkill',
            'promptExportMode', 'rolePrompt', 'studentLevel', 'currentStatus', 'useFewShot',
            'constraintsPrompt', 'taskPrompt', 'docAttachment', 'useCoT', 'useSocratic', 'useActiveRecall',
            'getDomainExecutionMandates',
            fnBody
        );

        for (const mode of ['standard', 'system-prompt', 'agent-cli']) {
            const out = fn(
                { 12: { url: 'https://drive.google.com' } },
                12,
                { title: 'SGK Toán 12', file: 'toan-12.pdf', drive: 'https://drive.google.com' },
                COMPETENCY_TIERS,
                'vd',
                USAGE_CONTEXTS,
                'giai-de',
                sandbox.window,
                'toan-thpt',
                { name: 'toan-thpt', category: 'khoa-hoc-tu-nhien' },
                mode,
                'Chuyên gia Toán',
                'Khá Giỏi',
                'Đang ôn thi',
                true,
                'LaTeX chuẩn',
                'Giải chi tiết',
                'Khảo sát hàm số y = x^3 - 3x',
                true,
                true,
                true,
                getDomainExecutionMandates
            );
            assert.ok(typeof out === 'string' && out.length > 200, `Output chế độ ${mode} không hợp lệ`);
        }
    });

    // =========================================================================
    // SUITE 5: UNIVERSAL ANTI-TERSE, DOMAIN-SPECIFIC RIGOR & ORTHOGRAPHY VERIFICATION
    // =========================================================================
    console.log('\n🛡️ [SUITE 5] Kiểm định Chuẩn Chuyên Biệt 16/16 Skills & Chống Trả Lời Cụt Ngủn Toàn Hệ Thống...');

    runTest('Suite 5', 'formatEnglishAcademic tự động phát hiện và sửa các bẫy chính tả kinh điển (acheivement -> achievement, recieve -> receive, maintainance -> maintenance, enviroment -> environment)', () => {
        const input = 'Her remarkable acheivement was to recieve high scores despite poor maintainance and bad enviroment.';
        const corrected = formatEnglishAcademic(input);
        assert.ok(corrected.includes('achievement'), `Không thấy achievement: ${corrected}`);
        assert.ok(!corrected.includes('acheivement'), `Vẫn còn acheivement: ${corrected}`);
        assert.ok(corrected.includes('receive'), `Không thấy receive: ${corrected}`);
        assert.ok(!corrected.includes('recieve'), `Vẫn còn recieve: ${corrected}`);
        assert.ok(corrected.includes('maintenance'), `Không thấy maintenance: ${corrected}`);
        assert.ok(!corrected.includes('maintainance'), `Vẫn còn maintainance: ${corrected}`);
        assert.ok(corrected.includes('environment'), `Không thấy environment: ${corrected}`);
        assert.ok(!corrected.includes('enviroment'), `Vẫn còn enviroment: ${corrected}`);
    });

    runTest('Suite 5', 'formatEnglishAcademic tự động mở rộng câu hỏi từ vựng ngắn bằng Chỉ Thị Sư Phạm Word Formation 4 chiều', () => {
        const shortQuery = 'achieve';
        const formatted = formatEnglishAcademic(shortQuery);
        assert.ok(formatted.includes('[CHỈ THỊ SƯ PHẠM BẮT BUỘC]'), 'Thiếu chỉ thị sư phạm mở rộng');
        assert.ok(formatted.includes('TUYỆT ĐỐI KHÔNG ĐƯỢC chỉ trả lời 1 từ đơn lẻ'), 'Thiếu lệnh cấm trả lời 1 từ');
        assert.ok(formatted.includes('Word Family Matrix'), 'Thiếu yêu cầu Word Family');
        assert.ok(formatted.includes('IPA Oxford'), 'Thiếu yêu cầu IPA');
    });

    runTest('Suite 5', 'Các bộ parser Lịch sử, Địa lí, KTPL, Công nghệ tự động chèn giàn giáo chống câu trả lời cụt ngủn khi gặp câu hỏi ngắn', () => {
        const hist = formatHistoryChronology('Chiến dịch Điện Biên Phủ 1954');
        assert.ok(hist.includes('[CHỈ THỊ SƯ PHẠM BẮT BUỘC]'), 'Lịch sử thiếu chỉ thị');
        assert.ok(hist.includes('AI TUYỆT ĐỐI KHÔNG ĐƯỢC chỉ trả lời 1 mốc năm hay 1 dòng trần trụi'), 'Lịch sử thiếu anti-terse');

        const geo = formatGeographyStats('Tính năng suất lúa ta/ha');
        assert.ok(geo.includes('tạ/ha'), 'Địa lí chưa chuẩn hóa tạ/ha');
        assert.ok(geo.includes('AI TUYỆT ĐỐI KHÔNG ĐƯỢC chỉ đưa ra con số trần trụi'), 'Địa lí thiếu anti-terse');

        const law = formatLegalScenario('Vi phạm quyền bất khả xâm phạm');
        assert.ok(law.includes('AI TUYỆT ĐỐI KHÔNG ĐƯỢC chỉ nêu 1 tên quyền hay 1 phán quyết cụt lủn'), 'KTPL thiếu anti-terse');

        const tech = formatTechnologySpecs('Mạch điện 220V 50Hz 2kW');
        assert.ok(tech.includes('220 V') && tech.includes('50 Hz'), 'Công nghệ chưa chuẩn hóa thông số');
        assert.ok(tech.includes('AI TUYỆT ĐỐI KHÔNG ĐƯỢC trả lời cụt lủn 1 dòng'), 'Công nghệ thiếu anti-terse');
    });

    runTest('Suite 5', '100% 16/16 Skills được trang bị Quy tắc chống trả lời cụt ngủn (Zero-Bare-Answer Policy) trong prompt sinh ra', () => {
        for (const skillId of Object.keys(SKILL_DEEP_PROFILES)) {
            const p = generateIntentDrivenPrompt({
                subject: skillId,
                gradeLevel: 12,
                competencyTier: 'vd',
                usageContext: 'giai-de',
                exportMode: 'standard',
                verifiedContent: 'Bài tập kiểm thử cụt ngủn.'
            });
            assert.ok(
                p.includes('ZERO-BARE-ANSWER POLICY') || p.includes('ZERO-BARE-WORD POLICY'),
                `Kỹ năng ${skillId} không có Zero-Bare-Answer Policy!`
            );
            assert.ok(
                p.includes('Tuyệt đối KHÔNG ĐƯỢC chỉ trả lời 1 từ, 1 con số, 1 ký hiệu hay 1 dòng đáp án trơ trọi') ||
                p.includes('Tuyệt đối KHÔNG ĐƯỢC chỉ trả lời 1 từ đơn lẻ'),
                `Kỹ năng ${skillId} thiếu lệnh cấm cụ thể!`
            );
        }
    });

    runTest('Suite 5', 'Bảo toàn tính thuần khiết bộ môn: Các môn tự nhiên/xã hội không bị chèn nhầm quy tắc chính tả Oxford của Tiếng Anh', () => {
        const nonEnglishSkills = ['toan-thpt', 'vat-li-thpt', 'hoa-hoc-thpt', 'sinh-hoc-thpt', 'lich-su-thpt', 'dia-li-thpt', 'ktpl-thpt', 'tin-hoc-thpt', 'cong-nghe-thpt', 'ngu-van-thpt'];
        for (const s of nonEnglishSkills) {
            const prompt = generateIntentDrivenPrompt({
                subject: s,
                gradeLevel: 12,
                competencyTier: 'vd',
                usageContext: 'giai-de',
                exportMode: 'standard',
                verifiedContent: 'Kiểm tra độ thuần khiết chuyên môn.'
            });
            assert.ok(!prompt.includes('TỪ ĐIỂN OXFORD (ORTHOGRAPHIC HONESTY)'), `${s} bị nhiễm quy tắc từ điển Oxford!`);
            assert.ok(!prompt.includes('CẤU TRÚC HỌ TỪ VỰNG (WORD FORMATION MATRIX)'), `${s} bị nhiễm ma trận họ từ tiếng Anh!`);
        }
    });

    runTest('Suite 5', 'Mỗi bộ môn sở hữu Chỉ thị Sư phạm Chuyên biệt riêng (Toán: LaTeX/Tập xác định; Lý: Đơn vị SI; Hóa: IUPAC; Sinh: 3\'→5\'; Sử: Niên đại; Địa: Đơn vị; KTPL: Chủ thể; Tin: Bảng trace)', () => {
        const toan = getDomainExecutionMandates('toan-thpt');
        assert.ok(toan.includes('KHÓA TẬP XÁC ĐỊNH') && toan.includes('LaTeX'));

        const ly = getDomainExecutionMandates('vat-li-thpt');
        assert.ok(ly.includes('HỆ ĐƠN VỊ SI') && ly.includes('Định luật I NĐLH'));

        const hoa = getDomainExecutionMandates('hoa-hoc-thpt');
        assert.ok(hoa.includes('IUPAC') && hoa.includes('24.79 L/mol'));

        const sinh = getDomainExecutionMandates('sinh-hoc-thpt');
        assert.ok(sinh.includes("3'→5'") && sinh.includes('Hardy-Weinberg'));

        const su = getDomainExecutionMandates('lich-su-thpt');
        assert.ok(su.includes('PHÊ PHÁN TƯ LIỆU GỐC') && su.includes('CHUỖI NHÂN - QUẢ'));

        const dia = getDomainExecutionMandates('dia-li-thpt');
        assert.ok(dia.includes('CÔNG THỨC ĐỊNH LƯỢNG') && dia.includes('NHẬN DIỆN BIỂU ĐỒ'));

        const ktpl = getDomainExecutionMandates('ktpl-thpt');
        assert.ok(ktpl.includes('MA TRẬN GIẢI PHẪU TÌNH HUỐNG') && ktpl.includes('Sử dụng pháp luật'));

        const tin = getDomainExecutionMandates('tin-hoc-thpt');
        assert.ok(tin.includes('STATE TRACE TABLE') && tin.includes('PEP 8'));
    });

    runTest('Suite 5', 'tieng-anh-thpt chứa đầy đủ quy tắc chính tả Oxford và phân tích họ từ (Word Formation)', () => {
        const skillPath = path.join(__dirname, '..', 'skills', 'tieng-anh-thpt', 'SKILL.md');
        const refPath = path.join(__dirname, '..', 'skills', 'tieng-anh-thpt', 'references', 'curriculum-10-12.md');
        const content = fs.readFileSync(skillPath, 'utf8') + '\n' + fs.readFileSync(refPath, 'utf8');
        assert.ok(content.includes('i before e except after c'), 'Thiếu quy tắc i before e');
        assert.ok(content.includes('Word Formation'), 'Thiếu Word Formation');
        assert.ok(content.includes('achievement'), 'Thiếu achievement');
        assert.ok(/Thao tác phản biện & kiểm tra tiến bộ|Cách phản biện và tự kiểm chứng/.test(content), 'SKILL.md thiếu mục phản biện và kiểm chứng');
    });

    // =========================================================================
    // SUITE 4: BACKEND HTTP SERVER API INTEGRATION TESTS
    // =========================================================================
    console.log('\n🌐 [SUITE 4] Kiểm thử tích hợp HTTP REST API Endpoints...');

    await new Promise((resolve, reject) => {
        server.listen(0, '127.0.0.1', () => resolve());
        server.on('error', reject);
    });

    const address = server.address();
    const port = address.port;

    try {
        await runAsyncTest('Suite 4', 'GET /api/skills trả về 200 OK, đủ 16 skills', async () => {
            const res = await httpRequest(port, 'GET', '/api/skills');
            assert.strictEqual(res.statusCode, 200);
            assert.ok(Array.isArray(res.body));
            assert.strictEqual(res.body.length, 16);
        });

        await runAsyncTest('Suite 4', 'GET /api/validate trả về 200 OK, success = true, errorCount = 0', async () => {
            const res = await httpRequest(port, 'GET', '/api/validate');
            assert.strictEqual(res.statusCode, 200);
            assert.strictEqual(res.body.success, true);
            assert.strictEqual(res.body.errorCount, 0);
            assert.strictEqual(res.body.validCount, 16);
        });

        await runAsyncTest('Suite 4', 'GET /api/stats trả về 200 OK, version = 2.0.0, ecosystem = 100% Vendor-Agnostic', async () => {
            const res = await httpRequest(port, 'GET', '/api/stats');
            assert.strictEqual(res.statusCode, 200);
            assert.strictEqual(res.body.success, true);
            assert.strictEqual(res.body.version, '2.0.0');
            assert.ok(res.body.ecosystem.includes('Vendor-Agnostic'));
            assert.strictEqual(res.body.totalSkills, 16);
        });

        await runAsyncTest('Suite 4', 'GET /api/prompt-standard trả về tài liệu chuẩn 7 trụ cột v2.0.0', async () => {
            const res = await httpRequest(port, 'GET', '/api/prompt-standard');
            assert.strictEqual(res.statusCode, 200);
            assert.ok(typeof res.body === 'string' && res.body.includes('7 Trụ Cột'));
        });

        await runAsyncTest('Suite 4', 'POST /api/ocr xử lý chuẩn xác văn bản Toán + Bảo toàn ngày tháng & đơn vị', async () => {
            const res = await httpRequest(port, 'POST', '/api/ocr', {
                subject: 'toan-thpt',
                grade: 12,
                text: 'Ngày 20/10/2026, khảo sát hàm số y = (x+2)/(x-1) với vận tốc 10 m/s và điện áp 220/380V'
            });
            assert.strictEqual(res.statusCode, 200);
            assert.strictEqual(res.body.success, true);
            assert.ok(res.body.formattedText.includes('\\frac{x+2}{x-1}'));
            assert.ok(res.body.formattedText.includes('20/10/2026'));
            assert.ok(res.body.formattedText.includes('m/s'));
            assert.ok(res.body.formattedText.includes('220/380V'));
        });

        await runAsyncTest('Suite 4', 'POST /api/generate-prompt sinh Prompt 7 trụ cột kèm tham chiếu SGK chính xác', async () => {
            const res = await httpRequest(port, 'POST', '/api/generate-prompt', {
                subject: 'vat-li-thpt',
                gradeLevel: 12,
                competencyTier: 'vdc',
                usageContext: 'giai-de',
                exportMode: 'standard',
                verifiedContent: 'Tính nhiệt lượng cần thiết để làm nóng chảy 2 kg nước đá ở 0°C.'
            });
            assert.strictEqual(res.statusCode, 200);
            assert.strictEqual(res.body.success, true);
            assert.ok(res.body.prompt.includes('## 🎯 1. ĐỊNH VỊ NHẬN THỨC LUẬN'));
            assert.ok(res.body.prompt.includes('## 📝 7.'));
            assert.ok(res.body.prompt.includes('Vật lí 12'));
        });

        await runAsyncTest('Suite 4', 'POST /api/ocr xử lý môn Tiếng Anh: Tự động sửa bẫy chính tả acheivement -> achievement và gắn chỉ thị Word Formation', async () => {
            const res = await httpRequest(port, 'POST', '/api/ocr', {
                subject: 'tieng-anh-thpt',
                grade: 12,
                text: 'acheivement'
            });
            assert.strictEqual(res.statusCode, 200);
            assert.strictEqual(res.body.success, true);
            assert.ok(res.body.formattedText.includes('achievement'), 'Không thấy achievement trong formattedText');
            assert.ok(!res.body.formattedText.includes('acheivement'), 'Vẫn còn acheivement trong formattedText');
            assert.ok(res.body.formattedText.includes('CHỈ THỊ SƯ PHẠM BẮT BUỘC'), 'Thiếu chỉ thị Word Formation');
        });

        await runAsyncTest('Suite 4', 'POST /api/ocr xử lý môn Lịch sử & Địa lí: Tự động gắn chỉ thị chống cụt ngủn cho câu hỏi ngắn', async () => {
            const resHist = await httpRequest(port, 'POST', '/api/ocr', {
                subject: 'lich-su-thpt',
                grade: 12,
                text: 'Chiến dịch Điện Biên Phủ 1954'
            });
            assert.strictEqual(resHist.statusCode, 200);
            assert.ok(resHist.body.formattedText.includes('CHỈ THỊ SƯ PHẠM BẮT BUỘC'), 'Lịch sử thiếu chỉ thị');

            const resGeo = await httpRequest(port, 'POST', '/api/ocr', {
                subject: 'dia-li-thpt',
                grade: 12,
                text: 'Tính năng suất lúa ta/ha'
            });
            assert.strictEqual(resGeo.statusCode, 200);
            assert.ok(resGeo.body.formattedText.includes('tạ/ha'), 'Địa lí chưa chuẩn hóa đơn vị');
        });

        await runAsyncTest('Suite 4', 'GET /api/unknown-route trả về 404 Not Found với cấu trúc lỗi chuẩn', async () => {
            const res = await httpRequest(port, 'GET', '/api/unknown-route');
            assert.strictEqual(res.statusCode, 404);
            assert.strictEqual(res.body.success, false);
            assert.strictEqual(res.body.error.code, 'ROUTE_NOT_FOUND');
        });
    } finally {
        await new Promise((resolve) => server.close(() => resolve()));
    }

    // =========================================================================
    // SUITE 6: KIẾN TRÚC ĐA NGÀNH GIAI ĐOẠN 1 & TƯ VẤN HỌC SINH, CATALOG & TIÊN QUYẾT
    // =========================================================================
    console.log('\n🎓 [SUITE 6] Kiểm định Mở rộng Đa ngành Giai đoạn 1 & 2 Skills Tư vấn (10 Skills + Catalog & Prerequisite Graph)...');

    runTest('Suite 6', 'Đủ 10/10 skills ĐH/NCKH & Tư vấn hợp lệ cấu trúc 14 mục, >= 5,000 ký tự, có references/ & agents/openai.yaml', () => {
        assert.strictEqual(report.multidisciplinaryScanned, 10, `Kỳ vọng 10 skills đa ngành & tư vấn, nhận ${report.multidisciplinaryScanned}`);
        assert.strictEqual(report.multidisciplinaryValidCount, 10, `Kỳ vọng 10/10 hợp lệ, nhận ${report.multidisciplinaryValidCount}`);
        for (const item of report.multidisciplinaryDetails) {
            assert.strictEqual(item.isValid, true, `${item.name}: ${item.issues.join('; ')}`);
            assert.strictEqual(item.hasAll14Sections, true, `${item.name} thiếu đủ 14 mục`);
            assert.strictEqual(item.hasOpenAiYaml, true, `${item.name} thiếu agents/openai.yaml`);
            assert.strictEqual(item.hasReferences, true, `${item.name} thiếu references/`);
            assert.strictEqual(item.hasTrapMatrix, true, `${item.name} thiếu ma trận lỗi 6 cột`);
        }
    });

    runTest('Suite 6', '2 Skills Tư vấn (Hướng nghiệp TT 06/2026 & Tâm lý TT 18/2025) đáp ứng đủ quy tắc an toàn rủi ro cao', () => {
        const psyPath = path.join(__dirname, '..', 'skills', 'tu-van-tam-ly-hoc-duong', 'SKILL.md');
        const psyText = fs.readFileSync(psyPath, 'utf-8');
        assert.ok(psyText.includes('111') && psyText.includes('115') && psyText.includes('113'), 'Thiếu số khẩn cấp 111/115/113');
        assert.ok(psyText.includes('18/2025/TT-BGDĐT'), 'Thiếu tham chiếu Thông tư 18/2025/TT-BGDĐT');
        assert.ok(/không.*chẩn đoán|cấm.*chẩn đoán/i.test(psyText), 'Thiếu quy tắc cấm chẩn đoán bệnh lý');

        const careerPath = path.join(__dirname, '..', 'skills', 'tu-van-huong-nghiep-tuyen-sinh', 'SKILL.md');
        const careerText = fs.readFileSync(careerPath, 'utf-8');
        assert.ok(careerText.includes('15 nguyện vọng') && careerText.includes('06/2026/TT-BGDĐT'), 'Thiếu quy định 15 nguyện vọng TT 06/2026');
        assert.ok(careerText.includes('RIASEC'), 'Thiếu khung Holland RIASEC');
    });

    runTest('Suite 6', 'Catalog đa ngành phủ 16 THPT + 10 ĐH/Tư vấn thật, GĐ2 chỉ ở trạng thái planned (không có thư mục rỗng trong skills/)', () => {
        const catPath = path.join(__dirname, '..', 'catalog', 'skills-catalog.json');
        assert.ok(fs.existsSync(catPath), 'Thiếu catalog/skills-catalog.json');
        const cat = JSON.parse(fs.readFileSync(catPath, 'utf-8'));
        const skillsDir = path.join(__dirname, '..', 'skills');
        const realFolders = fs.readdirSync(skillsDir).filter(d => fs.statSync(path.join(skillsDir, d)).isDirectory());
        assert.strictEqual(realFolders.length, 30, `Kỳ vọng đúng 30 thư mục skill thật trong skills/, nhận ${realFolders.length}`);

        const implementedInCat = cat.skills.filter(s => s.skill_folder_created === true);
        const plannedInCat = cat.skills.filter(s => s.skill_folder_created === false);
        assert.strictEqual(implementedInCat.length, 30);
        assert.ok(plannedInCat.length >= 8, 'Catalog phải ghi rõ lộ trình planned GĐ2');
        for (const s of implementedInCat) {
            assert.ok(fs.existsSync(path.join(skillsDir, s.name, 'SKILL.md')), `Thiếu SKILL.md cho ${s.name}`);
            assert.notStrictEqual(s.status, 'expert-reviewed', `Không được tự gắn expert-reviewed cho ${s.name} khi chưa có chuyên gia thật`);
            assert.ok(Array.isArray(s.learning_outcomes) && s.learning_outcomes.length > 0, `${s.name} thiếu learning_outcomes`);
            assert.ok(Array.isArray(s.verified_sources) && s.verified_sources.length > 0, `${s.name} thiếu verified_sources`);
        }
        for (const p of plannedInCat) {
            assert.strictEqual(p.status, 'planned');
            assert.ok(!fs.existsSync(path.join(skillsDir, p.name)), `Cấm tạo thư mục rỗng/stub trong skills/ cho ${p.name}`);
        }
    });

    runTest('Suite 6', 'Đồ thị tiên quyết liên kết hợp lệ THPT -> chuyen-tiep-dai-hoc -> Giai đoạn 1 & Templates tách ngoài skills/', () => {
        const graphPath = path.join(__dirname, '..', 'catalog', 'prerequisite-graph.json');
        assert.ok(fs.existsSync(graphPath), 'Thiếu catalog/prerequisite-graph.json');
        const graph = JSON.parse(fs.readFileSync(graphPath, 'utf-8'));
        const nodeIds = new Set(graph.nodes.map(n => n.id));
        for (const e of graph.edges) {
            assert.ok(nodeIds.has(e.from), `Edge from '${e.from}' không tồn tại trong nodes`);
            assert.ok(nodeIds.has(e.to), `Edge to '${e.to}' không tồn tại trong nodes`);
        }
        assert.ok(graph.edges.some(e => e.from === 'toan-thpt' && e.to === 'chuyen-tiep-dai-hoc'));
        assert.ok(graph.edges.some(e => e.from === 'chuyen-tiep-dai-hoc' && e.to === 'giai-tich-dai-hoc'));
        assert.ok(fs.existsSync(path.join(__dirname, '..', 'templates', 'university-skill-template', 'SKILL.md')));
    });

    runTest('Suite 6', '4 skills công cụ học tập (tao-quiz, Flashcard, Sơ đồ ảnh, Lịch học) & tao-quiz-bgd đề THPT đều đủ 3 dạng câu + UI hoàn chỉnh', () => {
        assert.strictEqual(report.studyToolsScanned, 4, `Kỳ vọng 4 skills công cụ học tập, nhận ${report.studyToolsScanned}`);
        assert.strictEqual(report.studyToolsValidCount, 4, `Kỳ vọng 4/4 hợp lệ, nhận ${report.studyToolsValidCount}`);
        const bgdTxt = fs.readFileSync(path.join(__dirname, '..', 'skills', 'tao-quiz-bgd', 'SKILL.md'), 'utf-8');
        assert.ok(bgdTxt.includes('tf4') && bgdTxt.includes('mcq') && bgdTxt.includes('short') && bgdTxt.includes('TF_SCALE') && bgdTxt.includes('gradeAll()'), 'tao-quiz-bgd thiếu đủ 3 dạng câu hoặc thang lũy tiến QĐ 764');
        const qzTxt = fs.readFileSync(path.join(__dirname, '..', 'skills', 'tao-quiz', 'SKILL.md'), 'utf-8');
        assert.ok(qzTxt.includes('tf4') && qzTxt.includes('mcq') && qzTxt.includes('short') && qzTxt.includes('Content-First') && qzTxt.includes('gradeAll()'), 'tao-quiz thiếu đủ 3 dạng câu hoặc Content-First');
        const fcTxt = fs.readFileSync(path.join(__dirname, '..', 'skills', 'tao-flashcard', 'SKILL.md'), 'utf-8');
        assert.ok(fcTxt.includes('exportCSV()') && fcTxt.includes('toggleMissed()'), 'tao-flashcard thiếu lật thẻ/CSV Anki');
        const dgTxt = fs.readFileSync(path.join(__dirname, '..', 'skills', 'thiet-ke-so-do-anh', 'SKILL.md'), 'utf-8');
        assert.ok(dgTxt.includes('<svg') && dgTxt.includes('NO text labels'), 'thiet-ke-so-do-anh thiếu SVG hoặc prompt ảnh');
        const plTxt = fs.readFileSync(path.join(__dirname, '..', 'skills', 'lap-lich-nhac-hoc', 'SKILL.md'), 'utf-8');
        assert.ok(plTxt.includes('BEGIN:VCALENDAR') && plTxt.includes('Asia/Ho_Chi_Minh') && plTxt.includes('Gemini'), 'lap-lich-nhac-hoc thiếu .ics hoặc Gemini Tasks');
    });

    console.log('\n================================================================================');
    console.log(`🏁 KẾT QUẢ KIỂM THỬ TỔNG HỢP: ${passedTests} PASSED | ${failedTests} FAILED`);
    console.log('================================================================================');

    if (failedTests > 0) {
        process.exit(1);
    }
}

main().catch((err) => {
    console.error('Lỗi hệ thống khi chạy Test Suite:', err);
    process.exit(1);
});

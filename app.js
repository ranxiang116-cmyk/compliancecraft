import {
  analyzeCopy,
  autoFixCopy,
  DEMO_PRESETS,
  formatMarkdownReport,
  generateTemplates
} from './engine.js';

const STORAGE_CUSTOM_KEY = 'compliancecraft_custom_terms_v1';

const copyInput = document.getElementById('copyInput');
const customTermsEl = document.getElementById('customTerms');
const scoreNum = document.getElementById('scoreNum');
const scoreSummary = document.getElementById('scoreSummary');
const highlightPreview = document.getElementById('highlightPreview');
const findingList = document.getElementById('findingList');
const toastEl = document.getElementById('toast');

let lastAudit = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getSelectedPlatforms() {
  return [...document.querySelectorAll('#platformBar input:checked')].map((el) => el.value);
}

function getCustomTerms() {
  return customTermsEl.value.split('\n').map((s) => s.trim()).filter(Boolean);
}

function renderAudit() {
  const text = copyInput.value;
  const platforms = getSelectedPlatforms();
  const customTerms = getCustomTerms();
  const audit = analyzeCopy(text, platforms, customTerms);
  lastAudit = audit;

  scoreNum.textContent = String(audit.score);
  scoreNum.className = `score-num ${audit.riskLevel}`;

  const levelMap = {
    SAFE: '合规安全（可放心发布）',
    CAUTION: '中低风险（建议微调标黄词）',
    HIGH_RISK: '高危预警（易限流/下架，强烈建议一键替换）'
  };
  scoreSummary.innerHTML = `
    <div><strong>${levelMap[audit.riskLevel]}</strong></div>
    <div>字数 ${audit.charCount} · 高危 <strong style="color:#fda4af">${audit.highCount}</strong> 处 · 中危 <strong style="color:#fcd34d">${audit.mediumCount}</strong> 处</div>
  `;

  if (!text.trim()) {
    highlightPreview.textContent = '在左侧粘贴文案或点击上方踩坑示例即可实时高亮风险词。';
    findingList.innerHTML = '';
    return;
  }

  // Render highlighted preview
  let html = '';
  let cursor = 0;
  for (const m of audit.matches) {
    html += escapeHtml(text.slice(cursor, m.start));
    html += `<mark class="${m.severity}" title="${escapeHtml(m.category + ': ' + m.reason)}">${escapeHtml(m.matchedText)}</mark>`;
    cursor = m.end;
  }
  html += escapeHtml(text.slice(cursor));
  highlightPreview.innerHTML = html;

  // Render findings
  if (audit.matches.length === 0) {
    findingList.innerHTML = '<div class="finding"><div>✅ <strong>未命中违禁词</strong><div class="reason">当前文案已通过所选平台基础合规规则检测。</div></div></div>';
    return;
  }

  findingList.innerHTML = audit.matches.map((m, idx) => `
    <div class="finding">
      <div>
        <span class="tag ${m.severity}">${m.severity === 'high' ? '高危' : '中危'}</span>
        <strong>${escapeHtml(m.matchedText)}</strong>
        <span style="color:var(--muted); font-size:12px;">[${escapeHtml(m.platform)} · ${escapeHtml(m.category)}]</span>
        <div class="reason">${escapeHtml(m.reason)}</div>
        <div class="suggest">建议替换 → ${escapeHtml(m.suggestion)}</div>
      </div>
      <button class="btn sm" data-fix-index="${idx}">替换此条</button>
    </div>
  `).join('');

  findingList.querySelectorAll('[data-fix-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-fix-index'));
      const m = lastAudit.matches[idx];
      if (!m) return;
      copyInput.value = copyInput.value.slice(0, m.start) + m.suggestion + copyInput.value.slice(m.end);
      renderAudit();
      showToast(`已替换「${m.matchedText}」→「${m.suggestion}」`);
    });
  });
}

// Tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`panel-${btn.dataset.tab}`).classList.add('active');
  });
});

// Presets
document.querySelectorAll('[data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = DEMO_PRESETS[btn.dataset.preset];
    if (!preset) return;
    document.querySelectorAll('#platformBar input').forEach((cb) => {
      cb.checked = preset.platforms.includes(cb.value);
    });
    copyInput.value = preset.text;
    renderAudit();
    showToast(`已载入示例：${preset.name}`);
  });
});

// Audit actions
copyInput.addEventListener('input', renderAudit);
document.getElementById('platformBar').addEventListener('change', renderAudit);

try {
  const saved = localStorage.getItem(STORAGE_CUSTOM_KEY);
  if (saved) customTermsEl.value = saved;
} catch {}

customTermsEl.addEventListener('input', () => {
  try { localStorage.setItem(STORAGE_CUSTOM_KEY, customTermsEl.value); } catch {}
  renderAudit();
});

document.getElementById('btnAutoFix').addEventListener('click', () => {
  if (!lastAudit || lastAudit.matches.length === 0) {
    showToast('当前文案已经合规，无需替换');
    return;
  }
  const { fixedText, changes } = autoFixCopy(copyInput.value, lastAudit.matches);
  copyInput.value = fixedText;
  renderAudit();
  showToast(`已一键合规替换 ${changes.length} 处风险词！`);
});

document.getElementById('btnCopyClean').addEventListener('click', async () => {
  if (!copyInput.value.trim()) return showToast('请先输入文案');
  try {
    await navigator.clipboard.writeText(copyInput.value);
    showToast('已复制当前文案到剪贴板');
  } catch {
    showToast('复制失败，请手动全选复制');
  }
});

document.getElementById('btnExportMd').addEventListener('click', () => {
  if (!lastAudit || !copyInput.value.trim()) return showToast('请先输入文案后再导出报告');
  const { fixedText } = autoFixCopy(copyInput.value, lastAudit.matches);
  const md = formatMarkdownReport(lastAudit, fixedText);
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'compliance-audit-report.md';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('已导出 compliance-audit-report.md');
});

document.getElementById('btnClear').addEventListener('click', () => {
  copyInput.value = '';
  renderAudit();
});

// Generator
function runGenerator() {
  const drafts = generateTemplates({
    productName: document.getElementById('gProductZh').value,
    productNameEn: document.getElementById('gProductEn').value,
    audience: document.getElementById('gAudienceZh').value,
    audienceEn: document.getElementById('gAudienceEn').value,
    scenario: document.getElementById('gScenarioZh').value,
    scenarioEn: document.getElementById('gScenarioEn').value,
    benefits: document.getElementById('gBenefitsZh').value.split('\n'),
    benefitsEn: document.getElementById('gBenefitsEn').value.split('\n')
  });

  const container = document.getElementById('tplOutput');
  container.innerHTML = drafts.map((d, idx) => `
    <div class="card tpl-card">
      <div class="tpl-head">
        <strong>${escapeHtml(d.title)}</strong>
        <span class="badge ${d.audit.score >= 90 ? 'ok' : ''}">合规复检 ${d.audit.score}/100</span>
      </div>
      <pre>${escapeHtml(d.content)}</pre>
      <div class="actions">
        <button class="btn sm primary" data-copy-tpl="${idx}">复制文案</button>
        <button class="btn sm" data-send-audit="${idx}">送入质检台精修</button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('[data-copy-tpl]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const d = drafts[Number(btn.dataset.copyTpl)];
      try {
        await navigator.clipboard.writeText(d.content);
        showToast(`已复制：${d.title}`);
      } catch {
        showToast('请手动复制');
      }
    });
  });

  container.querySelectorAll('[data-send-audit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = drafts[Number(btn.dataset.sendAudit)];
      copyInput.value = d.content;
      document.querySelectorAll('#platformBar input').forEach((cb) => {
        cb.checked = cb.value === d.platform;
      });
      document.querySelector('[data-tab="audit"]').click();
      renderAudit();
      showToast('已送入违禁词质检台');
    });
  });
}

document.getElementById('btnGenerate').addEventListener('click', runGenerator);

// Checkout link telemetry toast (allows direct external checkout navigation)
document.getElementById('linkPolar').addEventListener('click', () => {
  showToast('正在打开 Polar.sh 早鸟收款页...');
});
document.getElementById('linkAfdian').addEventListener('click', () => {
  showToast('正在打开爱发电早鸟收款页...');
});

// Initialize with XHS demo so first load is immediately interactive
copyInput.value = DEMO_PRESETS.xhs_beauty.text;
renderAudit();
runGenerator();

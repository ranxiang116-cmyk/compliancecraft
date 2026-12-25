import assert from 'node:assert/strict';
import {
  analyzeCopy,
  autoFixCopy,
  DEMO_PRESETS,
  formatMarkdownReport,
  generateTemplates
} from './engine.js';

// 1. Xiaohongshu preset detects high-risk limit, medical, and off-platform terms
const xhsAudit = analyzeCopy(DEMO_PRESETS.xhs_beauty.text, ['xhs']);
assert.ok(xhsAudit.highCount >= 6, `Expected >= 6 high-risk hits in XHS demo, got ${xhsAudit.highCount}`);
assert.equal(xhsAudit.riskLevel, 'HIGH_RISK');
assert.ok(xhsAudit.score < 50, `Expected low score for risky XHS copy, got ${xhsAudit.score}`);

// 2. Auto-fix improves score to 100 and leaves zero remaining hits
const { fixedText: xhsFixed, changes: xhsChanges } = autoFixCopy(DEMO_PRESETS.xhs_beauty.text, xhsAudit.matches);
assert.equal(xhsChanges.length, xhsAudit.matches.length);
const xhsReAudit = analyzeCopy(xhsFixed, ['xhs']);
assert.equal(xhsReAudit.totalCount, 0, `Expected 0 hits after autoFix, got ${xhsReAudit.totalCount}`);
assert.equal(xhsReAudit.score, 100);

// 3. Douyin preset detects income promise + medical + off-platform traffic
const dyAudit = analyzeCopy(DEMO_PRESETS.douyin_script.text, ['douyin']);
assert.ok(dyAudit.matches.some((m) => m.term === '月入过万'));
assert.ok(dyAudit.matches.some((m) => m.term === '躺赚'));
assert.ok(dyAudit.matches.some((m) => m.term === '加我微信'));

// 4. Amazon + TikTok Shop cross-border preset catches FDA, Trademark (Velcro), and WhatsApp redirect
const cbAudit = analyzeCopy(DEMO_PRESETS.amazon_listing.text, ['amazon', 'tiktok_shop']);
assert.ok(cbAudit.matches.some((m) => m.term === 'Velcro' && m.category === 'Trademark Risk'));
assert.ok(cbAudit.matches.some((m) => m.term === 'FDA approved'));
assert.ok(cbAudit.matches.some((m) => m.term === 'DM me on WhatsApp'));
const { fixedText: cbFixed } = autoFixCopy(DEMO_PRESETS.amazon_listing.text, cbAudit.matches);
assert.ok(cbFixed.includes('hook-and-loop fastener'));
const cbReAudit = analyzeCopy(cbFixed, ['amazon', 'tiktok_shop']);
assert.equal(cbReAudit.score, 100);

// 5. Custom blocklist with arrow syntax works accurately
const customAudit = analyzeCopy('这款产品绝对静音，秒杀竞品X。', ['xhs'], ['绝对静音 => 低噪柔和运行', '竞品X => 常规款']);
assert.equal(customAudit.totalCount, 2);
const { fixedText: customFixed } = autoFixCopy('这款产品绝对静音，秒杀竞品X。', customAudit.matches);
assert.equal(customFixed, '这款产品低噪柔和运行，秒杀常规款。');

// 6. Multi-platform template generator produces 4 clean, compliant drafts
const drafts = generateTemplates({
  productName: '便携磁吸手机散热器',
  productNameEn: 'Magnetic Phone Cooler',
  audience: '手游玩家 / 户外直播博主',
  audienceEn: 'mobile gamers & outdoor streamers',
  scenario: '夏天户外直播发烫卡顿',
  scenarioEn: 'outdoor streaming in summer heat',
  benefits: ['磁吸一贴即用，单手操作顺手', '低噪风道设计，收音不杂音', '轻巧机身不压手'],
  benefitsEn: ['Snap-on magnetic fit for one-hand setup', 'Quiet airflow keeps voice mics crisp', 'Lightweight shell built for long streams']
});
assert.equal(drafts.length, 4);
for (const d of drafts) {
  assert.equal(d.audit.score, 100, `Generated template ${d.id} should be 100% compliant, got ${d.audit.score}`);
}

// 7. Markdown report export contains summary & table
const md = formatMarkdownReport(xhsAudit, xhsFixed);
assert.ok(md.includes('# ComplianceCraft 合规质检报告'));
assert.ok(md.includes('全网第一'));
assert.ok(md.includes('## 一键合规改写结果'));

console.log('COMPLIANCECRAFT_TESTS_OK assertions=16');

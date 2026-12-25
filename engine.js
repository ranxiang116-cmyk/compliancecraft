// ComplianceCraft Core Engine (Zero-dependency ES Module — Browser & Node.js)

export const PLATFORMS = {
  xhs: { id: 'xhs', label: '小红书 Xiaohongshu', short: '小红书' },
  douyin: { id: 'douyin', label: '抖音短视频 Douyin', short: '抖音' },
  amazon: { id: 'amazon', label: 'Amazon / 欧美独立站', short: 'Amazon' },
  tiktok_shop: { id: 'tiktok_shop', label: 'TikTok Shop 跨境', short: 'TikTok Shop' }
};

export const RULES = [
  // ================= 小红书 =================
  { platform: 'xhs', term: '全网第一', category: '极限违禁词', severity: 'high', reason: '违反《广告法》绝对化用语规定，极易触发笔记限流或审核不通过', suggestion: '口碑人气前列' },
  { platform: 'xhs', term: '全网最低', category: '极限违禁词', severity: 'high', reason: '绝对化价格承诺易被判定虚假宣传', suggestion: '性价比很能打' },
  { platform: 'xhs', term: '最有效', category: '极限违禁词', severity: 'high', reason: '最高级功效表述易触发限流', suggestion: '亲测很实用' },
  { platform: 'xhs', term: '第一名', category: '极限违禁词', severity: 'medium', reason: '排名类表述需提供权威举证来源', suggestion: '回购榜前列' },
  { platform: 'xhs', term: '国家级', category: '极限违禁词', severity: 'high', reason: '禁止使用国家机关或国家级背书用语', suggestion: '高标准严选' },
  { platform: 'xhs', term: '根治', category: '医疗功效违规', severity: 'high', reason: '普通商品/非医疗内容禁止使用疾病治疗类措辞', suggestion: '日常舒缓改善' },
  { platform: 'xhs', term: '祛斑', category: '医疗功效违规', severity: 'high', reason: '涉及特殊化妆品特证功效词，无特证易下架', suggestion: '匀净透亮肤色' },
  { platform: 'xhs', term: '防脱', category: '医疗功效违规', severity: 'high', reason: '育发/防脱属于特证强监管词，普通笔记高危', suggestion: '强韧发根蓬松' },
  { platform: 'xhs', term: '抗衰', category: '医疗功效违规', severity: 'medium', reason: '易被归类为医疗抗老功效宣称', suggestion: '紧致饱满状态' },
  { platform: 'xhs', term: '杀菌99%', category: '医疗功效违规', severity: 'high', reason: '无权威消字号检测报告不得宣称杀菌率', suggestion: '日常温和洁净' },
  { platform: 'xhs', term: '加V', category: '站外导流违规', severity: 'high', reason: '明确站外引流谐音词，易触发账号违规扣分或限流', suggestion: '评论区交流' },
  { platform: 'xhs', term: 'VX', category: '站外导流违规', severity: 'high', reason: '站外导流高频敏感词，直接触发机器拦截', suggestion: '看主页合集' },
  { platform: 'xhs', term: '微信号', category: '站外导流违规', severity: 'high', reason: '禁止在正文或评论直接导流至微信私域', suggestion: '站内沟通' },
  { platform: 'xhs', term: '私信领', category: '站外导流违规', severity: 'medium', reason: '诱导私信领取资料易被判定营销导流', suggestion: '整理在合集里' },
  { platform: 'xhs', term: '淘宝搜', category: '站外导流违规', severity: 'high', reason: '引导跳转第三方电商平台会被直接限流', suggestion: '日常同款分享' },
  { platform: 'xhs', term: '100%有效', category: '虚假夸大承诺', severity: 'high', reason: '绝对化效果承诺违反平台社区公约', suggestion: '多数人反馈不错' },
  { platform: 'xhs', term: '无效退款', category: '虚假夸大承诺', severity: 'medium', reason: '商业承诺类用语易被归类硬广限流', suggestion: '支持安心试用体验' },
  { platform: 'xhs', term: '不看后悔', category: '诱导互动词', severity: 'medium', reason: '夸张标题党措辞影响推荐权重', suggestion: '建议先码住参考' },

  // ================= 抖音 =================
  { platform: 'douyin', term: '全网最低价', category: '极限违禁词', severity: 'high', reason: '直播与短视频高危极限词，易断流/警告', suggestion: '本次活动诚意价' },
  { platform: 'douyin', term: '第一品牌', category: '极限违禁词', severity: 'high', reason: '无权威机构完整标注的绝对化排名违规', suggestion: '深受好评的口碑品牌' },
  { platform: 'douyin', term: '永久', category: '极限违禁词', severity: 'medium', reason: '绝对时效承诺易触发审核降权', suggestion: '长效稳定体验' },
  { platform: 'douyin', term: '月入过万', category: '金融暴富承诺', severity: 'high', reason: '收益承诺/夸大副业变现属于抖音严打红线', suggestion: '提升副业实操效率' },
  { platform: 'douyin', term: '躺赚', category: '金融暴富承诺', severity: 'high', reason: '涉嫌虚假创富宣传，极易封禁或限流', suggestion: '搭建自动化提效流程' },
  { platform: 'douyin', term: '稳赚不赔', category: '金融暴富承诺', severity: 'high', reason: '金融/收益类绝对保证严禁出现', suggestion: '低试错成本方案' },
  { platform: 'douyin', term: '包治百病', category: '医疗保健违规', severity: 'high', reason: '严重违反医疗广告法规', suggestion: '日常健康养护辅助' },
  { platform: 'douyin', term: '纯天然无副作用', category: '医疗保健违规', severity: 'high', reason: '不得对普通食品/日用品做绝对无副作用保证', suggestion: '温和配方安心日常用' },
  { platform: 'douyin', term: '不赞不行', category: '诱导互动词', severity: 'medium', reason: '强行诱导点赞/转发会降低自然推荐流权重', suggestion: '觉得有用欢迎收藏' },
  { platform: 'douyin', term: '加我微信', category: '站外导流违规', severity: 'high', reason: '口播或字幕出现引导加微信直接触发违规', suggestion: '点击下方工具入口了解' },

  // ================= Amazon / 欧美跨境 =================
  { platform: 'amazon', term: 'FDA approved', category: 'FDA / Medical Claim', severity: 'high', reason: 'Amazon strictly forbids unauthorized FDA approval claims; high listing-suppression risk', suggestion: 'crafted with quality-tested materials', caseInsensitive: true },
  { platform: 'amazon', term: 'cures', category: 'FDA / Medical Claim', severity: 'high', reason: 'Disease-cure claims trigger automated Amazon pesticide/drug bot takedowns', suggestion: 'supports daily comfort for', caseInsensitive: true },
  { platform: 'amazon', term: 'heals', category: 'FDA / Medical Claim', severity: 'high', reason: 'Medical healing claims violate Amazon restricted product policies', suggestion: 'soothes and supports', caseInsensitive: true },
  { platform: 'amazon', term: 'anti-aging miracle', category: 'FDA / Medical Claim', severity: 'high', reason: 'Exaggerated cosmetic/medical efficacy claim prone to suppression', suggestion: 'daily skin-smoothing care', caseInsensitive: true },
  { platform: 'amazon', term: 'medical grade', category: 'FDA / Medical Claim', severity: 'medium', reason: 'Requires FDA/medical device registration proof on Amazon US/EU', suggestion: 'durable lab-tested grade', caseInsensitive: true },
  { platform: 'amazon', term: '100% guaranteed', category: 'Absolute Claim', severity: 'high', reason: 'Absolute performance/warranty promises violate Amazon Listing Guidelines', suggestion: 'backed by responsive customer support', caseInsensitive: true },
  { platform: 'amazon', term: '#1 best seller', category: 'Absolute Claim', severity: 'high', reason: 'Prohibited promotional/ranking claim inside Title or Bullet Points', suggestion: 'customer-favorite design', caseInsensitive: true },
  { platform: 'amazon', term: 'miracle', category: 'Absolute Claim', severity: 'medium', reason: 'Unverifiable superlative triggers quality flags', suggestion: 'noticeably effective', caseInsensitive: true },
  { platform: 'amazon', term: 'free shipping', category: 'Listing Promo Violation', severity: 'high', reason: 'Amazon prohibits shipping/price/promotional text in product titles and bullets', suggestion: 'ready-to-gift packaging', caseInsensitive: true },
  { platform: 'amazon', term: 'best price', category: 'Listing Promo Violation', severity: 'medium', reason: 'Pricing claims are forbidden in Amazon product detail pages', suggestion: 'everyday value', caseInsensitive: true },
  { platform: 'amazon', term: 'Velcro', category: 'Trademark Risk', severity: 'high', reason: 'Registered trademark (Velcro IP Holdings); frequent IP complaint trigger on Amazon', suggestion: 'hook-and-loop fastener', caseInsensitive: true },
  { platform: 'amazon', term: 'Onesies', category: 'Trademark Risk', severity: 'high', reason: 'Registered trademark (Gerber Childrenswear); causes instant IP takedowns', suggestion: 'baby bodysuit', caseInsensitive: true },
  { platform: 'amazon', term: 'Frisbee', category: 'Trademark Risk', severity: 'high', reason: 'Registered trademark (Wham-O); use generic descriptor instead', suggestion: 'flying disc', caseInsensitive: true },
  { platform: 'amazon', term: 'Popsocket', category: 'Trademark Risk', severity: 'high', reason: 'Registered trademark; high risk of automated brand IP strike', suggestion: 'collapsible phone grip', caseInsensitive: true },
  { platform: 'amazon', term: 'Bubble Wrap', category: 'Trademark Risk', severity: 'medium', reason: 'Registered trademark (Sealed Air); safer to use generic term', suggestion: 'air-cushioned protective wrap', caseInsensitive: true },

  // ================= TikTok Shop 跨境 =================
  { platform: 'tiktok_shop', term: 'instant weight loss', category: 'Exaggerated Efficacy', severity: 'high', reason: 'Strict TikTok Shop policy violation; causes video removal and shop violation points', suggestion: 'daily active-lifestyle companion', caseInsensitive: true },
  { platform: 'tiktok_shop', term: 'overnight results', category: 'Exaggerated Efficacy', severity: 'high', reason: 'Unrealistic before/after timeframe claim penalized by TikTok Shop moderation', suggestion: 'consistent routine support', caseInsensitive: true },
  { platform: 'tiktok_shop', term: 'guaranteed income', category: 'Financial Claim', severity: 'high', reason: 'Income guarantees violate TikTok commerce & creator guidelines', suggestion: 'practical workflow toolkit', caseInsensitive: true },
  { platform: 'tiktok_shop', term: 'DM me on WhatsApp', category: 'Off-Platform Traffic', severity: 'high', reason: 'Redirecting buyers off TikTok Shop triggers immediate shop penalties', suggestion: 'tap the yellow basket below', caseInsensitive: true },
  { platform: 'tiktok_shop', term: 'join my Telegram', category: 'Off-Platform Traffic', severity: 'high', reason: 'External messenger redirection is strictly prohibited in TikTok Shop content', suggestion: 'check the pinned product link', caseInsensitive: true },
  { platform: 'tiktok_shop', term: 'PayPal me', category: 'Off-Platform Traffic', severity: 'high', reason: 'Off-platform payment solicitation risks immediate account suspension', suggestion: 'order safely via in-app checkout', caseInsensitive: true },
  { platform: 'tiktok_shop', term: 'doctors hate this', category: 'Sensational Clickbait', severity: 'medium', reason: 'Sensational health clickbait reduces For You feed distribution', suggestion: 'a simple daily habit worth trying', caseInsensitive: true }
];

export const DEMO_PRESETS = {
  xhs_beauty: {
    name: '小红书护肤种草（踩坑示例）',
    platforms: ['xhs'],
    text: '姐妹们不看后悔！这款精华真的是全网第一抗衰神器，坚持用能直接根治暗沉、快速祛斑，杀菌99%而且100%有效，无效退款！现在全网最低，想买同款的直接淘宝搜或者加V私信领优惠券！'
  },
  douyin_script: {
    name: '抖音带货/副业口播（踩坑示例）',
    platforms: ['douyin'],
    text: '家人们不赞不行！今天给你带来第一品牌的纯天然无副作用好物，全网最低价，效果永久保持！顺便教你一套躺赚玩法，小白也能月入过万、稳赚不赔，想要资料的直接加我微信！'
  },
  amazon_listing: {
    name: 'Amazon + TTS 跨境 Listing（踩坑示例）',
    platforms: ['amazon', 'tiktok_shop'],
    text: '#1 Best Seller Posture Brace with Velcro straps! FDA approved medical grade support that cures back pain with overnight results. 100% guaranteed comfort and free shipping today! Want bulk deals? DM me on WhatsApp or PayPal me directly.'
  }
};

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Analyze copy across selected platforms + custom blocklist.
 */
export function analyzeCopy(text, selectedPlatforms = ['xhs', 'douyin', 'amazon', 'tiktok_shop'], customTerms = []) {
  const source = String(text || '');
  const platformSet = new Set(selectedPlatforms);
  const activeRules = RULES.filter((r) => platformSet.has(r.platform));

  for (const raw of customTerms) {
    const clean = String(raw || '').trim();
    if (!clean) continue;
    const [termPart, replacePart] = clean.split('=>').map((s) => s.trim());
    if (!termPart) continue;
    activeRules.push({
      platform: 'custom',
      term: termPart,
      category: '自定义黑名单',
      severity: 'high',
      reason: '命中用户自定义违禁/品牌禁用词库',
      suggestion: replacePart || '[已移除敏感词]',
      caseInsensitive: /^[a-zA-Z0-9\s\-_#]+$/.test(termPart)
    });
  }

  const rawMatches = [];
  for (const rule of activeRules) {
    const flags = rule.caseInsensitive ? 'gi' : 'g';
    const isAsciiWord = /^[a-zA-Z0-9\s\-_]+$/.test(rule.term);
    const pattern = isAsciiWord
      ? `(?<![a-zA-Z0-9])${escapeRegExp(rule.term)}(?![a-zA-Z0-9])`
      : escapeRegExp(rule.term);
    const regex = new RegExp(pattern, flags);
    let m;
    while ((m = regex.exec(source)) !== null) {
      rawMatches.push({
        start: m.index,
        end: m.index + m[0].length,
        matchedText: m[0],
        term: rule.term,
        platform: rule.platform,
        category: rule.category,
        severity: rule.severity,
        reason: rule.reason,
        suggestion: rule.suggestion
      });
      if (m[0].length === 0) regex.lastIndex++;
    }
  }

  // Sort: earlier start first; on tie, prefer longer match then high severity
  rawMatches.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    if ((b.end - b.start) !== (a.end - a.start)) return (b.end - b.start) - (a.end - a.start);
    return a.severity === 'high' ? -1 : 1;
  });

  // Deduplicate overlapping spans
  const matches = [];
  let lastEnd = -1;
  for (const item of rawMatches) {
    if (item.start >= lastEnd) {
      matches.push(item);
      lastEnd = item.end;
    }
  }

  let highCount = 0;
  let mediumCount = 0;
  const byCategory = {};
  for (const m of matches) {
    if (m.severity === 'high') highCount++;
    else mediumCount++;
    byCategory[m.category] = (byCategory[m.category] || 0) + 1;
  }

  const penalty = highCount * 12 + mediumCount * 5;
  const score = Math.max(0, 100 - penalty);
  const riskLevel = highCount >= 2 || score < 65
    ? 'HIGH_RISK'
    : (matches.length > 0 ? 'CAUTION' : 'SAFE');

  return {
    text: source,
    charCount: source.length,
    score,
    riskLevel,
    highCount,
    mediumCount,
    totalCount: matches.length,
    byCategory,
    matches
  };
}

/**
 * Replace all matched risky spans with compliant alternatives.
 */
export function autoFixCopy(text, matches) {
  let result = String(text || '');
  const sortedDesc = [...matches].sort((a, b) => b.start - a.start);
  const changes = [];
  for (const m of sortedDesc) {
    result = result.slice(0, m.start) + m.suggestion + result.slice(m.end);
    changes.unshift({
      from: m.matchedText,
      to: m.suggestion,
      category: m.category,
      platform: m.platform
    });
  }
  return { fixedText: result, changes };
}

/**
 * Generate compliant multi-platform, multi-language high-converting copy templates.
 */
export function generateTemplates(input = {}) {
  const productName = (input.productName || '便携折叠桌面补光灯').trim();
  const productNameEn = (input.productNameEn || 'Foldable Desk Ring Light').trim();
  const audience = (input.audience || '居家博主 / 跨境选品拍摄党').trim();
  const audienceEn = (input.audienceEn || 'home creators & desk streamers').trim();
  const scenario = (input.scenario || '晚上桌面拍口播、商品静物补光、视频会议提气色').trim();
  const scenarioEn = (input.scenarioEn || 'late-night filming, product close-ups, and crisp video calls').trim();
  const benefits = (input.benefits || [
    '三档自然光色温可调，显色柔和不刺眼',
    '折叠后巴掌大小，出差塞包不占地',
    'Type-C直充续航持久，桌面理线更清爽'
  ]).map((b) => String(b).trim()).filter(Boolean);
  const benefitsEn = (input.benefitsEn || [
    '3 adjustable color temperatures for natural, glare-free lighting',
    'Pocket-friendly foldable frame built for tight desks and travel',
    'USB-C rechargeable battery for cable-free setup anywhere'
  ]).map((b) => String(b).trim()).filter(Boolean);
  const priceHook = (input.priceHook || '百元档高质感入门方案').trim();
  const priceHookEn = (input.priceHookEn || 'an accessible everyday upgrade for creator desks').trim();

  const xhsCopy = [
    `标题备选 1：被问爆的桌面氛围感秘密！${audience}闭眼抄作业的${productName}`,
    `标题备选 2：省下影棚预算！晚上在家拍视频，靠这盏${productName}直接提亮肤色`,
    '',
    `之前每次遇到「${scenario}」，画面总是灰蒙蒙的，后期调色调到怀疑人生。后来换了这款【${productName}】，日常出片效率直接拉满👇`,
    '',
    '✨ 亲测好用的 3 个细节：',
    ...benefits.map((b, i) => `${i + 1}. ${b}`),
    '',
    `💡 适合谁入：平时经常「${scenario}」的${audience}，属于${priceHook}，预算有限也能轻松搭出干净桌面。`,
    '',
    '📌 实用建议：拍摄时把光源放在斜上方 45° 位置，人脸立体感会自然很多～你们平时拍视频最头疼光线还是收音？评论区聊聊👇',
    '#好物分享 #桌面改造 #效率神器 #自媒体拍摄 #居家好物'
  ].join('\n');

  const douyinCopy = [
    `【0-3秒 黄金钩子】还在为「${scenario}」画面发暗发黄发愁？别急着换几千块的相机，你可能只差一盏顺手的${productName}！`,
    `【3-12秒 痛点对比】以前顶灯直打，脸上有阴影还显疲惫；现在把这款${productName}打开，画面瞬间通透干净。`,
    `【12-24秒 核心卖点】你看它的 3 个实在设计：第一，${benefits[0] || '操作简单好上手'}；第二，${benefits[1] || '轻巧便携不占地'}；第三，${benefits[2] || '细节做工扎实耐用'}。`,
    `【24-32秒 场景转化】特别适合${audience}，属于${priceHook}。觉得实用记得先收藏，点下方小黄车看看详细规格！`
  ].join('\n\n');

  const amazonCopy = [
    `[SEO Title]`,
    `${productNameEn} — Compact Portable Lighting Setup for ${audienceEn}, Ideal for ${scenarioEn}`,
    '',
    `[5 Conversion-Focused Bullet Points (Policy-Safe)]`,
    `• NATURAL, EVEN ILLUMINATION: ${benefitsEn[0] || 'Balanced soft diffusion built for clear camera output'}.`,
    `• SPACE-SAVING FOLDABLE BUILD: ${benefitsEn[1] || 'Compact footprint engineered for tidy workstations and carry-on bags'}.`,
    `• EFFORTLESS DAILY POWER: ${benefitsEn[2] || 'Convenient USB-C power design keeps your desk clutter-free'}.`,
    `• BUILT FOR REAL WORKFLOWS: Designed specifically for ${audienceEn} handling ${scenarioEn} without bulky studio gear.`,
    `• THOUGHTFUL EVERYDAY UPGRADE: Delivers ${priceHookEn} with dependable quality and responsive customer support.`,
    '',
    `[Product Description]`,
    `Upgrade your everyday workspace with the ${productNameEn}. Engineered for ${audienceEn}, it turns ${scenarioEn} into a clean, repeatable setup in seconds—no complicated stands or harsh glare.`
  ].join('\n');

  const ttsCopy = [
    `[TikTok Shop 30s Script — EN]`,
    `• Hook (0-3s): "Stop blaming your phone camera for grainy videos—your lighting is doing 80% of the work."`,
    `• Problem (3-10s): "When you're doing ${scenarioEn}, overhead room lights leave harsh shadows everywhere."`,
    `• Demo (10-22s): "Switch on this ${productNameEn}: ${benefitsEn[0] || 'soft even glow'}. Fold it flat in 2 seconds (${benefitsEn[1] || 'fits right in your bag'}), and run it cable-free via USB-C."`,
    `• CTA (22-30s): "It's ${priceHookEn} for ${audienceEn}. Tap the yellow basket below to grab your desk upgrade!"`,
    '',
    `[Multilingual Quick Hook Cards]`,
    `• 日本語 (JP): 夜の撮影やオンライン会議の印象をワンタッチで明るく。${productNameEn}はコンパクトに折りたためて毎日使いやすい定番アイテムです。`,
    `• Español (ES): Mejora al instante la luz de tus videos y reuniones con ${productNameEn}: compacto, plegable y listo para usar en cualquier escritorio.`
  ].join('\n');

  const drafts = [
    { id: 'xhs', title: '小红书高赞种草笔记', platform: 'xhs', content: xhsCopy },
    { id: 'douyin', title: '抖音 30 秒高转化口播脚本', platform: 'douyin', content: douyinCopy },
    { id: 'amazon', title: 'Amazon / 独立站英文 Listing', platform: 'amazon', content: amazonCopy },
    { id: 'tiktok_shop', title: 'TikTok Shop 英文脚本 + 日/西多语言卡', platform: 'tiktok_shop', content: ttsCopy }
  ];

  return drafts.map((d) => ({
    ...d,
    audit: analyzeCopy(d.content, [d.platform])
  }));
}

/**
 * Format Markdown audit report for export.
 */
export function formatMarkdownReport(audit, fixedText = '') {
  const lines = [
    '# ComplianceCraft 合规质检报告',
    '',
    `- **安全评分**：${audit.score} / 100`,
    `- **风险等级**：${audit.riskLevel}`,
    `- **高危词命中**：${audit.highCount} 处`,
    `- **中危词命中**：${audit.mediumCount} 处`,
    `- **字数统计**：${audit.charCount}`,
    '',
    '## 命中明细与合规替代建议',
    ''
  ];

  if (audit.matches.length === 0) {
    lines.push('✅ 未检测到所选平台规则库中的高危或中危违禁词。');
  } else {
    lines.push('| 违禁词 | 平台 | 分类 | 级别 | 风险说明 | 建议安全替换 |');
    lines.push('|---|---|---|---|---|---|');
    for (const m of audit.matches) {
      lines.push(`| \`${m.matchedText}\` | ${m.platform} | ${m.category} | ${m.severity.toUpperCase()} | ${m.reason} | ${m.suggestion} |`);
    }
  }

  if (fixedText) {
    lines.push('', '## 一键合规改写结果', '', '```text', fixedText, '```');
  }

  return lines.join('\n');
}

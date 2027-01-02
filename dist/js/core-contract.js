(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG = root.ArtQuestRPG || {};

  const DISCLAIMER_TEXT =
    '声明：本游戏内所有虚拟等级（小白至虚拟院长）、教授称谓（虚拟助理/副/正教授）、虚拟知识头衔、徽章及每关虚拟证书均为游戏化美育学习激励，均不代表真实清华大学或清华美术学院学历、学位、职称、职位或官方资格。';

  const CERT_DISCLAIMER_TEXT =
    '原创游戏纪念证书 · 仅作虚拟美育学习留念，不代表真实学历、学位、职称或官方印章。';

  // 全局低饱和莫兰迪雅色体系（保持教学对比色在关卡画布内清晰可辨）
  const MORANDI = Object.freeze({
    bg: '#F3EFE8',
    bgSoft: '#EAE3D8',
    surface: '#FAF8F4',
    surfaceTint: '#F4F0EA',
    border: '#DBD2C5',
    ink: '#363138',
    inkMuted: '#68606B',
    inkLight: '#8D8590',
    purple: '#756482',
    purpleDeep: '#53455F',
    purpleSoft: '#ECE7F0',
    sage: '#6D857E',
    sageDeep: '#4E665F',
    sageSoft: '#E6EFEC',
    rose: '#B27D70',
    roseDeep: '#8F5D51',
    roseSoft: '#F4E8E4',
    blue: '#697D91',
    blueSoft: '#E8EEF3',
    gold: '#B69B74',
    goldDeep: '#8A704B',
    goldSoft: '#F5EFE3',
    brick: '#A36363',
    brickSoft: '#F5E8E8'
  });

  const MIN_LEVEL_ID = 1;
  const MAX_LEVEL_ID = 200;
  const MAX_PHASE_ID = 40;
  const CORE_GRAD_LEVEL_ID = 20;

  const CHAPTERS = Object.freeze([
    Object.freeze({ id: 1, shortName: '第1章', name: '感知启蒙与毕业展', rangeLabel: '1～20关', phaseRangeLabel: '第1～4期', startId: 1, endId: 20, color: '#756482', subtitle: '冷暖配色、三分法与核心美育入门' }),
    Object.freeze({ id: 2, shortName: '第2章', name: '色彩进阶与光影法则', rangeLabel: '21～40关', phaseRangeLabel: '第5～8期', startId: 21, endId: 40, color: '#B27D70', subtitle: '光影明暗、色温叙事与高阶调和' }),
    Object.freeze({ id: 3, shortName: '第3章', name: '摄影构图与镜头语言', rangeLabel: '41～60关', phaseRangeLabel: '第9～12期', startId: 41, endId: 60, color: '#697D91', subtitle: '透视景深、黄金比例与视觉节奏' }),
    Object.freeze({ id: 4, shortName: '第4章', name: '平面排版与信息秩序', rangeLabel: '61～80关', phaseRangeLabel: '第13～16期', startId: 61, endId: 80, color: '#5F6E82', subtitle: '网格层级、字号韵律与版面留白' }),
    Object.freeze({ id: 5, shortName: '第5章', name: '家居软装与空间氛围', rangeLabel: '81～100关', phaseRangeLabel: '第17～20期', startId: 81, endId: 100, color: '#8A7665', subtitle: '材质肌理、层次灯光与居家比例' }),
    Object.freeze({ id: 6, shortName: '第6章', name: '东方意境与器物美学', rangeLabel: '101～120关', phaseRangeLabel: '第21～24期', startId: 101, endId: 120, color: '#6D857E', subtitle: '宋瓷釉色、气韵留白与节气造景' }),
    Object.freeze({ id: 7, shortName: '第7章', name: '穿搭造型与色彩诊断', rangeLabel: '121～140关', phaseRangeLabel: '第25～28期', startId: 121, endId: 140, color: '#9A6E78', subtitle: '冷暖诊断、廓形平衡与场合搭配' }),
    Object.freeze({ id: 8, shortName: '第8章', name: '数字界面与视觉传达', rangeLabel: '141～160关', phaseRangeLabel: '第29～32期', startId: 141, endId: 160, color: '#5D7A8A', subtitle: '图标规范、对比可读与界面秩序' }),
    Object.freeze({ id: 9, shortName: '第9章', name: '公共艺术与城市美学', rangeLabel: '161～180关', phaseRangeLabel: '第33～36期', startId: 161, endId: 180, color: '#7A8570', subtitle: '街角焕新、导视系统与城艺共生' }),
    Object.freeze({ id: 10, shortName: '第10章', name: '大师终章与双年总策展', rangeLabel: '181～200关', phaseRangeLabel: '第37～40期', startId: 181, endId: 200, color: '#9A805A', subtitle: '跨界融通、展陈叙事与双年终章' })
  ]);

  const EXTRA_PHASE_NAMES = Object.freeze([
    '光影基础', '明暗调性', '对比和谐', '光色综合',
    '取景几何', '景深视线', '瞬间节奏', '组照叙事',
    '网格秩序', '字号层级', '图文留白', '出版编排',
    '材质肌理', '灯光层次', '动线比例', '空间焕新',
    '留白气韵', '器型釉色', '节气雅集', '东方营造',
    '肤色冷暖', '廓形比例', '材质叠搭', '场合造型',
    '图标系统', '对比可读', '卡片布局', '体验传达',
    '导视秩序', '街角雕塑', '光影建筑', '城艺共生',
    '观念提炼', '展陈动线', '跨界融合', '双年终章'
  ]);

  function clampByte(n) {
    return Math.max(0, Math.min(255, Math.round(n)));
  }

  function shiftHexColor(hex, delta) {
    const cleaned = String(hex || '#756482').replace('#', '');
    if (cleaned.length !== 6) {
      return '#756482';
    }
    const r = clampByte(parseInt(cleaned.slice(0, 2), 16) + delta);
    const g = clampByte(parseInt(cleaned.slice(2, 4), 16) + delta);
    const b = clampByte(parseInt(cleaned.slice(4, 6), 16) + delta);
    const toHex = function (v) { return v.toString(16).padStart(2, '0'); };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  function buildPhases() {
    const list = [
      Object.freeze({ id: 1, shortName: '第一期', name: '感知启蒙', rangeLabel: '1～5关', color: '#756482' }),
      Object.freeze({ id: 2, shortName: '第二期', name: '法则进阶', rangeLabel: '6～10关', color: '#6D857E' }),
      Object.freeze({ id: 3, shortName: '第三期', name: '意境表达', rangeLabel: '11～15关', color: '#B27D70' }),
      Object.freeze({ id: 4, shortName: '第四期', name: '融通策展', rangeLabel: '16～20关', color: '#697D91' })
    ];
    for (let p = 5; p <= MAX_PHASE_ID; p += 1) {
      const start = (p - 1) * 5 + 1;
      const end = p * 5;
      const chIndex = Math.floor((p - 1) / 4);
      const localStep = (p - 1) % 4;
      const chapter = CHAPTERS[chIndex] || CHAPTERS[0];
      const delta = (localStep - 1) * 10;
      list.push(Object.freeze({
        id: p,
        shortName: `第${p}期`,
        name: EXTRA_PHASE_NAMES[p - 5] || `进阶${p}`,
        rangeLabel: `${start}～${end}关`,
        color: shiftHexColor(chapter.color, delta)
      }));
    }
    return Object.freeze(list);
  }

  const PHASES = buildPhases();

  const DIMENSIONS = Object.freeze({
    color: Object.freeze({ id: 'color', name: '色彩', color: '#996457', bg: '#F4E8E4' }),
    composition: Object.freeze({ id: 'composition', name: '构图', color: '#506A62', bg: '#E6EFEC' }),
    expression: Object.freeze({ id: 'expression', name: '视觉表达', color: '#5E4E6B', bg: '#ECE7F0' }),
    daily: Object.freeze({ id: 'daily', name: '日常审美', color: '#876F4B', bg: '#F5EFE3' })
  });

  const MECHANIC_TYPES = Object.freeze([
    'color_tuner',
    'composition_frame',
    'visual_choice',
    'makeover_workshop'
  ]);

  const SCENE_PRESETS = Object.freeze([
    'tea_vs_ice',
    'travel_portrait_thirds',
    'community_poster_hierarchy',
    'outfit_three_colors',
    'desk_corner_order',
    'living_room_60_30_10',
    'tree_balance_scale',
    'tea_box_whitespace',
    'dish_triangle_plating',
    'clean_slide_redesign',
    'morandi_poster',
    'corridor_leading_lines',
    'shape_psychology_logos',
    'home_three_layer_lighting',
    'solar_term_poster',
    'subway_sign_contrast',
    'window_frame_depth',
    'minimal_swallow_symbol',
    'street_corner_renewal',
    'graduation_exhibition_curation'
  ]);

  const RANK_LADDER = Object.freeze([
    Object.freeze({ clearedCount: 0, rankName: '小白', rankFullTitle: '小白（初入画室）', tierGroup: '启蒙', milestoneMessage: '欢迎推开虚拟清华大学美术学院大门！' }),
    Object.freeze({ clearedCount: 1, rankName: '小白', rankFullTitle: '小白（审美开眼）', tierGroup: '启蒙', milestoneMessage: '破冰首胜！正式开启虚拟清华美院审美之旅。' }),
    Object.freeze({ clearedCount: 2, rankName: '本科一', rankFullTitle: '本科一（虚拟本科一年级）', tierGroup: '本科', milestoneMessage: '成功通过虚拟的清华大学美术学院一年级！' }),
    Object.freeze({ clearedCount: 3, rankName: '本科二', rankFullTitle: '本科二（虚拟本科二年级）', tierGroup: '本科', milestoneMessage: '成功通过虚拟的清华大学美术学院二年级！' }),
    Object.freeze({ clearedCount: 4, rankName: '本科三', rankFullTitle: '本科三（虚拟本科三年级）', tierGroup: '本科', milestoneMessage: '成功通过虚拟的清华大学美术学院三年级！' }),
    Object.freeze({ clearedCount: 5, rankName: '本科四', rankFullTitle: '本科四（虚拟本科四年级）', tierGroup: '本科', milestoneMessage: '成功通过虚拟的清华大学美术学院四年级！' }),
    Object.freeze({ clearedCount: 6, rankName: '研究生一', rankFullTitle: '研究生一（虚拟研究生一年级）', tierGroup: '研究生', milestoneMessage: '成功通过虚拟的清华大学美术学院研究生一年级！' }),
    Object.freeze({ clearedCount: 7, rankName: '研究生二', rankFullTitle: '研究生二（虚拟研究生二年级）', tierGroup: '研究生', milestoneMessage: '成功通过虚拟的清华大学美术学院研究生二年级！' }),
    Object.freeze({ clearedCount: 8, rankName: '研究生三', rankFullTitle: '研究生三（虚拟研究生三年级）', tierGroup: '研究生', milestoneMessage: '成功通过虚拟的清华大学美术学院研究生三年级！' }),
    Object.freeze({ clearedCount: 9, rankName: '博士', rankFullTitle: '博士（虚拟博士候选人）', tierGroup: '博士', milestoneMessage: '成功晋级虚拟的清华大学美术学院博士阶段！' }),
    Object.freeze({ clearedCount: 10, rankName: '博一', rankFullTitle: '博一（虚拟博士一年级）', tierGroup: '博士', milestoneMessage: '成功通过虚拟的清华大学美术学院博一！' }),
    Object.freeze({ clearedCount: 11, rankName: '博二', rankFullTitle: '博二（虚拟博士二年级）', tierGroup: '博士', milestoneMessage: '成功通过虚拟的清华大学美术学院博二！' }),
    Object.freeze({ clearedCount: 12, rankName: '博三', rankFullTitle: '博三（虚拟博士三年级）', tierGroup: '博士', milestoneMessage: '成功通过虚拟的清华大学美术学院博三！' }),
    Object.freeze({ clearedCount: 13, rankName: '博四', rankFullTitle: '博四（虚拟博士四年级）', tierGroup: '博士', milestoneMessage: '成功通过虚拟的清华大学美术学院博四！' }),
    Object.freeze({ clearedCount: 14, rankName: '博五', rankFullTitle: '博五（虚拟博士五年级）', tierGroup: '博士', milestoneMessage: '成功通过虚拟的清华大学美术学院博五！' }),
    Object.freeze({ clearedCount: 15, rankName: '博六', rankFullTitle: '博六（虚拟博士六年级）', tierGroup: '博士', milestoneMessage: '成功通过虚拟的清华大学美术学院博六！' }),
    Object.freeze({ clearedCount: 16, rankName: '博七', rankFullTitle: '博七（虚拟博士七年级）', tierGroup: '博士', milestoneMessage: '成功通过虚拟的清华大学美术学院博七！' }),
    Object.freeze({ clearedCount: 17, rankName: '教授一（虚拟助理教授）', rankFullTitle: '教授一 · 虚拟美术学助理教授', tierGroup: '教授', milestoneMessage: '晋升虚拟的清华美术学院美术学助理教授（教授一）！' }),
    Object.freeze({ clearedCount: 18, rankName: '教授二（虚拟副教授）', rankFullTitle: '教授二 · 虚拟美术学副教授', tierGroup: '教授', milestoneMessage: '晋升虚拟的清华美术学院美术学副教授（教授二）！' }),
    Object.freeze({ clearedCount: 19, rankName: '教授三（虚拟正教授）', rankFullTitle: '教授三 · 虚拟美术学正教授', tierGroup: '教授', milestoneMessage: '恭喜成为虚拟的清华美术学院美术学教授（教授三）！' }),
    Object.freeze({ clearedCount: 20, rankName: '院长', rankFullTitle: '虚拟院长（虚拟美术学教授）', tierGroup: '院长', milestoneMessage: '圆满毕业！已成为虚拟的清华美术学院美术学教授暨虚拟院长！' })
  ]);

  const MASTER_CHAPTER_TIERS = Object.freeze([
    Object.freeze({ group: '彩光研修', stages: ['观光者', '调色师', '光影匠', '色律导师'] }),
    Object.freeze({ group: '镜语研习', stages: ['取景手', '光圈客', '构图师', '镜语导师'] }),
    Object.freeze({ group: '版式匠心', stages: ['排印手', '网格师', '编排匠', '版式导师'] }),
    Object.freeze({ group: '空间造境', stages: ['软装客', '光氛师', '置景匠', '空间导师'] }),
    Object.freeze({ group: '东方雅集', stages: ['寻器人', '品釉客', '意境师', '雅集导师'] }),
    Object.freeze({ group: '造型顾问', stages: ['辨色手', '廓形师', '搭配客', '造型导师'] }),
    Object.freeze({ group: '界面架构', stages: ['符标手', '排版师', '交互匠', '界面导师'] }),
    Object.freeze({ group: '城艺营造', stages: ['街景客', '导视师', '公艺匠', '城艺导师'] }),
    Object.freeze({ group: '双年总策', stages: ['策展人', '主策展', '艺评官', '双年荣誉'] })
  ]);

  function buildMasterRankLadder() {
    const entries = [];
    for (let cleared = 21; cleared <= MAX_LEVEL_ID; cleared += 1) {
      const offset = cleared - 21;
      const tierIdx = Math.floor(offset / 20);
      const inChapter = offset % 20;
      const stageIdx = Math.floor(inChapter / 5);
      const stepNum = (inChapter % 5) + 1;
      const tier = MASTER_CHAPTER_TIERS[tierIdx];
      const chapter = CHAPTERS[tierIdx + 1];
      const stageLabel = tier.stages[stageIdx];
      const isGrandFinale = cleared === MAX_LEVEL_ID;
      entries.push(Object.freeze({
        clearedCount: cleared,
        rankName: isGrandFinale ? '双年总策·大满贯' : `${stageLabel}·${stepNum}阶`,
        rankFullTitle: isGrandFinale
          ? '虚拟双年总策展人（二百关大满贯）'
          : `虚拟${tier.group} · ${stageLabel}第${stepNum}阶`,
        tierGroup: tier.group,
        chapterId: chapter.id,
        milestoneMessage: isGrandFinale
          ? '圆满通关 200 关！荣膺虚拟美院双年总策展人（原创游戏荣誉称号）！'
          : `已通关第 ${cleared} 关，晋升虚拟「${chapter.name}」${stageLabel}第${stepNum}阶！`
      }));
    }
    return Object.freeze(entries);
  }

  const MASTER_RANK_LADDER = buildMasterRankLadder();

  // 5 款原创莫兰迪纪念证书画框皮肤（虚拟金币装扮，不复制真实毕业证）
  const CERTIFICATE_FRAMES = Object.freeze([
    Object.freeze({ id: 'paper_classic', name: '宣纸紫荆框', cost: 0, border: '#8D7B9B', accent: '#B69B74', bg: '#FAF7F1' }),
    Object.freeze({ id: 'celadon_mist', name: '青瓷雾松框', cost: 60, border: '#627B74', accent: '#9BB2A9', bg: '#F2F6F4' }),
    Object.freeze({ id: 'terracotta_gold', name: '陶土流金框', cost: 120, border: '#9E6B5E', accent: '#C4A573', bg: '#FBF5EE' }),
    Object.freeze({ id: 'dunhuang_ochre', name: '敦煌赭石框', cost: 180, border: '#A36D4B', accent: '#D0A56E', bg: '#FBF4E8' }),
    Object.freeze({ id: 'bauhaus_prism', name: '包豪斯棱镜框', cost: 260, border: '#4F6278', accent: '#B87A6B', bg: '#F4F5F7' })
  ]);

  // 20 枚独一无二的莫兰迪徽章
  const BADGE_DESIGNS = Object.freeze({
    1: { bg: '#7A6B85', rim: '#E5D5BF', motif: '<path d="M24 10 C32 22 36 27 36 33 A12 12 0 0 1 12 33 C12 27 16 22 24 10 Z" fill="#CFA187"/><path d="M24 10 C19 19 15 26 15 33 A9 9 0 0 0 24 42 Z" fill="#8EA7B8"/>' },
    2: { bg: '#637B7B', rim: '#E5D8C5', motif: '<rect x="11" y="13" width="26" height="22" rx="2" fill="none" stroke="#F7F3EC" stroke-width="2"/><line x1="19.6" y1="13" x2="19.6" y2="35" stroke="#F7F3EC" stroke-opacity="0.72" stroke-width="1.4"/><line x1="28.3" y1="13" x2="28.3" y2="35" stroke="#F7F3EC" stroke-opacity="0.72" stroke-width="1.4"/><line x1="11" y1="20.3" x2="37" y2="20.3" stroke="#F7F3EC" stroke-opacity="0.72" stroke-width="1.4"/><line x1="11" y1="27.6" x2="37" y2="27.6" stroke="#F7F3EC" stroke-opacity="0.72" stroke-width="1.4"/><circle cx="28.3" cy="20.3" r="3.4" fill="#D4B483"/>' },
    3: { bg: '#736580', rim: '#E7D6C2', motif: '<polygon points="24,10 38,36 10,36" fill="none" stroke="#F3E8DA" stroke-width="1.8"/><rect x="15" y="18" width="18" height="4.5" rx="2" fill="#CFA187"/><rect x="17" y="25" width="14" height="2.8" rx="1.4" fill="#F7F3EC"/><rect x="20" y="30" width="8" height="2.2" rx="1.1" fill="#F7F3EC" fill-opacity="0.8"/>' },
    4: { bg: '#68788A', rim: '#E4D7C5', motif: '<rect x="11" y="15" width="12" height="20" rx="3" fill="#E6DDD0" transform="rotate(-10 17 25)"/><rect x="18" y="13" width="12" height="22" rx="3" fill="#899CAE"/><rect x="25" y="16" width="12" height="19" rx="3" fill="#C49080" transform="rotate(10 31 25)"/>' },
    5: { bg: '#8A7063', rim: '#E8DAC6', motif: '<line x1="10" y1="32" x2="38" y2="32" stroke="#F7F2EA" stroke-width="2.6" stroke-linecap="round"/><path d="M18 32 L18 19 L25 14 L30 19 L21 19" fill="none" stroke="#F7F2EA" stroke-width="2"/><polygon points="25,19 34,25 22,25" fill="#D9BE8C"/><rect x="12" y="24" width="4" height="8" rx="1" fill="#9BB3A6"/>' },
    6: { bg: '#677E7A', rim: '#E6D8C2', motif: '<circle cx="24" cy="24" r="13" fill="none" stroke="#EAE2D6" stroke-width="5"/><path d="M24 11 A13 13 0 1 1 11.6 28.1" fill="none" stroke="#E5DCD0" stroke-width="5"/><path d="M11.6 28.1 A13 13 0 0 1 18.2 12.4" fill="none" stroke="#7A9492" stroke-width="5"/><path d="M18.2 12.4 A13 13 0 0 1 24 11" fill="none" stroke="#C58B78" stroke-width="5"/>' },
    7: { bg: '#667686', rim: '#E6D8C3', motif: '<line x1="11" y1="26" x2="37" y2="21" stroke="#F7F3EC" stroke-width="2.2" stroke-linecap="round"/><polygon points="24,23.5 20,35 28,35" fill="#DFD1BA"/><circle cx="15" cy="22" r="5" fill="#9AB2A4"/><circle cx="34" cy="18" r="2.7" fill="#CC9783"/>' },
    8: { bg: '#6E7A72', rim: '#E7DDD0', motif: '<rect x="12" y="12" width="24" height="24" rx="4" fill="#F4EFE7"/><path d="M12 31 Q19 23 25 28 T36 27 L36 36 L12 36 Z" fill="#899C91"/><circle cx="29" cy="19" r="3" fill="#B87A6B"/>' },
    9: { bg: '#8C6F65', rim: '#E9DCC8', motif: '<circle cx="24" cy="24" r="14" fill="#F7F2EA"/><circle cx="24" cy="24" r="10.5" fill="none" stroke="#CFC2B2" stroke-width="1.2"/><circle cx="24" cy="18" r="3.4" fill="#BE8472"/><circle cx="19" cy="27" r="3.4" fill="#8CA691"/><circle cx="29" cy="27" r="3.4" fill="#D1B482"/>' },
    10: { bg: '#6B7285', rim: '#E5D8C6', motif: '<rect x="10" y="13" width="28" height="22" rx="3" fill="#F7F3EC"/><rect x="14" y="17" width="9" height="14" rx="1.5" fill="#8393AC"/><rect x="25" y="17" width="9" height="6" rx="1.5" fill="#C7907B"/><rect x="25" y="25" width="9" height="6" rx="1.5" fill="#B7BFCC"/>' },
    11: { bg: '#7A8385', rim: '#E7DDD1', motif: '<path d="M9 33 Q17 20 25 27 Q32 16 39 29 L39 36 L9 36 Z" fill="#C8B9AC"/><path d="M9 34 Q18 25 27 31 Q33 24 39 33 L39 36 L9 36 Z" fill="#95A6A8"/><circle cx="19" cy="16" r="4" fill="#E3DAD2"/>' },
    12: { bg: '#64747F', rim: '#E7D9C6', motif: '<path d="M11 36 L22 14 L26 14 L37 36 Z" fill="#DCE2E5" fill-opacity="0.24"/><line x1="11" y1="36" x2="22" y2="14" stroke="#F6F0E6" stroke-width="2"/><line x1="37" y1="36" x2="26" y2="14" stroke="#F6F0E6" stroke-width="2"/><line x1="16" y1="36" x2="23.5" y2="14" stroke="#D7B289" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="24" cy="14" r="2.6" fill="#D7B289"/>' },
    13: { bg: '#7D6A80', rim: '#E9DCD0', motif: '<circle cx="19" cy="24" r="7.5" fill="#DFC3AF"/><rect x="22" y="16" width="12" height="12" rx="4" fill="#9BB9B5" fill-opacity="0.92"/><polygon points="24,13 30,24 18,24" fill="#EFE5D9" fill-opacity="0.88"/>' },
    14: { bg: '#5E586E', rim: '#E7D3B1', motif: '<circle cx="24" cy="22" r="13" fill="#DEC294" fill-opacity="0.24"/><circle cx="24" cy="22" r="8.5" fill="#DEC294" fill-opacity="0.46"/><circle cx="24" cy="22" r="4.2" fill="#F8EED9"/><path d="M15 35 L33 35" stroke="#E7D3B1" stroke-width="2.2" stroke-linecap="round"/>' },
    15: { bg: '#946B5F', rim: '#E9DCC6', motif: '<circle cx="26" cy="19" r="7" fill="#EBDAC0"/><path d="M16 36 Q18 24 22 18" fill="none" stroke="#4D423F" stroke-width="1.8"/><path d="M19 36 Q23 26 28 23" fill="none" stroke="#4D423F" stroke-width="1.5"/><rect x="13" y="14" width="6" height="9" rx="1" fill="#B66B5D"/>' },
    16: { bg: '#4E5F6E', rim: '#E3CFA6', motif: '<polygon points="24,10 38,34 10,34" fill="#F6F2EB"/><polygon points="24,10 38,34 24,34" fill="#32414F"/><rect x="17" y="25" width="14" height="3.2" rx="1.6" fill="#D9BE87"/>' },
    17: { bg: '#62766F', rim: '#E6D8C2', motif: '<path d="M15 12 Q24 9 33 12 Q38 24 33 36 Q24 39 15 36 Q10 24 15 12 Z" fill="#F3EFE8" stroke="#C7B69F" stroke-width="2"/><circle cx="24" cy="22" r="5" fill="#C79680" fill-opacity="0.86"/><path d="M15 33 Q24 25 33 33 Z" fill="#779186"/>' },
    18: { bg: '#626F7F', rim: '#E7D9C6', motif: '<path d="M11 26 Q19 14 27 20 Q33 13 38 15 Q32 22 26 25 Q22 33 15 35 Q19 29 18 26 Z" fill="#F6F2EB"/><circle cx="31.5" cy="18" r="1.4" fill="#626F7F"/>' },
    19: { bg: '#7E7064', rim: '#E8D9C5', motif: '<path d="M10 21 L24 12 L38 21" fill="none" stroke="#E7CEB5" stroke-width="2.6" stroke-linejoin="round"/><rect x="14" y="21" width="20" height="14" rx="1.5" fill="#E6DDD0"/><rect x="20" y="25" width="8" height="10" fill="#9D7D69"/><circle cx="14" cy="31" r="4" fill="#89A28D"/><circle cx="34" cy="32" r="3.5" fill="#98AE98"/>' },
    20: { bg: '#6C5A7A', rim: '#E4CE9F', motif: '<polygon points="10,28 15,15 24,23 33,15 38,28 34,34 14,34" fill="#DEC48E"/><circle cx="15" cy="14" r="2.5" fill="#F7EED7"/><circle cx="24" cy="12" r="3" fill="#F7EED7"/><circle cx="33" cy="14" r="2.5" fill="#F7EED7"/><circle cx="24" cy="28" r="3" fill="#7B6A86"/>' }
  });

  // 20 只审美迷障怪专属几何配色与轮廓特征（可爱趣味、莫兰迪调性）
  const MONSTER_STYLES = Object.freeze([
    { shape: 'blob', body: '#7C9BB0', horn: '#B9CFDC', cheek: '#5B768A' },
    { shape: 'square', body: '#8D7C97', horn: '#C6B7CF', cheek: '#6B5A75' },
    { shape: 'spiky', body: '#9B7D72', horn: '#CEB4A9', cheek: '#7A5F55' },
    { shape: 'blob', body: '#A67A73', horn: '#D8B78C', cheek: '#7B8F9A' },
    { shape: 'square', body: '#8C7A68', horn: '#C8B9A6', cheek: '#6E5E4F' },
    { shape: 'diamond', body: '#6D857E', horn: '#C59A84', cheek: '#516660' },
    { shape: 'tilt', body: '#718293', horn: '#B8C4CF', cheek: '#536270' },
    { shape: 'square', body: '#858D82', horn: '#C7CEBF', cheek: '#656D62' },
    { shape: 'blob', body: '#A37B67', horn: '#D9C2A0', cheek: '#7E5B49' },
    { shape: 'spiky', body: '#767E91', horn: '#C89885', cheek: '#596071' },
    { shape: 'diamond', body: '#7C9099', horn: '#D99E91', cheek: '#5A6C75' },
    { shape: 'tilt', body: '#6B7E8C', horn: '#B7C7D1', cheek: '#4E5E6A' },
    { shape: 'spiky', body: '#8B6C7D', horn: '#C9B1BD', cheek: '#674D5C' },
    { shape: 'blob', body: '#5D5A6E', horn: '#DBC59A', cheek: '#423F50' },
    { shape: 'diamond', body: '#9A6F62', horn: '#DFC7A2', cheek: '#735045' },
    { shape: 'square', body: '#6D767E', horn: '#A6B0B8', cheek: '#505860' },
    { shape: 'tilt', body: '#677E76', horn: '#B8C9C2', cheek: '#4A5F57' },
    { shape: 'spiky', body: '#6E7A88', horn: '#BAC4CF', cheek: '#525C68' },
    { shape: 'square', body: '#8C7A69', horn: '#B4C2AE', cheek: '#68594B' },
    { shape: 'crown', body: '#6E5A7C', horn: '#DFC48F', cheek: '#4F3E5B' }
  ]);

  const levelRegistry = new Map();

  function assertStringMaxLen(value, fieldName, maxLen, levelLabel) {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new Error(`关卡 ${levelLabel} 字段 "${fieldName}" 不能为空`);
    }
    if (value.trim().length > maxLen) {
      throw new Error(`关卡 ${levelLabel} 字段 "${fieldName}" 超过手机精简上限 ${maxLen} 字（当前 ${value.trim().length} 字）：${value}`);
    }
  }

  function assertPlainObject(value, fieldName, levelLabel) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      throw new Error(`关卡 ${levelLabel} 字段 "${fieldName}" 必须为对象`);
    }
  }

  function validateColorTuner(config, levelLabel) {
    if (!Array.isArray(config.controls) || config.controls.length < 2) {
      throw new Error(`关卡 ${levelLabel} color_tuner 至少需要 2 个滑块控件`);
    }
    const ids = new Set();
    for (let i = 0; i < config.controls.length; i += 1) {
      const ctrl = config.controls[i];
      assertStringMaxLen(ctrl.id, 'controls[].id', 32, levelLabel);
      assertStringMaxLen(ctrl.label, 'controls[].label', 12, levelLabel);
      if (typeof ctrl.min !== 'number' || typeof ctrl.max !== 'number' || ctrl.min >= ctrl.max) {
        throw new Error(`关卡 ${levelLabel} 控件 ${ctrl.id} 范围无效`);
      }
      if (typeof ctrl.initial !== 'number' || ctrl.initial < ctrl.min || ctrl.initial > ctrl.max) {
        throw new Error(`关卡 ${levelLabel} 控件 ${ctrl.id} initial 越界`);
      }
      ids.add(ctrl.id);
    }
    assertPlainObject(config.targetRule, 'targetRule', levelLabel);
    if (!Array.isArray(config.targetRule.ranges) || config.targetRule.ranges.length === 0) {
      throw new Error(`关卡 ${levelLabel} targetRule.ranges 不能为空`);
    }
    for (let i = 0; i < config.targetRule.ranges.length; i += 1) {
      const r = config.targetRule.ranges[i];
      if (!ids.has(r.controlId)) {
        throw new Error(`关卡 ${levelLabel} targetRule 引用不存在控件 ${r.controlId}`);
      }
      assertStringMaxLen(r.lowFeedback, 'lowFeedback', 32, levelLabel);
      assertStringMaxLen(r.highFeedback, 'highFeedback', 32, levelLabel);
    }
    if (config.targetRule.minDiff) {
      const d = config.targetRule.minDiff;
      if (!ids.has(d.higherId) || !ids.has(d.lowerId)) {
        throw new Error(`关卡 ${levelLabel} minDiff 引用不存在控件`);
      }
      assertStringMaxLen(d.failFeedback, 'minDiff.failFeedback', 36, levelLabel);
    }
    assertPlainObject(config.samplePassValues, 'samplePassValues', levelLabel);
    assertPlainObject(config.sampleFailValues, 'sampleFailValues', levelLabel);
  }

  function validateCompositionFrame(config, levelLabel) {
    if (!Array.isArray(config.spots) || config.spots.length !== 4) {
      throw new Error(`关卡 ${levelLabel} composition_frame 必须有 4 个落点`);
    }
    let correct = 0;
    const seen = new Set();
    for (let i = 0; i < config.spots.length; i += 1) {
      const spot = config.spots[i];
      if (seen.has(spot.id)) {
        throw new Error(`关卡 ${levelLabel} 落点 ID 重复: ${spot.id}`);
      }
      seen.add(spot.id);
      assertStringMaxLen(spot.label, 'spots[].label', 8, levelLabel);
      assertStringMaxLen(spot.feedback, 'spots[].feedback', 30, levelLabel);
      if (typeof spot.xPercent !== 'number' || typeof spot.yPercent !== 'number') {
        throw new Error(`关卡 ${levelLabel} 落点坐标必须为数字`);
      }
      if (spot.isCorrect === true) {
        correct += 1;
      }
    }
    if (correct !== 1) {
      throw new Error(`关卡 ${levelLabel} composition_frame 须恰好 1 个正确落点`);
    }
  }

  function validateVisualChoice(config, levelLabel) {
    if (!Array.isArray(config.cards) || config.cards.length !== 4) {
      throw new Error(`关卡 ${levelLabel} visual_choice 必须有 4 张卡片`);
    }
    let correct = 0;
    const seen = new Set();
    for (let i = 0; i < config.cards.length; i += 1) {
      const card = config.cards[i];
      if (seen.has(card.id) || seen.has(card.visualVariant)) {
        throw new Error(`关卡 ${levelLabel} 卡片 ID/variant 重复`);
      }
      seen.add(card.id);
      seen.add(card.visualVariant);
      assertStringMaxLen(card.title, 'cards[].title', 8, levelLabel);
      assertStringMaxLen(card.feedback, 'cards[].feedback', 30, levelLabel);
      if (card.isCorrect === true) {
        correct += 1;
      }
    }
    if (correct !== 1) {
      throw new Error(`关卡 ${levelLabel} visual_choice 须恰好 1 个正确卡片`);
    }
  }

  function validateMakeoverWorkshop(config, levelLabel) {
    if (!Array.isArray(config.aspects) || config.aspects.length < 3) {
      throw new Error(`关卡 ${levelLabel} makeover_workshop 至少 3 个维度`);
    }
    for (let i = 0; i < config.aspects.length; i += 1) {
      const aspect = config.aspects[i];
      assertStringMaxLen(aspect.label, 'aspects[].label', 8, levelLabel);
      if (!Array.isArray(aspect.options) || aspect.options.length < 3) {
        throw new Error(`关卡 ${levelLabel} 维度 ${aspect.id} 至少 3 项`);
      }
      let best = 0;
      const optMap = new Map();
      for (let j = 0; j < aspect.options.length; j += 1) {
        const opt = aspect.options[j];
        assertStringMaxLen(opt.label, 'options[].label', 8, levelLabel);
        assertStringMaxLen(opt.feedback, 'options[].feedback', 30, levelLabel);
        optMap.set(opt.id, opt);
        if (opt.isBest === true) {
          best += 1;
        }
      }
      if (best !== 1) {
        throw new Error(`关卡 ${levelLabel} 维度 ${aspect.id} 须恰好 1 个最佳选项`);
      }
      const initOpt = optMap.get(aspect.initialOptionId);
      if (!initOpt || initOpt.isBest === true) {
        throw new Error(`关卡 ${levelLabel} 维度 ${aspect.id} initialOptionId 无效或已是最佳`);
      }
    }
  }

  function validateLevelSchema(level) {
    assertPlainObject(level, 'level', 'unknown');
    const label = String(level.id);
    if (!Number.isInteger(level.id) || level.id < MIN_LEVEL_ID || level.id > MAX_LEVEL_ID) {
      throw new Error(`关卡 ID 无效: ${label}`);
    }
    if (level.phase !== Math.ceil(level.id / 5)) {
      throw new Error(`关卡 ${label} phase 与 ID 不匹配`);
    }
    if (!Object.prototype.hasOwnProperty.call(DIMENSIONS, level.dimension)) {
      throw new Error(`关卡 ${label} 维度无效`);
    }
    if (!MECHANIC_TYPES.includes(level.mechanicType)) {
      throw new Error(`关卡 ${label} mechanicType 无效`);
    }
    assertPlainObject(level.mechanicConfig, 'mechanicConfig', label);
    if (!SCENE_PRESETS.includes(level.mechanicConfig.scenePreset)) {
      throw new Error(`关卡 ${label} scenePreset 无效: ${level.mechanicConfig.scenePreset}`);
    }
    // 严格执行手机端精简字数上限，杜绝大段文字堆积
    assertStringMaxLen(level.title, 'title', 14, label);
    assertStringMaxLen(level.bossName, 'bossName', 9, label);
    assertStringMaxLen(level.bossTaunt, 'bossTaunt', 26, label);
    assertStringMaxLen(level.taskPrompt, 'taskPrompt', 28, label);
    assertStringMaxLen(level.knowledgeTitle, 'knowledgeTitle', 14, label);
    assertStringMaxLen(level.badgeName, 'badgeName', 14, label);

    if (!Array.isArray(level.hints) || level.hints.length !== 2) {
      throw new Error(`关卡 ${label} hints 须为 2 条`);
    }
    assertStringMaxLen(level.hints[0], 'hints[0]', 32, label);
    assertStringMaxLen(level.hints[1], 'hints[1]', 36, label);

    assertPlainObject(level.explanation, 'explanation', label);
    assertStringMaxLen(level.explanation.summary, 'explanation.summary', 52, label);
    assertStringMaxLen(level.explanation.dailyTip, 'explanation.dailyTip', 52, label);
    assertStringMaxLen(level.explanation.deepNote, 'explanation.deepNote', 120, label);

    if (level.mechanicType === 'color_tuner') {
      validateColorTuner(level.mechanicConfig, label);
    } else if (level.mechanicType === 'composition_frame') {
      validateCompositionFrame(level.mechanicConfig, label);
    } else if (level.mechanicType === 'visual_choice') {
      validateVisualChoice(level.mechanicConfig, label);
    } else {
      validateMakeoverWorkshop(level.mechanicConfig, label);
    }
    return true;
  }

  function registerLevels(levels) {
    if (!Array.isArray(levels) || levels.length === 0) {
      throw new Error('registerLevels 参数必须为非空数组');
    }
    for (let i = 0; i < levels.length; i += 1) {
      validateLevelSchema(levels[i]);
      if (levelRegistry.has(levels[i].id)) {
        throw new Error(`重复注册关卡 ID: ${levels[i].id}`);
      }
      levelRegistry.set(levels[i].id, levels[i]);
    }
    return levelRegistry.size;
  }

  function getAllLevels() {
    return Array.from(levelRegistry.values()).sort(function (a, b) {
      return a.id - b.id;
    });
  }

  function getLevelById(id) {
    const found = levelRegistry.get(Number(id));
    if (!found) {
      throw new Error(`未找到关卡 ID: ${id}`);
    }
    return found;
  }

  function getPhaseById(id) {
    return PHASES.find(function (p) { return p.id === Number(id); }) || PHASES[0];
  }

  function getChapterById(id) {
    return CHAPTERS.find(function (c) { return c.id === Number(id); }) || CHAPTERS[0];
  }

  function getChapterByLevelId(levelId) {
    const safe = Math.max(MIN_LEVEL_ID, Math.min(MAX_LEVEL_ID, Math.floor(Number(levelId) || 1)));
    const idx = Math.floor((safe - 1) / 20);
    return CHAPTERS[idx] || CHAPTERS[0];
  }

  function getDimensionMeta(dimId) {
    return DIMENSIONS[dimId] || DIMENSIONS.color;
  }

  function getRankByClearedCount(count) {
    const safe = Number.isFinite(Number(count)) ? Math.max(0, Math.min(20, Math.floor(Number(count)))) : 0;
    return RANK_LADDER[safe];
  }

  function getLevelTargetRank(levelId) {
    const safe = Math.max(1, Math.min(20, Math.floor(Number(levelId) || 1)));
    return RANK_LADDER[safe];
  }

  function getExtendedRankByClearedCount(clearedCount) {
    const safe = Number.isFinite(Number(clearedCount))
      ? Math.max(0, Math.min(MAX_LEVEL_ID, Math.floor(Number(clearedCount))))
      : 0;
    if (safe <= CORE_GRAD_LEVEL_ID) {
      return RANK_LADDER[safe];
    }
    return MASTER_RANK_LADDER[safe - CORE_GRAD_LEVEL_ID - 1];
  }

  function getExtendedLevelTargetRank(levelId) {
    const safe = Math.max(MIN_LEVEL_ID, Math.min(MAX_LEVEL_ID, Math.floor(Number(levelId) || 1)));
    return getExtendedRankByClearedCount(safe);
  }

  function getFrameTheme(frameId) {
    return CERTIFICATE_FRAMES.find(function (f) { return f.id === frameId; }) || CERTIFICATE_FRAMES[0];
  }

  function buildCertificateCode(levelId) {
    const padded = levelId < 10 ? `0${levelId}` : String(levelId);
    return `THAA-RPG-P${Math.ceil(levelId / 5)}-L${padded}`;
  }

  function buildLevelCertificate(level, record, options) {
    const isObjOpts = options !== null && typeof options === 'object';
    const frameId = isObjOpts ? options.frameId : options;
    const targetRank = level.id > CORE_GRAD_LEVEL_ID
      ? getExtendedLevelTargetRank(level.id)
      : getLevelTargetRank(level.id);
    const phase = getPhaseById(level.phase);
    const chapter = getChapterByLevelId(level.id);
    const dim = getDimensionMeta(level.dimension);
    const frame = getFrameTheme(frameId);
    return {
      levelId: level.id,
      chapterId: chapter.id,
      chapterName: chapter.name,
      chapterLabel: `${chapter.shortName} · ${chapter.name}`,
      certificateCode: (record && record.certificateCode) || buildCertificateCode(level.id),
      certificateTitle: `第 ${level.id} 关 · 虚拟通关证书`,
      levelTitle: level.title,
      bossName: level.bossName,
      phaseLabel: `${phase.shortName} · ${phase.name}`,
      dimensionName: dim.name,
      stars: (record && record.stars) || 1,
      virtualRankTitle: targetRank.rankFullTitle,
      virtualRankShort: targetRank.rankName,
      milestoneMessage: targetRank.milestoneMessage,
      knowledgeTitle: level.knowledgeTitle,
      badgeName: level.badgeName,
      issuedAt: (record && record.lastClearedAt) || '',
      frame: frame,
      disclaimer: CERT_DISCLAIMER_TEXT
    };
  }

  // 原创莫兰迪风「清华美院学院大门」矢量插画（融合红砖清水墙、大台阶、几何格栅门廊、银杏紫荆树影与画室暖光）
  function renderAcademyGateSvg(options) {
    const opts = options || {};
    const isOpen = Boolean(opts.doorsOpen);
    const leftDoorX = isOpen ? 228 : 272;
    const rightDoorX = isOpen ? 366 : 322;
    const glowOpacity = isOpen ? '0.96' : '0.36';
    const seamGlowOpacity = isOpen ? '0' : '0.52';

    const interiorStudio = isOpen
      ? [
          // 门洞内暖光画室微缩内景（画架 + 莫兰迪几何挂画）
          '<rect x="272" y="132" width="96" height="114" rx="2" fill="url(#ag-interior)"/>',
          '<rect x="290" y="146" width="60" height="44" rx="2" fill="#FAF6EE" stroke="#9C8B7A" stroke-width="1.2"/>',
          '<circle cx="312" cy="166" r="10" fill="#B27D70" fill-opacity="0.88"/>',
          '<path d="M292,188 Q320,164 348,184 L348,190 L292,190 Z" fill="#6D857E"/>',
          // 画架剪影
          '<line x1="308" y1="246" x2="318" y2="198" stroke="#6E5245" stroke-width="2" stroke-linecap="round"/>',
          '<line x1="332" y1="246" x2="322" y2="198" stroke="#6E5245" stroke-width="2" stroke-linecap="round"/>',
          '<rect x="304" y="200" width="32" height="24" rx="1.5" fill="#FBF8F1" stroke="#8C745D" stroke-width="1.2"/>',
          '<circle cx="320" cy="212" r="5" fill="#D4AE6E"/>',
          // 倾泻向台阶的金色迎宾光束
          '<polygon points="274,134 366,134 434,292 206,292" fill="url(#ag-beam)"/>'
        ].join('')
      : [
          '<rect x="272" y="132" width="96" height="114" rx="2" fill="#765D62"/>',
          `<rect x="317.5" y="134" width="5" height="112" fill="#F4D79A" fill-opacity="${seamGlowOpacity}"/>`
        ].join('');

    const brickCourses = [142, 166, 190, 214, 232].map(function (y) {
      return [
        `<line x1="70" y1="${y}" x2="206" y2="${y}" stroke="#7D584F" stroke-opacity="0.24" stroke-width="1"/>`,
        `<line x1="434" y1="${y}" x2="570" y2="${y}" stroke="#7D584F" stroke-opacity="0.24" stroke-width="1"/>`
      ].join('');
    }).join('');

    return [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310" role="img" aria-label="虚拟清华大学美术学院大门原创莫兰迪插画">',
      '<defs>',
      '<linearGradient id="ag-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C4D2E1"/><stop offset="52%" stop-color="#E4DFE4"/><stop offset="100%" stop-color="#F4EAD9"/></linearGradient>',
      '<linearGradient id="ag-interior" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F6E3BC"/><stop offset="100%" stop-color="#E8C794"/></linearGradient>',
      '<linearGradient id="ag-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F7DFAC" stop-opacity="0.54"/><stop offset="100%" stop-color="#F7DFAC" stop-opacity="0.02"/></linearGradient>',
      '<linearGradient id="ag-step" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E0D8CB"/><stop offset="100%" stop-color="#C7BDB0"/></linearGradient>',
      `<radialGradient id="ag-glow" cx="50%" cy="62%" r="46%"><stop offset="0%" stop-color="#F7DEAB" stop-opacity="${glowOpacity}"/><stop offset="100%" stop-color="#F7DEAB" stop-opacity="0"/></radialGradient>`,
      '<radialGradient id="ag-sun" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FBF0D4" stop-opacity="0.96"/><stop offset="100%" stop-color="#EBDAB9" stop-opacity="0"/></radialGradient>',
      '</defs>',
      // 多段莫兰迪暮色天空与云层
      '<rect width="640" height="310" fill="url(#ag-sky)"/>',
      '<circle cx="520" cy="64" r="56" fill="url(#ag-sun)"/>',
      '<circle cx="520" cy="64" r="22" fill="#F6E8C8" fill-opacity="0.88"/>',
      '<ellipse cx="144" cy="64" rx="64" ry="18" fill="#FAF8F4" fill-opacity="0.72"/>',
      '<ellipse cx="186" cy="54" rx="38" ry="12" fill="#FAF8F4" fill-opacity="0.62"/>',
      '<ellipse cx="486" cy="50" rx="62" ry="16" fill="#FAF8F4" fill-opacity="0.66"/>',
      // 远景西山层叠剪影
      '<path d="M0,196 Q90,148 188,184 T380,174 Q500,152 640,186 L640,260 L0,260 Z" fill="#B5BECA" fill-opacity="0.46"/>',
      '<path d="M0,214 Q118,176 232,204 T468,194 Q562,178 640,206 L640,270 L0,270 Z" fill="#A0ACB3" fill-opacity="0.42"/>',
      // 校园银杏与常青树影
      '<circle cx="62" cy="184" r="50" fill="#7D9489"/>',
      '<circle cx="110" cy="198" r="36" fill="#D5BF82"/>',
      '<circle cx="578" cy="180" r="52" fill="#7D9489"/>',
      '<circle cx="528" cy="198" r="38" fill="#DFC484"/>',
      // 两侧红砖清水墙主翼（莫兰迪陶砖红 + 横向砖缝肌理）
      '<rect x="70" y="118" width="166" height="128" rx="3" fill="#9E7369" stroke="#7D584F" stroke-width="1.6"/>',
      '<rect x="404" y="118" width="166" height="128" rx="3" fill="#9E7369" stroke="#7D584F" stroke-width="1.6"/>',
      brickCourses,
      // 砖墙檐口与暖窗内衬光
      '<rect x="64" y="112" width="178" height="10" rx="2" fill="#E3DBD0"/>',
      '<rect x="398" y="112" width="178" height="10" rx="2" fill="#E3DBD0"/>',
      `<rect x="96" y="142" width="38" height="58" rx="2" fill="${isOpen ? '#F2E0BC' : '#DFD9D0'}" stroke="#7D584F" stroke-width="1.5"/>`,
      `<rect x="162" y="142" width="38" height="58" rx="2" fill="${isOpen ? '#F0DFBA' : '#DFD9D0'}" stroke="#7D584F" stroke-width="1.5"/>`,
      `<rect x="440" y="142" width="38" height="58" rx="2" fill="${isOpen ? '#F0DFBA' : '#DFD9D0'}" stroke="#7D584F" stroke-width="1.5"/>`,
      `<rect x="506" y="142" width="38" height="58" rx="2" fill="${isOpen ? '#F2E0BC' : '#DFD9D0'}" stroke="#7D584F" stroke-width="1.5"/>`,
      // 建筑细窗格
      '<line x1="115" y1="142" x2="115" y2="200" stroke="#9E7369" stroke-width="1.4"/>',
      '<line x1="96" y1="170" x2="134" y2="170" stroke="#9E7369" stroke-width="1.2"/>',
      '<line x1="181" y1="142" x2="181" y2="200" stroke="#9E7369" stroke-width="1.4"/>',
      '<line x1="162" y1="170" x2="200" y2="170" stroke="#9E7369" stroke-width="1.2"/>',
      '<line x1="459" y1="142" x2="459" y2="200" stroke="#9E7369" stroke-width="1.4"/>',
      '<line x1="440" y1="170" x2="478" y2="170" stroke="#9E7369" stroke-width="1.2"/>',
      '<line x1="525" y1="142" x2="525" y2="200" stroke="#9E7369" stroke-width="1.4"/>',
      '<line x1="506" y1="170" x2="544" y2="170" stroke="#9E7369" stroke-width="1.2"/>',
      // 中央宏伟格栅门廊
      '<rect x="206" y="64" width="228" height="182" rx="4" fill="#EFEAE1" stroke="#BEB4A5" stroke-width="2"/>',
      '<rect x="192" y="50" width="256" height="17" rx="3" fill="#6F5D7D"/>',
      '<rect x="204" y="67" width="232" height="6" fill="#B89B6E"/>',
      // 匾额（明确虚拟学堂，不复制官方印章）
      '<rect x="228" y="80" width="184" height="32" rx="6" fill="#50425C" stroke="#C5A675" stroke-width="1.8"/>',
      '<text x="320" y="101" text-anchor="middle" font-size="13.5" font-weight="700" letter-spacing="1.5" fill="#F9F3E7">虚拟清华美院 · 艺堂</text>',
      // 门廊四柱与柱头阴影
      '<rect x="218" y="118" width="16" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      '<rect x="248" y="118" width="14" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      '<rect x="378" y="118" width="14" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      '<rect x="406" y="118" width="16" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      // 门廊内温暖光影、画室内景与可开合朱灰双门
      '<rect x="268" y="128" width="104" height="118" rx="4" fill="#5D4D58"/>',
      '<ellipse cx="320" cy="196" rx="108" ry="82" fill="url(#ag-glow)"/>',
      interiorStudio,
      `<rect x="${leftDoorX}" y="134" width="46" height="112" rx="2" fill="#8C5B53" stroke="#5A3933" stroke-width="1.4"/>`,
      `<rect x="${leftDoorX + 8}" y="144" width="30" height="36" rx="2" fill="none" stroke="#B68B7E" stroke-opacity="0.52" stroke-width="1.2"/>`,
      `<rect x="${leftDoorX + 8}" y="198" width="30" height="38" rx="2" fill="none" stroke="#B68B7E" stroke-opacity="0.52" stroke-width="1.2"/>`,
      `<rect x="${rightDoorX}" y="134" width="46" height="112" rx="2" fill="#8C5B53" stroke="#5A3933" stroke-width="1.4"/>`,
      `<rect x="${rightDoorX + 8}" y="144" width="30" height="36" rx="2" fill="none" stroke="#B68B7E" stroke-opacity="0.52" stroke-width="1.2"/>`,
      `<rect x="${rightDoorX + 8}" y="198" width="30" height="38" rx="2" fill="none" stroke="#B68B7E" stroke-opacity="0.52" stroke-width="1.2"/>`,
      `<circle cx="${leftDoorX + 36}" cy="192" r="3.6" fill="#E3C88E" stroke="#6B4A38" stroke-width="0.9"/>`,
      `<circle cx="${rightDoorX + 10}" cy="192" r="3.6" fill="#E3C88E" stroke="#6B4A38" stroke-width="0.9"/>`,
      // 拾级而上的大台阶与前庭广场
      '<rect x="186" y="246" width="268" height="12" rx="2" fill="url(#ag-step)" stroke="#C5BBAE" stroke-width="1"/>',
      '<rect x="164" y="258" width="312" height="13" rx="2" fill="url(#ag-step)" stroke="#BDB2A4" stroke-width="1"/>',
      '<rect x="138" y="271" width="364" height="15" rx="2" fill="#C9BFB2"/>',
      '<rect x="0" y="286" width="640" height="24" fill="#BFB5A8"/>',
      // 前庭草坪几何艺术雕塑小品
      '<rect x="66" y="258" width="26" height="28" rx="2" fill="#DDD5C8" stroke="#B8ADA0" stroke-width="1.2"/>',
      '<circle cx="79" cy="244" r="11" fill="none" stroke="#6D857E" stroke-width="4"/>',
      '<rect x="548" y="254" width="22" height="32" rx="2" fill="#DDD5C8" stroke="#B8ADA0" stroke-width="1.2"/>',
      '<polygon points="559,232 572,254 546,254" fill="#B69B74"/>',
      // 紫荆花簇点缀
      '<circle cx="144" cy="240" r="15" fill="#B495B8"/>',
      '<circle cx="162" cy="246" r="11" fill="#C3A7C7"/>',
      '<circle cx="496" cy="240" r="15" fill="#B495B8"/>',
      '<circle cx="478" cy="246" r="11" fill="#C3A7C7"/>',
      // 飘落紫荆花瓣与银杏金叶
      '<ellipse cx="192" cy="168" rx="4" ry="2.2" transform="rotate(-24 192 168)" fill="#C3A7C7" fill-opacity="0.82"/>',
      '<ellipse cx="452" cy="154" rx="4.5" ry="2.2" transform="rotate(28 452 154)" fill="#DFC484" fill-opacity="0.85"/>',
      '<ellipse cx="222" cy="222" rx="3.5" ry="2" transform="rotate(18 222 222)" fill="#C3A7C7" fill-opacity="0.72"/>',
      '<ellipse cx="426" cy="230" rx="4" ry="2" transform="rotate(-22 426 230)" fill="#DFC484" fill-opacity="0.78"/>',
      // 底部小角标
      '<rect x="14" y="14" width="136" height="24" rx="12" fill="rgba(54,49,56,0.72)"/>',
      '<text x="82" y="30" text-anchor="middle" font-size="11" font-weight="600" fill="#FAF8F4">原创虚拟校门插画</text>',
      '</svg>'
    ].join('');
  }

  const PROCEDURAL_MONSTER_SHAPES = Object.freeze(['blob', 'square', 'spiky', 'diamond', 'tilt', 'crown', 'arch', 'hex']);
  const BADGE_MOTIF_COUNT = 12;

  function buildProceduralMonsterSilhouette(shape, bodyColor) {
    if (shape === 'square') {
      return `<rect x="14" y="16" width="36" height="34" rx="10" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
    }
    if (shape === 'spiky') {
      return `<polygon points="32,8 40,20 52,18 46,32 52,46 38,44 32,54 26,44 12,46 18,32 12,18 24,20" fill="${bodyColor}" stroke="#3A353B" stroke-width="1.8"/>`;
    }
    if (shape === 'diamond') {
      return `<polygon points="32,10 52,32 32,52 12,32" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
    }
    if (shape === 'tilt') {
      return `<rect x="15" y="16" width="34" height="34" rx="9" fill="${bodyColor}" stroke="#3A353B" stroke-width="2" transform="rotate(-10 32 33)"/>`;
    }
    if (shape === 'crown') {
      return `<path d="M14,48 L12,20 L23,28 L32,12 L41,28 L52,20 L50,48 Z" fill="${bodyColor}" stroke="#DEC48F" stroke-width="2.2"/>`;
    }
    if (shape === 'arch') {
      return `<path d="M14,50 L14,28 A18,16 0 0 1 50,28 L50,50 Z" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
    }
    if (shape === 'hex') {
      return `<polygon points="20,12 44,12 54,32 44,50 20,50 10,32" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
    }
    return `<path d="M16,46 Q14,18 32,14 Q50,18 48,46 Q40,54 32,52 Q24,54 16,46 Z" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
  }

  function buildProceduralMonsterAccessory(variant, hornColor) {
    if (variant === 1) {
      return `<path d="M32,14 Q25,5 19,10 Q25,14 32,14 Z" fill="${hornColor}"/><path d="M32,14 Q39,5 45,10 Q39,14 32,14 Z" fill="${hornColor}"/>`;
    }
    if (variant === 2) {
      return `<circle cx="22" cy="11" r="2.8" fill="${hornColor}"/><circle cx="32" cy="8" r="3.4" fill="${hornColor}"/><circle cx="42" cy="11" r="2.8" fill="${hornColor}"/>`;
    }
    if (variant === 3) {
      return `<rect x="28" y="6" width="8" height="10" rx="3" fill="${hornColor}" stroke="#3A353B" stroke-width="1"/>`;
    }
    if (variant === 4) {
      return `<polygon points="18,16 23,6 28,15" fill="${hornColor}"/><polygon points="36,15 41,6 46,16" fill="${hornColor}"/>`;
    }
    if (variant === 5) {
      return `<polygon points="32,4 34.5,9.5 40,10 36,14 37,19.5 32,16.5 27,19.5 28,14 24,10 29.5,9.5" fill="${hornColor}"/>`;
    }
    return `<circle cx="20" cy="14" r="4" fill="${hornColor}"/><circle cx="44" cy="14" r="4" fill="${hornColor}"/>`;
  }

  function buildProceduralMonsterSvg(safeId, mood, px) {
    const chapter = getChapterByLevelId(safeId);
    const shift = ((safeId * 7) % 5 - 2) * 10;
    const baseBody = shiftHexColor(chapter.color, shift);
    const hornColor = shiftHexColor(baseBody, 48);
    const cheekColor = shiftHexColor(baseBody, -28);
    const shape = PROCEDURAL_MONSTER_SHAPES[(safeId * 3) % PROCEDURAL_MONSTER_SHAPES.length];
    const accVariant = (safeId * 5) % 6;
    const isPurified = mood === 'purified';
    const isHit = mood === 'hit';
    const bodyColor = isPurified ? '#8DA89F' : (isHit ? '#C28A80' : baseBody);
    const silhouette = buildProceduralMonsterSilhouette(shape, bodyColor);
    const halo = isPurified
      ? '<ellipse cx="32" cy="8" rx="12" ry="3.2" fill="none" stroke="#D5B97F" stroke-width="2"/>'
      : buildProceduralMonsterAccessory(accVariant, hornColor);
    const eyes = isPurified
      ? '<path d="M22,31 Q26,26 30,31 M34,31 Q38,26 42,31" fill="none" stroke="#FAF8F4" stroke-width="2.4" stroke-linecap="round"/>'
      : (isHit
        ? '<path d="M22,27 L28,33 M28,27 L22,33 M36,27 L42,33 M42,27 L36,33" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round"/>'
        : '<circle cx="25" cy="30" r="4" fill="#FAF8F4"/><circle cx="39" cy="30" r="4" fill="#FAF8F4"/><circle cx="26" cy="30" r="2" fill="#3A353B"/><circle cx="40" cy="30" r="2" fill="#3A353B"/>');
    const mouth = isPurified
      ? '<path d="M25,40 Q32,46 39,40" fill="none" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round"/>'
      : (isHit
        ? '<ellipse cx="32" cy="41" rx="5" ry="3.5" fill="#3A353B"/>'
        : '<path d="M25,42 Q32,37 39,42" fill="none" stroke="#3A353B" stroke-width="2" stroke-linecap="round"/>');
    const charmX = 16 + ((safeId * 11) % 33);
    const charm = `<circle cx="${charmX}" cy="44" r="1.8" fill="#F6EFE2" fill-opacity="0.65"/>`;
    return [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 64 60" role="img" aria-label="第${safeId}关审美迷障怪">`,
      halo,
      silhouette,
      `<circle cx="20" cy="37" r="3" fill="${cheekColor}" fill-opacity="0.45"/>`,
      `<circle cx="44" cy="37" r="3" fill="${cheekColor}" fill-opacity="0.45"/>`,
      eyes,
      mouth,
      charm,
      '</svg>'
    ].join('');
  }

  // 200 只审美迷障怪原创 SVG（1～20 保持完全一致；21～200 基于章节色板程序化生成）
  function renderMonsterSvg(levelId, mood, size) {
    const rawNum = Number(levelId);
    const numericId = Number.isFinite(rawNum) && rawNum > 0 ? Math.floor(rawNum) : 1;
    const px = Number.isFinite(Number(size)) && Number(size) > 0 ? Math.round(Number(size)) : 64;
    if (numericId > CORE_GRAD_LEVEL_ID) {
      return buildProceduralMonsterSvg(Math.min(MAX_LEVEL_ID, numericId), mood, px);
    }

    const idx = Math.max(0, Math.min(19, (Number(levelId) || 1) - 1));
    const st = MONSTER_STYLES[idx];
    const isPurified = mood === 'purified';
    const isHit = mood === 'hit';
    const bodyColor = isPurified ? '#8DA89F' : (isHit ? '#C28A80' : st.body);

    let silhouette = `<path d="M16,46 Q14,18 32,14 Q50,18 48,46 Q40,54 32,52 Q24,54 16,46 Z" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
    if (st.shape === 'square') {
      silhouette = `<rect x="14" y="16" width="36" height="34" rx="10" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
    } else if (st.shape === 'spiky') {
      silhouette = `<polygon points="32,8 40,20 52,18 46,32 52,46 38,44 32,54 26,44 12,46 18,32 12,18 24,20" fill="${bodyColor}" stroke="#3A353B" stroke-width="1.8"/>`;
    } else if (st.shape === 'diamond') {
      silhouette = `<polygon points="32,10 52,32 32,52 12,32" fill="${bodyColor}" stroke="#3A353B" stroke-width="2"/>`;
    } else if (st.shape === 'tilt') {
      silhouette = `<rect x="15" y="16" width="34" height="34" rx="9" fill="${bodyColor}" stroke="#3A353B" stroke-width="2" transform="rotate(-10 32 33)"/>`;
    } else if (st.shape === 'crown') {
      silhouette = `<path d="M14,48 L12,20 L23,28 L32,12 L41,28 L52,20 L50,48 Z" fill="${bodyColor}" stroke="#DEC48F" stroke-width="2.2"/>`;
    }

    const eyes = isPurified
      ? '<path d="M22,31 Q26,26 30,31 M34,31 Q38,26 42,31" fill="none" stroke="#FAF8F4" stroke-width="2.4" stroke-linecap="round"/>'
      : (isHit
        ? '<path d="M22,27 L28,33 M28,27 L22,33 M36,27 L42,33 M42,27 L36,33" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round"/>'
        : '<circle cx="25" cy="30" r="4" fill="#FAF8F4"/><circle cx="39" cy="30" r="4" fill="#FAF8F4"/><circle cx="26" cy="30" r="2" fill="#3A353B"/><circle cx="40" cy="30" r="2" fill="#3A353B"/>');

    const mouth = isPurified
      ? '<path d="M25,40 Q32,46 39,40" fill="none" stroke="#FAF8F4" stroke-width="2.2" stroke-linecap="round"/>'
      : (isHit
        ? '<ellipse cx="32" cy="41" rx="5" ry="3.5" fill="#3A353B"/>'
        : '<path d="M25,42 Q32,37 39,42" fill="none" stroke="#3A353B" stroke-width="2" stroke-linecap="round"/>');

    const halo = isPurified
      ? '<ellipse cx="32" cy="8" rx="12" ry="3.2" fill="none" stroke="#D5B97F" stroke-width="2"/>'
      : `<circle cx="20" cy="14" r="4" fill="${st.horn}"/><circle cx="44" cy="14" r="4" fill="${st.horn}"/>`;

    return [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 64 60" role="img" aria-label="第${idx + 1}关审美迷障怪">`,
      halo,
      silhouette,
      `<circle cx="20" cy="37" r="3" fill="${st.cheek}" fill-opacity="0.45"/>`,
      `<circle cx="44" cy="37" r="3" fill="${st.cheek}" fill-opacity="0.45"/>`,
      eyes,
      mouth,
      '</svg>'
    ].join('');
  }

  function buildProceduralBadgeMotif(variant, accentA, accentB, cream) {
    const motifs = [
      `<polygon points="24,11 36,33 12,33" fill="none" stroke="${cream}" stroke-width="2"/><polygon points="24,17 31,31 17,31" fill="${accentA}" fill-opacity="0.88"/>`,
      `<path d="M13,34 L13,22 A11,11 0 0 1 35,22 L35,34 Z" fill="${accentA}" stroke="${cream}" stroke-width="1.6"/><circle cx="24" cy="22" r="4.5" fill="${cream}"/>`,
      `<circle cx="24" cy="24" r="11" fill="none" stroke="${cream}" stroke-width="1.8"/><circle cx="24" cy="24" r="6.5" fill="none" stroke="${accentA}" stroke-width="2.6"/><circle cx="24" cy="24" r="2.8" fill="${accentB}"/>`,
      `<rect x="13" y="13" width="22" height="22" rx="3" fill="none" stroke="${cream}" stroke-width="1.8"/><rect x="16" y="16" width="8" height="16" rx="1" fill="${accentA}"/><rect x="26" y="16" width="6" height="7" rx="1" fill="${accentB}"/>`,
      `<path d="M24,11 C31,18 33,27 24,36 C15,27 17,18 24,11 Z" fill="${accentA}" stroke="${cream}" stroke-width="1.6"/><line x1="24" y1="15" x2="24" y2="33" stroke="${cream}" stroke-width="1.4"/>`,
      `<path d="M10,33 L19,19 L27,29 L33,21 L38,33 Z" fill="${accentA}"/><circle cx="31" cy="15" r="3.6" fill="${cream}"/>`,
      `<rect x="12" y="16" width="24" height="4" rx="1.5" fill="${cream}"/><rect x="15" y="21" width="4" height="12" fill="${accentA}"/><rect x="22" y="21" width="4" height="12" fill="${accentB}"/><rect x="29" y="21" width="4" height="12" fill="${accentA}"/>`,
      `<polygon points="24,10 29,19 38,24 29,29 24,38 19,29 10,24 19,19" fill="${accentA}" stroke="${cream}" stroke-width="1.4"/><circle cx="24" cy="24" r="3.2" fill="${cream}"/>`,
      `<circle cx="24" cy="18" r="5" fill="${accentA}" fill-opacity="0.9"/><circle cx="18" cy="28" r="5" fill="${accentB}" fill-opacity="0.9"/><circle cx="30" cy="28" r="5" fill="${cream}" fill-opacity="0.88"/>`,
      `<path d="M10,26 Q17,18 24,26 T38,26" fill="none" stroke="${cream}" stroke-width="2.2"/><path d="M10,32 Q17,24 24,32 T38,32" fill="none" stroke="${accentA}" stroke-width="2"/><circle cx="24" cy="16" r="4" fill="${accentB}"/>`,
      `<path d="M10,24 Q24,12 38,24 Q24,36 10,24 Z" fill="none" stroke="${cream}" stroke-width="2"/><circle cx="24" cy="24" r="5" fill="${accentA}"/><circle cx="24" cy="24" r="2" fill="${cream}"/>`,
      `<path d="M12,21 L24,12 L36,21 Z" fill="${accentA}"/><rect x="16" y="21" width="16" height="13" rx="1.5" fill="${cream}"/><rect x="21" y="25" width="6" height="9" fill="${accentB}"/>`
    ];
    return motifs[variant % motifs.length];
  }

  function buildProceduralBadgeSvg(numId, px) {
    const chapter = getChapterByLevelId(numId);
    const shift = ((numId * 11) % 7 - 3) * 8;
    const bg = shiftHexColor(chapter.color, shift);
    const rim = '#E8DAC6';
    const accentA = shiftHexColor(bg, 56);
    const accentB = shiftHexColor(bg, -34);
    const cream = '#F6F1E8';
    const motifIdx = (numId - 21) % BADGE_MOTIF_COUNT;
    const rot = (((numId * 13) % 4) * 90) % 360;
    const dotX = 14 + ((numId * 7) % 21);
    const dotY = 14 + ((numId * 5) % 21);
    const motif = buildProceduralBadgeMotif(motifIdx, accentA, accentB, cream);
    const innerGroup = rot === 0 ? motif : `<g transform="rotate(${rot} 24 24)">${motif}</g>`;
    return [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 48 48" role="img" aria-label="第${numId}关虚拟标志">`,
      `<circle cx="24" cy="24" r="22" fill="${bg}" stroke="${rim}" stroke-width="2.4"/>`,
      `<circle cx="24" cy="24" r="18.2" fill="none" stroke="${rim}" stroke-opacity="0.42" stroke-width="1" stroke-dasharray="2.5 2"/>`,
      innerGroup,
      `<circle cx="${dotX}" cy="${dotY}" r="1.5" fill="${rim}" fill-opacity="0.72"/>`,
      '</svg>'
    ].join('');
  }

  function renderBadgeSvg(levelId, size) {
    const numId = Number(levelId);
    const px = Number.isFinite(Number(size)) && Number(size) > 0 ? Math.round(Number(size)) : 56;
    if (BADGE_DESIGNS[numId]) {
      const design = BADGE_DESIGNS[numId];
      return [
        `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 48 48" role="img" aria-label="第${numId}关虚拟标志">`,
        `<circle cx="24" cy="24" r="22" fill="${design.bg}" stroke="${design.rim}" stroke-width="2.4"/>`,
        `<circle cx="24" cy="24" r="18.2" fill="none" stroke="${design.rim}" stroke-opacity="0.42" stroke-width="1" stroke-dasharray="2.5 2"/>`,
        design.motif,
        '</svg>'
      ].join('');
    }
    if (!Number.isInteger(numId) || numId < MIN_LEVEL_ID || numId > MAX_LEVEL_ID) {
      throw new Error(`未知徽章 ID: ${levelId}`);
    }
    return buildProceduralBadgeSvg(numId, px);
  }

  // 开场「一划开眼 · 审美魔镜」双态对比互动 SVG（左侧莫兰迪美院开眼态 vs 右侧刺眼杂乱迷障态）
  function renderGateAwakeningSvg(revealPct, options) {
    const opts = options || {};
    const isOpen = Boolean(opts.doorsOpen);
    const pct = Math.max(0, Math.min(100, Number.isFinite(Number(revealPct)) ? Math.round(Number(revealPct)) : 68));
    const splitX = Math.round((pct / 100) * 640);
    const leftDoorX = isOpen ? 228 : 272;
    const rightDoorX = isOpen ? 366 : 322;

    const awakenedInner = [
      '<rect width="640" height="310" fill="url(#ga-sky-warm)"/>',
      '<circle cx="520" cy="64" r="46" fill="#F8E7BF" fill-opacity="0.72"/>',
      '<ellipse cx="144" cy="64" rx="64" ry="18" fill="#FAF8F4" fill-opacity="0.76"/>',
      '<ellipse cx="486" cy="50" rx="62" ry="16" fill="#FAF8F4" fill-opacity="0.68"/>',
      '<path d="M0,196 Q90,148 188,184 T380,174 Q500,152 640,186 L640,260 L0,260 Z" fill="#B5BECA" fill-opacity="0.46"/>',
      '<circle cx="62" cy="184" r="50" fill="#7D9489"/>',
      '<circle cx="110" cy="198" r="36" fill="#D5BF82"/>',
      '<circle cx="578" cy="180" r="52" fill="#7D9489"/>',
      '<circle cx="528" cy="198" r="38" fill="#DFC484"/>',
      '<rect x="70" y="118" width="166" height="128" rx="3" fill="#9E7369" stroke="#7D584F" stroke-width="1.6"/>',
      '<rect x="404" y="118" width="166" height="128" rx="3" fill="#9E7369" stroke="#7D584F" stroke-width="1.6"/>',
      '<rect x="64" y="112" width="178" height="10" rx="2" fill="#E3DBD0"/>',
      '<rect x="398" y="112" width="178" height="10" rx="2" fill="#E3DBD0"/>',
      '<rect x="96" y="142" width="38" height="58" rx="2" fill="#F2E0BC" stroke="#7D584F" stroke-width="1.5"/>',
      '<rect x="162" y="142" width="38" height="58" rx="2" fill="#F0DFBA" stroke="#7D584F" stroke-width="1.5"/>',
      '<rect x="440" y="142" width="38" height="58" rx="2" fill="#F0DFBA" stroke="#7D584F" stroke-width="1.5"/>',
      '<rect x="506" y="142" width="38" height="58" rx="2" fill="#F2E0BC" stroke="#7D584F" stroke-width="1.5"/>',
      '<rect x="206" y="64" width="228" height="182" rx="4" fill="#EFEAE1" stroke="#BEB4A5" stroke-width="2"/>',
      '<rect x="192" y="50" width="256" height="17" rx="3" fill="#6F5D7D"/>',
      '<rect x="204" y="67" width="232" height="6" fill="#B89B6E"/>',
      '<rect x="228" y="80" width="184" height="32" rx="6" fill="#50425C" stroke="#C5A675" stroke-width="1.8"/>',
      '<text x="320" y="101" text-anchor="middle" font-size="13.5" font-weight="700" letter-spacing="1.5" fill="#F9F3E7">虚拟清华美院 · 艺堂</text>',
      '<rect x="218" y="118" width="16" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      '<rect x="248" y="118" width="14" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      '<rect x="378" y="118" width="14" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      '<rect x="406" y="118" width="16" height="128" fill="#FAF8F4" stroke="#CFC6B8" stroke-width="1.4"/>',
      '<rect x="268" y="128" width="104" height="118" rx="4" fill="#5D4D58"/>',
      isOpen
        ? '<rect x="272" y="132" width="96" height="114" rx="2" fill="#F5DFB6"/><rect x="292" y="150" width="56" height="40" rx="2" fill="#FAF6EE" stroke="#9C8B7A" stroke-width="1.2"/><circle cx="312" cy="168" r="9" fill="#B27D70"/><polygon points="274,134 366,134 436,292 204,292" fill="url(#ga-beam)"/>'
        : '<rect x="272" y="132" width="96" height="114" rx="2" fill="#765D62"/><rect x="317.5" y="134" width="5" height="112" fill="#F4D79A" fill-opacity="0.55"/>',
      `<rect x="${leftDoorX}" y="134" width="46" height="112" rx="2" fill="#8C5B53" stroke="#5A3933" stroke-width="1.4"/>`,
      `<rect x="${rightDoorX}" y="134" width="46" height="112" rx="2" fill="#8C5B53" stroke="#5A3933" stroke-width="1.4"/>`,
      `<circle cx="${leftDoorX + 36}" cy="192" r="3.6" fill="#E3C88E"/>`,
      `<circle cx="${rightDoorX + 10}" cy="192" r="3.6" fill="#E3C88E"/>`,
      '<rect x="186" y="246" width="268" height="12" rx="2" fill="#DFD7CA"/>',
      '<rect x="164" y="258" width="312" height="13" rx="2" fill="#D4CBC0"/>',
      '<rect x="138" y="271" width="364" height="15" rx="2" fill="#C9BFB2"/>',
      '<rect x="0" y="286" width="640" height="24" fill="#BFB5A8"/>',
      '<circle cx="144" cy="240" r="15" fill="#B495B8"/>',
      '<circle cx="496" cy="240" r="15" fill="#B495B8"/>',
      '<ellipse cx="192" cy="168" rx="4.5" ry="2.2" transform="rotate(-24 192 168)" fill="#DFC484" fill-opacity="0.9"/>',
      '<ellipse cx="452" cy="154" rx="4.5" ry="2.2" transform="rotate(28 452 154)" fill="#DFC484" fill-opacity="0.9"/>',
      // 淡金色黄金三分辅助线
      '<g stroke="#E7C882" stroke-opacity="0.46" stroke-width="1.2" stroke-dasharray="5 5">',
      '<line x1="213" y1="0" x2="213" y2="310"/>',
      '<line x1="427" y1="0" x2="427" y2="310"/>',
      '<line x1="0" y1="103" x2="640" y2="103"/>',
      '<line x1="0" y1="207" x2="640" y2="207"/>',
      '</g>',
      '<rect x="14" y="14" width="152" height="24" rx="12" fill="rgba(78,102,95,0.9)"/>',
      '<text x="90" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#FAF8F4">✨ 开眼态：雅致·和谐</text>'
    ].join('');

    const foggyLayer = [
      '<rect width="640" height="310" fill="url(#ga-sky-cold)"/>',
      '<rect x="0" y="256" width="640" height="54" fill="#9AA5B0"/>',
      // 刺眼杂乱红黄海报与错位建筑色块（代表未唤醒的视觉迷障）
      '<rect x="52" y="108" width="178" height="148" fill="#4A7FC1" transform="rotate(-3 141 182)"/>',
      '<rect x="210" y="76" width="222" height="184" fill="#7D8996" stroke="#363D45" stroke-width="3"/>',
      '<rect x="412" y="112" width="184" height="144" fill="#D9453B" transform="rotate(4 504 184)"/>',
      '<rect x="224" y="88" width="194" height="44" rx="4" fill="#FFEB3B" stroke="#E53935" stroke-width="4" transform="rotate(-3 321 110)"/>',
      '<text x="321" y="116" text-anchor="middle" font-size="17" font-weight="900" fill="#D32F2F" transform="rotate(-3 321 110)">火爆大促!! 全场五折</text>',
      '<rect x="92" y="152" width="106" height="52" fill="#00E676" stroke="#FF1744" stroke-width="3" transform="rotate(7 145 178)"/>',
      '<circle cx="486" cy="176" r="34" fill="#FFEA00" stroke="#2962FF" stroke-width="4"/>',
      '<rect x="262" y="160" width="118" height="96" fill="#3B424C"/>',
      '<rect x="234" y="218" width="182" height="28" fill="#FF1744" transform="rotate(5 325 232)"/>',
      '<text x="325" y="237" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF176" transform="rotate(5 325 232)">买一送十 限时抢购</text>',
      '<polygon points="150,70 162,92 186,96 168,112 172,136 150,124 128,136 132,112 114,96 138,92" fill="#FF9100" stroke="#D50000" stroke-width="2"/>',
      '<rect x="468" y="14" width="158" height="24" rx="12" fill="rgba(163,62,56,0.9)"/>',
      '<text x="547" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#FFF8F0">❌ 迷障态：刺眼·杂乱</text>'
    ].join('');

    const handleX = Math.max(22, Math.min(618, splitX));
    return [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310" role="img" aria-label="审美魔镜开场对比：左侧莫兰迪虚拟清华美院，右侧杂乱刺眼迷障">',
      '<defs>',
      '<linearGradient id="ga-sky-warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C4D2E1"/><stop offset="55%" stop-color="#E4DFE4"/><stop offset="100%" stop-color="#F4EAD9"/></linearGradient>',
      '<linearGradient id="ga-sky-cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6A7C91"/><stop offset="100%" stop-color="#B0BBC6"/></linearGradient>',
      '<linearGradient id="ga-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F7DFAC" stop-opacity="0.58"/><stop offset="100%" stop-color="#F7DFAC" stop-opacity="0.02"/></linearGradient>',
      `<clipPath id="ga-clip-left"><rect x="0" y="0" width="${splitX}" height="310"/></clipPath>`,
      '</defs>',
      foggyLayer,
      `<g clip-path="url(#ga-clip-left)">${awakenedInner}</g>`,
      `<line x1="${splitX}" y1="0" x2="${splitX}" y2="310" stroke="#F6E2B3" stroke-width="3.5"/>`,
      `<line x1="${splitX}" y1="0" x2="${splitX}" y2="310" stroke="#53455F" stroke-opacity="0.45" stroke-width="1"/>`,
      `<circle cx="${handleX}" cy="155" r="18" fill="#53455F" stroke="#F3D696" stroke-width="2.6"/>`,
      `<text x="${handleX}" y="160" text-anchor="middle" font-size="14" font-weight="800" fill="#FAF6EE">↔</text>`,
      '</svg>'
    ].join('');
  }

  ArtQuestRPG.MIN_LEVEL_ID = MIN_LEVEL_ID;
  ArtQuestRPG.MAX_LEVEL_ID = MAX_LEVEL_ID;
  ArtQuestRPG.MAX_PHASE_ID = MAX_PHASE_ID;
  ArtQuestRPG.CORE_GRAD_LEVEL_ID = CORE_GRAD_LEVEL_ID;
  ArtQuestRPG.DISCLAIMER_TEXT = DISCLAIMER_TEXT;
  ArtQuestRPG.CERT_DISCLAIMER_TEXT = CERT_DISCLAIMER_TEXT;
  ArtQuestRPG.MORANDI = MORANDI;
  ArtQuestRPG.CHAPTERS = CHAPTERS;
  ArtQuestRPG.PHASES = PHASES;
  ArtQuestRPG.DIMENSIONS = DIMENSIONS;
  ArtQuestRPG.MECHANIC_TYPES = MECHANIC_TYPES;
  ArtQuestRPG.SCENE_PRESETS = SCENE_PRESETS;
  ArtQuestRPG.RANK_LADDER = RANK_LADDER;
  ArtQuestRPG.MASTER_RANK_LADDER = MASTER_RANK_LADDER;
  ArtQuestRPG.CERTIFICATE_FRAMES = CERTIFICATE_FRAMES;
  ArtQuestRPG.validateLevelSchema = validateLevelSchema;
  ArtQuestRPG.registerLevels = registerLevels;
  ArtQuestRPG.getAllLevels = getAllLevels;
  ArtQuestRPG.getLevelById = getLevelById;
  ArtQuestRPG.getPhaseById = getPhaseById;
  ArtQuestRPG.getChapterById = getChapterById;
  ArtQuestRPG.getChapterByLevelId = getChapterByLevelId;
  ArtQuestRPG.getDimensionMeta = getDimensionMeta;
  ArtQuestRPG.getRankByClearedCount = getRankByClearedCount;
  ArtQuestRPG.getLevelTargetRank = getLevelTargetRank;
  ArtQuestRPG.getExtendedRankByClearedCount = getExtendedRankByClearedCount;
  ArtQuestRPG.getExtendedLevelTargetRank = getExtendedLevelTargetRank;
  ArtQuestRPG.getFrameTheme = getFrameTheme;
  ArtQuestRPG.buildCertificateCode = buildCertificateCode;
  ArtQuestRPG.buildLevelCertificate = buildLevelCertificate;
  ArtQuestRPG.renderAcademyGateSvg = renderAcademyGateSvg;
  ArtQuestRPG.renderGateAwakeningSvg = renderGateAwakeningSvg;
  ArtQuestRPG.renderMonsterSvg = renderMonsterSvg;
  ArtQuestRPG.renderBadgeSvg = renderBadgeSvg;
})(typeof globalThis !== 'undefined' ? globalThis : window);

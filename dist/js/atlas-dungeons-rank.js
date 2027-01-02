(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG = root.ArtQuestRPG || {};

  const COIN_DISCLAIMER =
    '说明：本游戏内虚拟游戏金币仅用于单机装扮与激励，不涉及任何真实货币、充值或提现；满核心 20 关毕业后以活跃分试行兑换虚拟游戏金币（100 分 = 10 枚），具体细则待后续细化。';

  const RANKING_DISCLAIMER =
    '说明：本排行榜为纯本地离线单机数据，未接入任何多人或云端数据；模拟参考标杆仅作学习进度对照，绝不冒称真实玩家榜。';

  const VIRTUAL_CLASSMATE_DISCLAIMER =
    '说明：虚拟同学林知夏与周景行均为游戏原创虚构陪伴角色，仅作美育学习互动，非真实清华大学美术学院师生或校友。';

  const HISTORY_VERIFICATION_NOTE =
    '说明：已核查院史条目均附清华大学官网或清华大学美术学院官网公开出处；未核实的细分流派分支暂以「待核实来源」状态预留。';

  const VERIFIED_HISTORY_FACTS = Object.freeze([
    Object.freeze({
      id: 'hist_1956',
      year: '1956',
      title: '中央工艺美术学院批准成立',
      summary: '1956 年经国务院批准成立中央工艺美术学院（清华大学美术学院前身），邓洁任院长，庞薰琹、雷圭元等任副院长，初设染织、陶瓷、装潢三系。',
      source: 'ad.tsinghua.edu.cn（清华大学美术学院官网公开院史）'
    }),
    Object.freeze({
      id: 'hist_1979',
      year: '1979',
      title: '首都国际机场壁画群落成',
      summary: '1979 年由张仃主持总设计的首都国际机场壁画群落成，代表作包含《哪吒闹海》《森林之歌》《北国风光》，成为公共艺术经典。',
      source: 'tsinghua.edu.cn（清华大学官网公开院史与档案）'
    }),
    Object.freeze({
      id: 'hist_1999',
      year: '1999',
      title: '并入清华大学并更名美术学院',
      summary: '1999 年 11 月 20 日，中央工艺美术学院正式并入清华大学，更名为清华大学美术学院，确立艺术与科学融合办学方向。',
      source: 'ad.tsinghua.edu.cn 及教育部公开文件'
    }),
    Object.freeze({
      id: 'hist_2001',
      year: '2001',
      title: '艺术与科学研究中心成立',
      summary: '2001 年由吴冠中与李政道共同倡议成立清华大学艺术与科学研究中心，推动跨学科视觉表达与科学思想交流。',
      source: 'tsinghua.edu.cn（清华大学官网公开新闻与资料）'
    })
  ]);

  const VIRTUAL_CLASSMATES = Object.freeze([
    Object.freeze({
      id: 'lin_zhixia',
      name: '林知夏',
      roleLabel: '虚拟同学（游戏虚构角色 · 非真实校友）',
      isFictional: true,
      specialty: '色彩与日常审美',
      color: '#B27D70',
      softBg: '#F4E8E4',
      bio: '虚构的画室共学伙伴，擅长用奶茶杯、穿搭和客厅角落举例讲解配色与留白。',
      greeting: '今天画室光线很柔和，先从一道轻松的配色小怪热身吧！',
      encourage: '别急，先看冷暖主次和背景对比，答案往往藏在第一眼。',
      celebrate: '这一下破盾太利落了！审美直觉又亮了一颗星。'
    }),
    Object.freeze({
      id: 'zhou_jingxing',
      name: '周景行',
      roleLabel: '虚拟同学（游戏虚构角色 · 非真实校友）',
      isFictional: true,
      specialty: '构图与视觉表达',
      color: '#697D91',
      softBg: '#E8EEF3',
      bio: '虚构的策展观察搭档，喜欢拆解海报层级、建筑引导线和公开院史脉络。',
      greeting: '把视线先放远三秒，找准主焦点，构图迷障怪就不攻自破。',
      encourage: '少即是多，试着删掉干扰项，再看信息层级是否更清晰。',
      celebrate: '结构稳、节奏准，这幅作品已经具备策展水准了！'
    })
  ]);

  // 17 个已核实活跃节点 + 1 个待核实预留节点（共 18 个）
  const ATLAS_NODES = Object.freeze([
    Object.freeze({ id: 'color_temp', label: '冷暖对比', shortLabel: '冷暖', group: 'color', status: 'active', x: 108, y: 84, unlockLevelIds: [1], unlockDungeonIds: ['d_color_beast'], summary: '用暖色突出情绪焦点、冷色拉远空间层次。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'color_603010', label: '60-30-10法则', shortLabel: '比例', group: 'color', status: 'active', x: 186, y: 126, unlockLevelIds: [6], unlockDungeonIds: [], summary: '主色 60%、辅色 30%、点缀色 10%，让空间稳而不闷。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'color_morandi', label: '低饱和莫兰迪', shortLabel: '莫兰迪', group: 'color', status: 'active', x: 112, y: 188, unlockLevelIds: [11, 15], unlockDungeonIds: [], summary: '在色彩里掺入柔和灰调，耐看、克制且富有画室气韵。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'color_wcag', label: '高对比可读', shortLabel: '可读', group: 'color', status: 'active', x: 184, y: 248, unlockLevelIds: [16], unlockDungeonIds: [], summary: '公共标识优先保证文字与底色的明度反差，远看也清晰。', source: '美育通识核心法则' }),

    Object.freeze({ id: 'comp_thirds', label: '三分法构图', shortLabel: '三分法', group: 'composition', status: 'active', x: 266, y: 74, unlockLevelIds: [2], unlockDungeonIds: ['d_comp_maze'], summary: '把主体落在九宫格交叉点，比死板居中更有呼吸感。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'comp_balance', label: '视觉平衡感', shortLabel: '平衡', group: 'composition', status: 'active', x: 294, y: 146, unlockLevelIds: [7, 9], unlockDungeonIds: [], summary: '用小面积亮色平衡大面积静物，营造稳中带灵的秩序。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'comp_whitespace', label: '留白节奏', shortLabel: '留白', group: 'composition', status: 'active', x: 274, y: 222, unlockLevelIds: [8], unlockDungeonIds: [], summary: '给画面留出空气感，空白本身就是引导视线的高级语言。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'comp_leading', label: '引导线与框景', shortLabel: '引导线', group: 'composition', status: 'active', x: 344, y: 282, unlockLevelIds: [12, 17], unlockDungeonIds: [], summary: '借助走廊透视和门窗画框，自然把目光引向画面深处。', source: '美育通识核心法则' }),

    Object.freeze({ id: 'expr_hierarchy', label: '视觉层级', shortLabel: '层级', group: 'expression', status: 'active', x: 386, y: 80, unlockLevelIds: [3, 10], unlockDungeonIds: ['d_expr_phantom'], summary: '分清大标题、副标题与正文，让读者三秒抓到重点。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'expr_shape', label: '形状心理学', shortLabel: '形状', group: 'expression', status: 'active', x: 422, y: 152, unlockLevelIds: [13], unlockDungeonIds: [], summary: '圆形亲和、方形稳重、三角锐利，轮廓自带性格暗示。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'expr_lighting', label: '光影氛围', shortLabel: '光影', group: 'expression', status: 'active', x: 384, y: 218, unlockLevelIds: [14], unlockDungeonIds: [], summary: '基础光、重点光、氛围光叠加，让空间拥有层次与温度。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'expr_symbol', label: '极简符号', shortLabel: '符号', group: 'expression', status: 'active', x: 492, y: 210, unlockLevelIds: [18], unlockDungeonIds: [], summary: '去掉冗余装饰、提炼核心特征，让图形一眼可记。', source: '美育通识核心法则' }),

    Object.freeze({ id: 'daily_outfit', label: '穿搭三色原则', shortLabel: '穿搭', group: 'daily', status: 'active', x: 486, y: 86, unlockLevelIds: [4], unlockDungeonIds: [], summary: '全身主色不超过三种，用材质和配饰变化替代杂乱撞色。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'daily_desk', label: '桌面视觉秩序', shortLabel: '桌面', group: 'daily', status: 'active', x: 526, y: 146, unlockLevelIds: [5, 9], unlockDungeonIds: ['d_daily_curator'], summary: '按使用频率分区对齐，减少无意义色块就能舒缓心情。', source: '美育通识核心法则' }),
    Object.freeze({ id: 'daily_curation', label: '空间策展统筹', shortLabel: '策展', group: 'daily', status: 'active', x: 514, y: 276, unlockLevelIds: [19, 20], unlockDungeonIds: [], summary: '把色彩、构图、层级与故事动线拧成一股绳，整体和谐。', source: '美育通识核心法则' }),

    Object.freeze({ id: 'hist_origin', label: '1956建院脉络', shortLabel: '1956建院', group: 'history', status: 'active', x: 96, y: 292, unlockLevelIds: [15], unlockDungeonIds: ['d_history_lineage'], summary: '源自1956年中央工艺美术学院，初设染织、陶瓷、装潢三系。', source: 'ad.tsinghua.edu.cn' }),
    Object.freeze({ id: 'hist_artsci', label: '1999融合艺科', shortLabel: '艺科融合', group: 'history', status: 'active', x: 224, y: 312, unlockLevelIds: [20], unlockDungeonIds: ['d_history_lineage'], summary: '1999年并入清华大学更名美术学院，2001年成立艺科中心。', source: 'ad.tsinghua.edu.cn / tsinghua.edu.cn' }),

    Object.freeze({ id: 'hist_subschool_pending', label: '细分流派(待核)', shortLabel: '待核分支', group: 'history', status: 'pending_verification', x: 422, y: 318, unlockLevelIds: [], unlockDungeonIds: [], summary: '待核实来源：未核实的细分设计流派分支暂作预留，核查公开史料后再点亮。', source: '待核实来源' })
  ]);

  const ATLAS_EDGES = Object.freeze([
    ['color_temp', 'color_603010'],
    ['color_temp', 'color_morandi'],
    ['color_603010', 'comp_balance'],
    ['color_morandi', 'color_wcag'],
    ['color_morandi', 'hist_origin'],
    ['comp_thirds', 'comp_balance'],
    ['comp_thirds', 'expr_hierarchy'],
    ['comp_balance', 'comp_whitespace'],
    ['comp_whitespace', 'comp_leading'],
    ['comp_leading', 'expr_lighting'],
    ['comp_leading', 'daily_curation'],
    ['expr_hierarchy', 'expr_shape'],
    ['expr_hierarchy', 'daily_outfit'],
    ['expr_shape', 'expr_symbol'],
    ['expr_lighting', 'expr_symbol'],
    ['daily_outfit', 'daily_desk'],
    ['daily_desk', 'expr_symbol'],
    ['expr_symbol', 'daily_curation'],
    ['hist_origin', 'hist_artsci'],
    ['hist_artsci', 'comp_leading'],
    ['hist_artsci', 'hist_subschool_pending']
  ]);

  const GROUP_COLORS = Object.freeze({
    color: { main: '#C48E7E', glow: '#E6B8A8', name: '色彩' },
    composition: { main: '#7FA198', glow: '#B2CFC7', name: '构图' },
    expression: { main: '#9C88B0', glow: '#CABBD9', name: '视觉表达' },
    daily: { main: '#C7AC82', glow: '#E8D5B2', name: '日常审美' },
    history: { main: '#8299B0', glow: '#B8CCE0', name: '可核查院史' }
  });

  // 5 座 3 回合打怪破盾副本（闯关中与毕业后均可无限刷）
  const SIDE_DUNGEONS = Object.freeze([
    Object.freeze({
      id: 'd_color_beast',
      name: '调色迷雾窟',
      bossName: '彩度喧嚣怪',
      dimension: 'color',
      tagline: '三回合破除撞色护盾，收服刺眼饱和怪！',
      unlockAfterCleared: 0,
      rewardExp: 60,
      rewardCoins: 12,
      scorePerClear: 80,
      scorePerPerfect: 40,
      monsterColor: '#B27D70',
      monsterAccent: '#E0B9AC',
      rounds: Object.freeze([
        Object.freeze({
          id: 'r1',
          roundTitle: '第 1 回合 · 稳住主色',
          shieldName: '喧嚣比例盾',
          prompt: '小客厅总像打翻调色盘，该先守住哪个配色比例？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '60%主色+30%辅色+10%点缀', feedback: '破盾！主辅点缀分层清楚，画面立刻安静耐看。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '四种亮色各占25%平分', feedback: '护盾未破，权重平均会让视线打架。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '全屋刷成高饱和荧光色', feedback: '护盾反弹！长期盯着容易视觉疲劳。', isCorrect: false })
          ]),
          correctTip: '先定大面积底色，再让亮色只在小角落点睛。'
        }),
        Object.freeze({
          id: 'r2',
          roundTitle: '第 2 回合 · 调出高级灰',
          shieldName: '刺眼高彩盾',
          prompt: '想把海报调成温柔莫兰迪风，核心做法是？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '把所有颜色拉到最纯最亮', feedback: '护盾更亮了！高纯度撞色很难显出克制感。', isCorrect: false }),
            Object.freeze({ id: 'b', label: '降低饱和度并掺入微量灰调', feedback: '破盾！灰调柔和了边界，质感瞬间温润。', isCorrect: true }),
            Object.freeze({ id: 'c', label: '把背景和字都换成纯黑', feedback: '太压抑了，不是莫兰迪的柔和层次。', isCorrect: false })
          ]),
          correctTip: '莫兰迪的秘密不是“发脏”，而是温和的灰度秩序。'
        }),
        Object.freeze({
          id: 'r3',
          roundTitle: '第 3 回合 · 守住清晰度',
          shieldName: '隐身文字盾',
          prompt: '做地铁指示牌时，哪个搭配最先被路人一眼看清？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '浅灰底配淡黄字', feedback: '几乎隐身了，赶时间的人肯定看不清。', isCorrect: false }),
            Object.freeze({ id: 'b', label: '亮粉底配亮绿字', feedback: '色彩冲撞刺眼，阅读反而吃力。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '深蓝底配纯白字（高明度差）', feedback: '终极破盾！强明度对比保证远距离一目了然。', isCorrect: true })
          ]),
          correctTip: '功能性设计永远把“看得清”放在“玩花样”前面。'
        })
      ])
    }),
    Object.freeze({
      id: 'd_comp_maze',
      name: '构图回廊阵',
      bossName: '失衡叠影兽',
      dimension: 'composition',
      tagline: '借三分法、留白与引导线击碎歪斜护盾！',
      unlockAfterCleared: 0,
      rewardExp: 60,
      rewardCoins: 12,
      scorePerClear: 80,
      scorePerPerfect: 40,
      monsterColor: '#6D857E',
      monsterAccent: '#B1C9C1',
      rounds: Object.freeze([
        Object.freeze({
          id: 'r1',
          roundTitle: '第 1 回合 · 摆正主角',
          shieldName: '死板居中盾',
          prompt: '拍海边人物照时，把人放在哪更有电影故事感？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '三分线交叉点并留出视线前方', feedback: '破盾！前景有呼吸，画面立刻有了故事张力。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '紧紧贴在最左边缘切掉半边肩', feedback: '太局促了，像不小心按错了快门。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '完全挡住海平线正中放大到满框', feedback: '环境全被吞掉，少了旅行氛围。', isCorrect: false })
          ]),
          correctTip: '人往哪看，就多给哪一侧留一点空间。'
        }),
        Object.freeze({
          id: 'r2',
          roundTitle: '第 2 回合 · 给画面透气',
          shieldName: '窒息满框盾',
          prompt: '茶盒封面塞满了花纹和口号，怎么救场最有效？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '再加一圈金色大边框', feedback: '越加越满，视线更无处安放。', isCorrect: false }),
            Object.freeze({ id: 'b', label: '留出40%以上素净留白突出品牌', feedback: '破盾！克制的留白让质感与焦点一起浮现。', isCorrect: true }),
            Object.freeze({ id: 'c', label: '把字号全部缩小塞到角落', feedback: '虽然空出一点，但主体显得怯懦杂乱。', isCorrect: false })
          ]),
          correctTip: '留白不是浪费版面，而是替重点搭好聚光灯。'
        }),
        Object.freeze({
          id: 'r3',
          roundTitle: '第 3 回合 · 引出纵深',
          shieldName: '平板贴墙盾',
          prompt: '想把美院走廊拍出深邃延伸感，该利用什么？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '顺着地面与廊柱的透视引导线', feedback: '终极破盾！斜向线条瞬间把视线拉进画面深处。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '正对着一堵纯白墙拍平视图', feedback: '缺少纵深参考，空间感出不来。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '开闪光灯把远近全部打得一样亮', feedback: '明暗层次被压平，反而显得单薄。', isCorrect: false })
          ]),
          correctTip: '门框、廊柱、路面边缘都是天然的免费取景器。'
        })
      ])
    }),
    Object.freeze({
      id: 'd_expr_phantom',
      name: '信息幻境台',
      bossName: '视觉噪音灵',
      dimension: 'expression',
      tagline: '三回合清理喧嚣干扰，重塑清晰层级！',
      unlockAfterCleared: 0,
      rewardExp: 65,
      rewardCoins: 12,
      scorePerClear: 80,
      scorePerPerfect: 40,
      monsterColor: '#756482',
      monsterAccent: '#BEB0CC',
      rounds: Object.freeze([
        Object.freeze({
          id: 'r1',
          roundTitle: '第 1 回合 · 分出主次',
          shieldName: '全员加粗盾',
          prompt: '社区海报全是同样大的加粗红字，第一步先改什么？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '把活动名放大做主角，时间次之', feedback: '破盾！层级拉开了，三秒就能读懂活动。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '所有字都再加大两号', feedback: '全部都在喊叫，等于谁都没被听见。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '每行换一种花哨艺术字体', feedback: '像拼凑传单，可读性进一步下降。', isCorrect: false })
          ]),
          correctTip: '如果每句话都强调，读者就只能靠猜。'
        }),
        Object.freeze({
          id: 'r2',
          roundTitle: '第 2 回合 · 读懂形状性格',
          shieldName: '错位气质盾',
          prompt: '儿童绘本角想传递亲切温暖的感觉，徽标首选哪种形状？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '尖锐锯齿星形配冷钢色', feedback: '尖锐轮廓更有警示感，不够温和。', isCorrect: false }),
            Object.freeze({ id: 'b', label: '圆润弧线或软角圆形', feedback: '破盾！圆形曲线天生自带友善和包容感。', isCorrect: true }),
            Object.freeze({ id: 'c', label: '密密麻麻的细碎折线网', feedback: '太复杂紧张，不符合亲切基调。', isCorrect: false })
          ]),
          correctTip: '方显稳重、圆显亲和、三角显动感与锋芒。'
        }),
        Object.freeze({
          id: 'r3',
          roundTitle: '第 3 回合 · 极简提炼',
          shieldName: '繁琐拼贴盾',
          prompt: '设计“雨燕”极简图标时，哪种处理最容易被记住？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '画出每一根羽毛和复杂背景云', feedback: '缩到手机图标大小时就糊成一团了。', isCorrect: false }),
            Object.freeze({ id: 'b', label: '保留流线双翼与燕尾剪影', feedback: '终极破盾！抓准特征轮廓，小尺寸也清晰有力。', isCorrect: true }),
            Object.freeze({ id: 'c', label: '把燕子字样竖着写三遍', feedback: '那是文字堆叠，不是好记的图形符号。', isCorrect: false })
          ]),
          correctTip: '好图标的标准是：缩到指甲盖大依然能认出。'
        })
      ])
    }),
    Object.freeze({
      id: 'd_history_lineage',
      name: '院史星灯阁',
      bossName: '记忆尘埃卫',
      dimension: 'expression',
      tagline: '点亮可核查院史星灯，击退史实迷雾！',
      unlockAfterCleared: 0,
      rewardExp: 70,
      rewardCoins: 15,
      scorePerClear: 80,
      scorePerPerfect: 40,
      monsterColor: '#697D91',
      monsterAccent: '#BAC9D9',
      rounds: Object.freeze([
        Object.freeze({
          id: 'r1',
          roundTitle: '第 1 回合 · 溯源 1956',
          shieldName: '建院尘封盾',
          prompt: '清华大学美术学院的前身是哪一年批准成立的中央工艺美院？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '1956 年（初设染织/陶瓷/装潢）', feedback: '破盾！据公开院史，1956 年批准成立并设三系。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '1979 年才首次建校', feedback: '1979 年是首都国际机场壁画群落成之年。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '2001 年才首次建院', feedback: '2001 年是艺术与科学研究中心成立之年。', isCorrect: false })
          ]),
          correctTip: '已核查出处：ad.tsinghua.edu.cn 公开院史。'
        }),
        Object.freeze({
          id: 'r2',
          roundTitle: '第 2 回合 · 1979 壁画记忆',
          shieldName: '机场雾影盾',
          prompt: '1979 年首都国际机场壁画群由谁主持总设计？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '张仃主持（含《哪吒闹海》等）', feedback: '破盾！公开史料记载张仃主持总设计。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '虚拟同学林知夏', feedback: '林知夏是本游戏虚构陪伴角色，绝非真实人物。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '未核实的匿名流派', feedback: '我们不编造未经核实的出处哦。', isCorrect: false })
          ]),
          correctTip: '已核查出处：tsinghua.edu.cn 公开院史档案。'
        }),
        Object.freeze({
          id: 'r3',
          roundTitle: '第 3 回合 · 合并与艺科',
          shieldName: '艺科隔阂盾',
          prompt: '中央工艺美院何时并入清华更名清华大学美术学院？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '1999 年 11 月 20 日', feedback: '终极破盾！随后 2001 年成立艺术与科学研究中心。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '1956 年同时并入', feedback: '1956 年为独立批准成立中央工艺美术学院。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '2015 年刚更名', feedback: '时间不符，准确年份为 1999 年 11 月 20 日。', isCorrect: false })
          ]),
          correctTip: '已核查出处：ad.tsinghua.edu.cn 与教育部公开文件。'
        })
      ])
    }),
    Object.freeze({
      id: 'd_daily_curator',
      name: '生活策展坊',
      bossName: '杂乱拼贴魔',
      dimension: 'daily',
      tagline: '收拾穿搭、桌面与灯光，三回合治愈日常！',
      unlockAfterCleared: 0,
      rewardExp: 65,
      rewardCoins: 14,
      scorePerClear: 80,
      scorePerPerfect: 40,
      monsterColor: '#B69B74',
      monsterAccent: '#E3D1B4',
      rounds: Object.freeze([
        Object.freeze({
          id: 'r1',
          roundTitle: '第 1 回合 · 清爽穿搭',
          shieldName: '乱色衣橱盾',
          prompt: '早起出门想穿得利落又高级，最稳妥的守则是？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '全身主色控制在 3 种以内', feedback: '破盾！三色法则省心不易出错，材质也能出彩。', isCorrect: true }),
            Object.freeze({ id: 'b', label: '身上凑满彩虹七种高饱和色', feedback: '视觉重心分散，很容易显得杂乱。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '全部选完全不同花纹的大印花', feedback: '图案相互抢戏，少了呼吸感。', isCorrect: false })
          ]),
          correctTip: '素色打底、一处小亮点，日常穿搭就能很耐看。'
        }),
        Object.freeze({
          id: 'r2',
          roundTitle: '第 2 回合 · 桌面秩序',
          shieldName: '堆叠焦虑盾',
          prompt: '书桌东西不多但总显乱，最快变清爽的办法是？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '把所有杂物推到屏幕后面', feedback: '只是暂时眼不见，下次拿取还是乱。', isCorrect: false }),
            Object.freeze({ id: 'b', label: '按功能分区对齐并合并碎色盒', feedback: '破盾！边界对齐后，脑海也跟着清朗起来。', isCorrect: true }),
            Object.freeze({ id: 'c', label: '铺一张花哨高对比格子桌垫', feedback: '底纹太噪，反而放大了桌面凌乱感。', isCorrect: false })
          ]),
          correctTip: '少一点碎色与歪斜，桌面就会像迷你画室。'
        }),
        Object.freeze({
          id: 'r3',
          roundTitle: '第 3 回合 · 三层布光',
          shieldName: '惨白顶灯盾',
          prompt: '晚上窝在客厅看书觉得冷清刺眼，怎么调灯光最温柔？',
          options: Object.freeze([
            Object.freeze({ id: 'a', label: '只开一盏超亮冷白吸顶灯', feedback: '影子生硬、气氛平淡，少了家的松弛感。', isCorrect: false }),
            Object.freeze({ id: 'b', label: '关掉全部灯只靠手机屏幕光', feedback: '太伤眼睛，且空间完全失去层次。', isCorrect: false }),
            Object.freeze({ id: 'c', label: '基础光+阅读重点光+暖氛围光', feedback: '终极破盾！三层布光让房间像被柔和滤镜拥抱。', isCorrect: true })
          ]),
          correctTip: '明暗错落比一味开亮，更能唤起空间的温度。'
        })
      ])
    })
  ]);

  // 10 项任务池（主线、三星、副本、院史、图谱、毕业与毕业后循环赏金）
  const QUEST_POOL = Object.freeze([
    Object.freeze({ id: 'q_first_clear', title: '初次破阵', desc: '通关任意 1 道主线关卡，推开画室第一扇门。', category: '主线', target: 1, rewardExp: 50, rewardCoins: 10, isPostGrad: false }),
    Object.freeze({ id: 'q_phase1_done', title: '本科结业', desc: '累计通关 5 道主线关卡，完成感知启蒙期。', category: '主线', target: 5, rewardExp: 90, rewardCoins: 20, isPostGrad: false }),
    Object.freeze({ id: 'q_grad_done', title: '圆满毕业', desc: '通关全部 20 道主线关卡，荣膺虚拟院长称号。', category: '毕业', target: 20, rewardExp: 200, rewardCoins: 50, isPostGrad: false }),
    Object.freeze({ id: 'q_star_hunter', title: '零失误初试', desc: '累计在 3 道主线关卡获得三星评价。', category: '三星', target: 3, rewardExp: 60, rewardCoins: 15, isPostGrad: false }),
    Object.freeze({ id: 'q_star_master', title: '满星画师', desc: '累计在 10 道主线关卡获得三星评价。', category: '三星', target: 10, rewardExp: 140, rewardCoins: 30, isPostGrad: false }),
    Object.freeze({ id: 'q_dungeon_first', title: '副本初探', desc: '通关任意 1 座支线打怪破盾副本。', category: '副本', target: 1, rewardExp: 60, rewardCoins: 15, isPostGrad: false }),
    Object.freeze({ id: 'q_dungeon_all', title: '五窟巡礼', desc: '把全部 5 座支线副本至少各通关 1 次。', category: '副本', target: 5, rewardExp: 150, rewardCoins: 35, isPostGrad: false }),
    Object.freeze({ id: 'q_history_guard', title: '院史寻光', desc: '通关「院史星灯阁」副本，点亮公开史料星灯。', category: '院史', target: 1, rewardExp: 70, rewardCoins: 15, isPostGrad: false }),
    Object.freeze({ id: 'q_atlas_lit', title: '星图半亮', desc: '点亮知识图谱中至少 10 个已核实活跃节点。', category: '图谱', target: 10, rewardExp: 100, rewardCoins: 20, isPostGrad: false }),
    Object.freeze({ id: 'q_postgrad_curator', title: '毕业驻场策展', desc: '满 20 关毕业后，累计完成 3 次任意支线副本刷怪。', category: '毕业赏金', target: 3, rewardExp: 120, rewardCoins: 30, isPostGrad: true })
  ]);

  // 4 条明确标注非真实玩家的虚拟演练标杆
  const PRACTICE_BENCHMARKS = Object.freeze([
    Object.freeze({ id: 'bench_sprout', name: '宣纸初习生', badgeLabel: '虚拟演练标杆 · 非真实玩家', totalScore: 1120, summary: '参考节奏：第 1 期毕业 + 1 座副本', isBenchmark: true }),
    Object.freeze({ id: 'bench_studio', name: '灰调研习客', badgeLabel: '虚拟演练标杆 · 非真实玩家', totalScore: 3180, summary: '参考节奏：过半主线 + 3 座副本', isBenchmark: true }),
    Object.freeze({ id: 'bench_curator', name: '廊影策展人', badgeLabel: '虚拟演练标杆 · 非真实玩家', totalScore: 5860, summary: '参考节奏：20 关通关 + 半数满星', isBenchmark: true }),
    Object.freeze({ id: 'bench_master', name: '艺堂满星灯', badgeLabel: '虚拟演练标杆 · 非真实玩家', totalScore: 8420, summary: '参考节奏：全满星毕业 + 全副本与任务', isBenchmark: true })
  ]);

  function escapeXml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeSave(save) {
    if (!save || typeof save !== 'object') {
      return {
        clearedIds: [],
        levelRecords: {},
        dungeonRecords: {},
        claimedQuestIds: []
      };
    }
    return {
      clearedIds: Array.isArray(save.clearedIds) ? save.clearedIds : [],
      levelRecords: save.levelRecords && typeof save.levelRecords === 'object' ? save.levelRecords : {},
      dungeonRecords: save.dungeonRecords && typeof save.dungeonRecords === 'object' ? save.dungeonRecords : {},
      claimedQuestIds: Array.isArray(save.claimedQuestIds) ? save.claimedQuestIds : []
    };
  }

  function getAtlasNodeById(nodeId) {
    return ATLAS_NODES.find(function (node) { return node.id === nodeId; }) || null;
  }

  function getDungeonById(dungeonId) {
    return SIDE_DUNGEONS.find(function (dungeon) { return dungeon.id === dungeonId; }) || null;
  }

  function getClassmateById(classmateId) {
    return VIRTUAL_CLASSMATES.find(function (mate) { return mate.id === classmateId; }) || null;
  }

  function getQuestById(questId) {
    return QUEST_POOL.find(function (quest) { return quest.id === questId; }) || null;
  }

  function computeLitNodeIds(save) {
    const s = safeSave(save);
    const clearedSet = new Set(s.clearedIds.map(Number));
    const lit = [];
    for (let i = 0; i < ATLAS_NODES.length; i += 1) {
      const node = ATLAS_NODES[i];
      if (node.status !== 'active') {
        continue;
      }
      const litByLevel = node.unlockLevelIds.some(function (id) { return clearedSet.has(id); });
      const litByDungeon = node.unlockDungeonIds.some(function (dungeonId) {
        const rec = s.dungeonRecords[dungeonId];
        return Boolean(rec && rec.clears > 0);
      });
      if (litByLevel || litByDungeon) {
        lit.push(node.id);
      }
    }
    return lit;
  }

  function countThreeStarLevels(s) {
    let count = 0;
    const keys = Object.keys(s.levelRecords);
    for (let i = 0; i < keys.length; i += 1) {
      const rec = s.levelRecords[keys[i]];
      if (rec && rec.stars >= 3) {
        count += 1;
      }
    }
    return count;
  }

  function summarizeDungeons(s) {
    let totalClears = 0;
    let totalPerfectClears = 0;
    let uniqueCleared = 0;
    for (let i = 0; i < SIDE_DUNGEONS.length; i += 1) {
      const rec = s.dungeonRecords[SIDE_DUNGEONS[i].id];
      if (rec && rec.clears > 0) {
        uniqueCleared += 1;
        totalClears += rec.clears;
        totalPerfectClears += rec.perfectClears || 0;
      }
    }
    return {
      uniqueCleared: uniqueCleared,
      totalClears: totalClears,
      totalPerfectClears: totalPerfectClears
    };
  }

  function computeScoreBreakdown(save) {
    const s = safeSave(save);
    let totalStars = 0;
    for (let i = 0; i < s.clearedIds.length; i += 1) {
      const rec = s.levelRecords[String(s.clearedIds[i])];
      totalStars += rec && Number.isFinite(Number(rec.stars)) ? Math.max(1, Math.min(3, Math.floor(rec.stars))) : 1;
    }

    const dungeonStats = summarizeDungeons(s);
    const litNodeIds = computeLitNodeIds(s);
    const activeNodeTotal = ATLAS_NODES.filter(function (node) { return node.status === 'active'; }).length;

    const mainStarScore = totalStars * 100;
    const dungeonScore = dungeonStats.totalClears * 80 + dungeonStats.totalPerfectClears * 40;
    const atlasScore = litNodeIds.length * 60;
    const questScore = s.claimedQuestIds.length * 100;

    return {
      mainStarScore: mainStarScore,
      dungeonScore: dungeonScore,
      atlasScore: atlasScore,
      questScore: questScore,
      totalScore: mainStarScore + dungeonScore + atlasScore + questScore,
      totalStars: totalStars,
      litNodeCount: litNodeIds.length,
      activeNodeTotal: activeNodeTotal,
      uniqueDungeonCleared: dungeonStats.uniqueCleared,
      totalDungeonClears: dungeonStats.totalClears,
      totalPerfectDungeonClears: dungeonStats.totalPerfectClears,
      claimedQuestCount: s.claimedQuestIds.length
    };
  }

  function evaluateQuestProgress(questId, s, dungeonStats, litCount, threeStarCount) {
    const clearedCount = s.clearedIds.length;
    if (questId === 'q_first_clear' || questId === 'q_phase1_done' || questId === 'q_grad_done') {
      return clearedCount;
    }
    if (questId === 'q_star_hunter' || questId === 'q_star_master') {
      return threeStarCount;
    }
    if (questId === 'q_dungeon_first') {
      return dungeonStats.totalClears;
    }
    if (questId === 'q_dungeon_all') {
      return dungeonStats.uniqueCleared;
    }
    if (questId === 'q_history_guard') {
      const rec = s.dungeonRecords.d_history_lineage;
      return rec && rec.clears > 0 ? 1 : 0;
    }
    if (questId === 'q_atlas_lit') {
      return litCount;
    }
    if (questId === 'q_postgrad_curator') {
      return clearedCount >= 20 ? dungeonStats.totalClears : 0;
    }
    return 0;
  }

  function evaluateQuests(save) {
    const s = safeSave(save);
    const dungeonStats = summarizeDungeons(s);
    const litCount = computeLitNodeIds(s).length;
    const threeStarCount = countThreeStarLevels(s);
    const claimedSet = new Set(s.claimedQuestIds);

    return QUEST_POOL.map(function (quest) {
      const rawProgress = evaluateQuestProgress(quest.id, s, dungeonStats, litCount, threeStarCount);
      const progress = Math.min(quest.target, rawProgress);
      const completed = rawProgress >= quest.target;
      const claimed = claimedSet.has(quest.id);
      return {
        id: quest.id,
        title: quest.title,
        desc: quest.desc,
        category: quest.category,
        target: quest.target,
        progress: progress,
        rewardExp: quest.rewardExp,
        rewardCoins: quest.rewardCoins,
        isPostGrad: quest.isPostGrad,
        completed: completed,
        claimed: claimed,
        claimable: completed && !claimed
      };
    });
  }

  function buildLeaderboard(save) {
    const breakdown = computeScoreBreakdown(save);
    const playerEntry = {
      id: 'local_player',
      name: '我（当前本地存档）',
      badgeLabel: '纯本地单机 · 实时计算',
      totalScore: breakdown.totalScore,
      summary: `主线 ${breakdown.mainStarScore} + 副本 ${breakdown.dungeonScore} + 图谱 ${breakdown.atlasScore} + 任务 ${breakdown.questScore}`,
      isPlayer: true,
      isBenchmark: false
    };

    const entries = [playerEntry].concat(PRACTICE_BENCHMARKS.map(function (bench) {
      return {
        id: bench.id,
        name: bench.name,
        badgeLabel: bench.badgeLabel,
        totalScore: bench.totalScore,
        summary: bench.summary,
        isPlayer: false,
        isBenchmark: true
      };
    }));

    entries.sort(function (a, b) {
      if (b.totalScore !== a.totalScore) {
        return b.totalScore - a.totalScore;
      }
      if (a.isPlayer !== b.isPlayer) {
        return a.isPlayer ? -1 : 1;
      }
      return 0;
    });

    let playerRank = 1;
    for (let i = 0; i < entries.length; i += 1) {
      entries[i].rank = i + 1;
      if (entries[i].isPlayer) {
        playerRank = i + 1;
      }
    }

    return {
      disclaimer: RANKING_DISCLAIMER,
      breakdown: breakdown,
      playerEntry: playerEntry,
      playerRank: playerRank,
      entries: entries
    };
  }

  function renderKnowledgeAtlasSvg(save, selectedNodeId) {
    const litSet = new Set(computeLitNodeIds(save));
    const nodeMap = new Map();
    for (let i = 0; i < ATLAS_NODES.length; i += 1) {
      nodeMap.set(ATLAS_NODES[i].id, ATLAS_NODES[i]);
    }

    const parts = [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" role="img" aria-label="莫兰迪知识图谱星图">',
      '<defs>',
      '<linearGradient id="atlas-sky" x1="0" y1="0" x2="1" y2="1">',
      '<stop offset="0%" stop-color="#35303B"/>',
      '<stop offset="55%" stop-color="#433D4A"/>',
      '<stop offset="100%" stop-color="#364147"/>',
      '</linearGradient>',
      '<radialGradient id="atlas-aura" cx="50%" cy="50%" r="50%">',
      '<stop offset="0%" stop-color="#F2DFBE" stop-opacity="0.62"/>',
      '<stop offset="55%" stop-color="#D8C2A2" stop-opacity="0.22"/>',
      '<stop offset="100%" stop-color="#D8C2A2" stop-opacity="0"/>',
      '</radialGradient>',
      '</defs>',
      '<rect width="600" height="360" rx="14" fill="url(#atlas-sky)"/>',
      // 柔和星尘装饰点
      '<circle cx="46" cy="48" r="1.4" fill="#E8DFD3" fill-opacity="0.45"/>',
      '<circle cx="238" cy="36" r="1.2" fill="#E8DFD3" fill-opacity="0.42"/>',
      '<circle cx="348" cy="42" r="1.6" fill="#E8DFD3" fill-opacity="0.38"/>',
      '<circle cx="556" cy="64" r="1.5" fill="#E8DFD3" fill-opacity="0.4"/>',
      '<circle cx="54" cy="240" r="1.3" fill="#E8DFD3" fill-opacity="0.35"/>',
      '<circle cx="566" cy="296" r="1.4" fill="#E8DFD3" fill-opacity="0.38"/>',
      '<circle cx="298" cy="328" r="1.2" fill="#E8DFD3" fill-opacity="0.36"/>',
      '<text x="20" y="28" font-size="11" font-weight="600" fill="#E4DBCE" fill-opacity="0.88">美育知识星图 · 已点亮 ' + litSet.size + ' / 17</text>'
    ];

    // 连线
    for (let i = 0; i < ATLAS_EDGES.length; i += 1) {
      const from = nodeMap.get(ATLAS_EDGES[i][0]);
      const to = nodeMap.get(ATLAS_EDGES[i][1]);
      if (!from || !to) {
        continue;
      }
      const isPendingEdge = from.status !== 'active' || to.status !== 'active';
      const bothLit = litSet.has(from.id) && litSet.has(to.id);
      const stroke = isPendingEdge ? '#A89E96' : (bothLit ? '#E2C99A' : '#857D8A');
      const opacity = isPendingEdge ? '0.45' : (bothLit ? '0.88' : '0.38');
      const width = bothLit ? '2.1' : '1.3';
      const dash = isPendingEdge ? ' stroke-dasharray="4 4"' : '';
      parts.push(
        `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${width}"${dash}/>`
      );
    }

    // 节点
    for (let i = 0; i < ATLAS_NODES.length; i += 1) {
      const node = ATLAS_NODES[i];
      const isPending = node.status !== 'active';
      const isLit = !isPending && litSet.has(node.id);
      const isSelected = selectedNodeId === node.id;
      const palette = GROUP_COLORS[node.group] || GROUP_COLORS.history;
      const fill = isPending ? '#544E59' : (isLit ? palette.glow : '#5E5766');
      const stroke = isPending ? '#B6ABA2' : (isLit ? '#FAF4E8' : palette.main);
      const radius = isLit ? 12 : 9.5;
      const dash = isPending ? ' stroke-dasharray="3 2.5"' : '';
      const labelColor = isPending ? '#C9BFB7' : (isLit ? '#FAF4E8' : '#CFC7C2');

      parts.push(`<g class="atlas-node${isLit ? ' is-lit' : ''}${isPending ? ' is-pending' : ''}${isSelected ? ' is-selected' : ''}" data-node-id="${escapeXml(node.id)}" style="cursor:pointer">`);
      if (isLit) {
        parts.push(`<circle cx="${node.x}" cy="${node.y}" r="28" fill="url(#atlas-aura)"/>`);
        parts.push(`<circle cx="${node.x}" cy="${node.y}" r="18" fill="${palette.main}" fill-opacity="0.28"/>`);
      }
      if (isSelected) {
        parts.push(`<circle cx="${node.x}" cy="${node.y}" r="18.5" fill="none" stroke="#F4E2BE" stroke-width="2" stroke-dasharray="4 3"/>`);
      }
      parts.push(`<circle cx="${node.x}" cy="${node.y}" r="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${isLit ? 2.2 : 1.5}"${dash}/>`);
      if (isLit) {
        parts.push(`<circle cx="${node.x}" cy="${node.y}" r="4.2" fill="#FFF9EE"/>`);
      }
      parts.push(`<text x="${node.x}" y="${node.y + 24}" text-anchor="middle" font-size="10.5" font-weight="${isLit ? '700' : '500'}" fill="${labelColor}">${escapeXml(node.shortLabel)}</text>`);
      parts.push('</g>');
    }

    parts.push('</svg>');
    return parts.join('');
  }

  ArtQuestRPG.AtlasRank = Object.freeze({
    COIN_DISCLAIMER: COIN_DISCLAIMER,
    RANKING_DISCLAIMER: RANKING_DISCLAIMER,
    VIRTUAL_CLASSMATE_DISCLAIMER: VIRTUAL_CLASSMATE_DISCLAIMER,
    HISTORY_VERIFICATION_NOTE: HISTORY_VERIFICATION_NOTE,
    VERIFIED_HISTORY_FACTS: VERIFIED_HISTORY_FACTS,
    VIRTUAL_CLASSMATES: VIRTUAL_CLASSMATES,
    ATLAS_NODES: ATLAS_NODES,
    ATLAS_EDGES: ATLAS_EDGES,
    GROUP_COLORS: GROUP_COLORS,
    SIDE_DUNGEONS: SIDE_DUNGEONS,
    QUEST_POOL: QUEST_POOL,
    PRACTICE_BENCHMARKS: PRACTICE_BENCHMARKS,
    computeLitNodeIds: computeLitNodeIds,
    computeScoreBreakdown: computeScoreBreakdown,
    buildLeaderboard: buildLeaderboard,
    evaluateQuests: evaluateQuests,
    renderKnowledgeAtlasSvg: renderKnowledgeAtlasSvg,
    getAtlasNodeById: getAtlasNodeById,
    getDungeonById: getDungeonById,
    getClassmateById: getClassmateById,
    getQuestById: getQuestById
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);

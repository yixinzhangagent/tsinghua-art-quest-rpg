(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG;
  if (!ArtQuestRPG || typeof ArtQuestRPG.registerLevels !== 'function') {
    throw new Error('levels-21-80.js 需在 core-contract.js 之后加载');
  }

  const LEVELS_21_80 = [
    // ===================== 第 2 章：色彩进阶与光影法则 (21–40) =====================
    // Phase 5 (21–25): 色轮关系与冷暖秩序
    {
      id: 21,
      phase: 5,
      dimension: 'color',
      title: '邻近色温柔合奏',
      bossName: '撞车彩虹怪',
      bossTaunt: '隔十万八千里撞色才刺激！谁爱和谐！',
      taskPrompt: '调至相邻青绿暖调，降低饱和收出高级感',
      knowledgeTitle: '虚拟邻近调色师',
      badgeName: '青禾连波章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '主色相', min: 10, max: 320, step: 1, initial: 292, unit: '°' },
          { id: 'saturation', label: '色彩纯度', min: 10, max: 92, step: 1, initial: 82, unit: '%' },
          { id: 'lightness', label: '画面明度', min: 25, max: 85, step: 1, initial: 40, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 132, max: 176, lowFeedback: '偏黄橙了，往清润青绿区挪一点', highFeedback: '太蓝紫啦，拉回相邻的松青绿' },
            { controlId: 'saturation', min: 18, max: 44, lowFeedback: '灰得发白没生机，补点草木色味', highFeedback: '纯度偏高太跳眼，再柔一点' },
            { controlId: 'lightness', min: 52, max: 74, lowFeedback: '底调太闷暗，提亮透进晨光', highFeedback: '发白发飘，压回温润中亮调' }
          ]
        },
        samplePassValues: { hue: 154, saturation: 30, lightness: 63 },
        sampleFailValues: { hue: 25, saturation: 88, lightness: 44 }
      },
      hints: [
        '色轮上紧挨着的 30°～60° 邻近色最容易相处融洽。',
        '把色相挪到青绿区，再收低饱和度到柔和草木感。'
      ],
      explanation: {
        summary: '邻近色共享同一母色相，像家人聊天一样自然顺眼不打架。',
        dailyTip: '布置阳台或做读书笔记时，选黄绿配翠绿或雾蓝配青灰最耐看。',
        deepNote: '色轮上相距约30°～60°的色彩称为邻近色。由于波长相近、共同成分多，搭配时天生和谐统一；只需拉开明度或微微收低纯度，就能避免糊成一片，在宁静基调中保持细腻层次。'
      }
    },
    {
      id: 22,
      phase: 5,
      dimension: 'color',
      title: '补色碰出的暖意',
      bossName: '焦躁橘火怪',
      bossTaunt: '纯橙硬怼纯蓝，辣眼睛才叫够劲！',
      taskPrompt: '收敛刺眼纯度，让暖橘茶与冰蓝和解',
      knowledgeTitle: '虚拟补色平衡师',
      badgeName: '冷暖双生章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '茶亭色相', min: 12, max: 225, step: 1, initial: 212, unit: '°' },
          { id: 'saturation', label: '茶色饱和', min: 15, max: 95, step: 1, initial: 92, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 22, max: 48, lowFeedback: '偏绯红太燥，向右移回琥珀橘', highFeedback: '还在冷蓝里徘徊，左拖唤醒暖茶' },
            { controlId: 'saturation', min: 44, max: 70, lowFeedback: '太寡淡压不住冷雾，补点暖度', highFeedback: '高纯补色太呛人，收柔和些' }
          ]
        },
        samplePassValues: { hue: 34, saturation: 56 },
        sampleFailValues: { hue: 32, saturation: 92 }
      },
      hints: [
        '蓝与橙是一对天然互补色，冷暖对话自带戏剧张力。',
        '但双方都太艳就会刺眼，把暖橘饱和度收在温和区间。'
      ],
      explanation: {
        summary: '互补色对比强烈，把其中一方降饱和就能又高级又抓人。',
        dailyTip: '穿深蓝牛仔外套时，搭一只低饱和焦糖包比亮橙包更显质感。',
        deepNote: '色轮上相距约180°的色彩互为补色（如蓝与橙），并置时相互激发显得更鲜明。实战口诀是“一强一弱、一主一辅”：克制纯度与面积比例，才能把刺眼冲突转化为电影感冷暖张力。'
      }
    },
    {
      id: 23,
      phase: 5,
      dimension: 'color',
      title: '同色系深浅层次',
      bossName: '平涂死板怪',
      bossTaunt: '浑身涂成一个深浅，谁看得清立体！',
      taskPrompt: '在蓝灰同色系里，调出透气清朗的中高明度',
      knowledgeTitle: '虚拟单色叠层师',
      badgeName: '靛雾渐变章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '蓝灰色相', min: 120, max: 280, step: 1, initial: 268, unit: '°' },
          { id: 'saturation', label: '灰雾纯度', min: 6, max: 85, step: 1, initial: 74, unit: '%' },
          { id: 'lightness', label: '层次明度', min: 20, max: 88, step: 1, initial: 32, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 196, max: 232, lowFeedback: '偏青绿了，向右收归海盐蓝灰', highFeedback: '偏紫沉闷，往左退回清朗蓝调' },
            { controlId: 'saturation', min: 16, max: 38, lowFeedback: '几乎成纯水泥灰，加一点点蓝', highFeedback: '蓝得太艳像颜料桶，掺点雾灰' },
            { controlId: 'lightness', min: 56, max: 76, lowFeedback: '压得太暗没层次，抬亮透气', highFeedback: '过于漂白，压回稳重雾蓝' }
          ]
        },
        samplePassValues: { hue: 214, saturation: 26, lightness: 66 },
        sampleFailValues: { hue: 215, saturation: 78, lightness: 36 }
      },
      hints: [
        '同色系不怕单调，靠“深—中—浅”明度差同样能立起空间。',
        '先把色相稳在蓝灰区，再把明度抬升到 56%～76%。'
      ],
      explanation: {
        summary: '同色系配色统一极强，拉开明度和灰雾感就自带高级秩序。',
        dailyTip: '买床品或衬衫叠穿时，挑浅天蓝、雾蓝、藏青三件就能稳稳出彩。',
        deepNote: '单色系（Monochromatic）仅改变同一色相的明度与纯度来构建画面。它几乎没有配色翻车风险，非常适合打造极简书刊、卧室软装或数据面板；重点是确保前景与背景间有清晰的明暗跨度。'
      }
    },
    {
      id: 24,
      phase: 5,
      dimension: 'color',
      secondaryDimension: 'daily',
      title: '分裂互补客厅法',
      bossName: '闷绿压迫怪',
      bossTaunt: '墙和沙发全糊成大色块，喘口气都难！',
      taskPrompt: '拉开主墙与辅色比例，点亮小面积陶土抱枕',
      knowledgeTitle: '虚拟空间配比师',
      badgeName: '三隅和音章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '浅墙主色', min: 25, max: 80, step: 1, initial: 32, unit: '%' },
          { id: 'subShare', label: '海蓝辅色', min: 10, max: 55, step: 1, initial: 48, unit: '%' },
          { id: 'accentVivid', label: '暖枕鲜度', min: 15, max: 95, step: 1, initial: 24, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'mainShare', min: 54, max: 66, lowFeedback: '素墙面积不够，屋子显得压抑挤', highFeedback: '墙面太空荡，给家具留点分量' },
            { controlId: 'subShare', min: 26, max: 35, lowFeedback: '沙发辅色太单薄，空间飘浮', highFeedback: '辅色吞掉墙面，显得闷沉' },
            { controlId: 'accentVivid', min: 64, max: 86, lowFeedback: '小抱枕太灰没起提神作用', highFeedback: '抱枕艳到刺眼，稍微收敛一点' }
          ]
        },
        samplePassValues: { mainShare: 60, subShare: 30, accentVivid: 74 },
        sampleFailValues: { mainShare: 40, subShare: 46, accentVivid: 94 }
      },
      hints: [
        '60% 素净米墙打底，30% 柔和蓝灰沙发承接空间重心。',
        '10% 的暖陶土点缀色最适合拉高一点鲜度唤醒活力！'
      ],
      explanation: {
        summary: '分裂互补借相邻色柔化对立，配 60-30-10 比例最耐住。',
        dailyTip: '家里觉得闷时不用刷墙，换两只略鲜亮的暖色抱枕就立刻鲜活。',
        deepNote: '分裂互补（Split-Complementary）取主色补色两侧的邻近色，既保留冷暖撞色活力，又消解直接补色的锐利紧张感。配合“主色退后、辅色居中、点缀小而亮”的面积纪律，空间持久耐看。'
      }
    },
    {
      id: 25,
      phase: 5,
      dimension: 'color',
      secondaryDimension: 'daily',
      title: '晨昏光影色温差',
      bossName: '苍白手术怪',
      bossTaunt: '大晚上还开冷白光，睡意全给我吓飞！',
      taskPrompt: '重排三层居家色温，把冰冷客厅调回暖暮',
      knowledgeTitle: '虚拟色温编织师',
      badgeName: '暮灯暖韵章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'ambient_base',
            label: '环境底光',
            initialOptionId: 'harsh_cold_ceiling',
            options: [
              { id: 'harsh_cold_ceiling', label: '冷白刺顶', isBest: false, feedback: '色温太冷像办公间，回家放不松。' },
              { id: 'dim_off_dark', label: '全关发闷', isBest: false, feedback: '黑漆漆看不清脚下，也显得孤单。' },
              { id: 'warm_soft_base', label: '柔暖打底', isBest: true, feedback: '温润漫射托住夜色，松弛感拉满！' }
            ]
          },
          {
            id: 'task_focus',
            label: '阅读光源',
            initialOptionId: 'none_reading',
            options: [
              { id: 'none_reading', label: '没有落地', isBest: false, feedback: '沙发角黑乎乎，翻两页书就犯困。' },
              { id: 'glare_cold_spot', label: '冷白强射', isBest: false, feedback: '冷光扎眼，和暖底光打架割裂。' },
              { id: 'warm_lamp_pool', label: '暖光落地', isBest: true, feedback: '暖光池圈出阅读角，安静又护眼！' }
            ]
          },
          {
            id: 'mood_wash',
            label: '装饰洗墙',
            initialOptionId: 'none_accent',
            options: [
              { id: 'none_accent', label: '画框暗沉', isBest: false, feedback: '墙画融进阴影，少了一份生活诗意。' },
              { id: 'disco_purple_wash', label: '紫彩炫光', isBest: false, feedback: '荧光紫太浮夸，客厅像KTV包厢。' },
              { id: 'warm_art_wash', label: '柔暖洗画', isBest: true, feedback: '一缕暖晕轻抚挂画，氛围即刻高级！' }
            ]
          }
        ]
      },
      hints: [
        '夜晚身体偏爱低色温暖光（约2700K～3000K），像傍晚余晖。',
        '让顶光、落地灯和洗画灯统一在温润暖调，层次自然融合。'
      ],
      explanation: {
        summary: '统一且偏暖的色温能温柔包裹情绪，让夜晚家居更治愈。',
        dailyTip: '卧室和客厅灯泡尽量选 3000K 暖白，厨房和书桌桌面可用 4000K。',
        deepNote: '光色直接影响人体褪黑素分泌与心理警觉度。白天高色温日光（约5500K）提神专注，夜晚则应切回低色温暖光；切忌在同一空间混用冷白顶灯与暖黄小灯，否则容易产生脏灰阴影。'
      }
    },

    // Phase 6 (26–30): 明度对比与空气透视
    {
      id: 26,
      phase: 6,
      dimension: 'color',
      title: '夜间站台醒目牌',
      bossName: '迷雾暗字怪',
      bossTaunt: '黑底配深灰字，赶地铁的别想认清！',
      taskPrompt: '压暗底板并提亮白字，拉开 62% 明度差',
      knowledgeTitle: '虚拟夜航导视师',
      badgeName: '夜明航标章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '灯箱底明', min: 6, max: 80, step: 1, initial: 42, unit: '%' },
          { id: 'textLightness', label: '白字明度', min: 20, max: 98, step: 1, initial: 52, unit: '%' },
          { id: 'guideHue', label: '线路色相', min: 0, max: 360, step: 1, initial: 188, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 8, max: 24, lowFeedback: '底板死黑压抑，稍留一丝深蓝感', highFeedback: '底板太灰亮，夜间反光模糊字形' },
            { controlId: 'textLightness', min: 86, max: 98, lowFeedback: '文字不够明亮，远看容易糊成团', highFeedback: '文字亮度已到顶啦' }
          ],
          minDiff: {
            higherId: 'textLightness',
            lowerId: 'bgLightness',
            minDelta: 62,
            failFeedback: '底与字明度差至少要拉开 62% 哦！'
          }
        },
        samplePassValues: { bgLightness: 16, textLightness: 94, guideHue: 202 },
        sampleFailValues: { bgLightness: 38, textLightness: 70, guideHue: 188 }
      },
      hints: [
        '深夜站台光线暗，深底高明度字能稳稳刺破视觉迷雾。',
        '把底明压到 24% 以下，文字推高到 86% 以上即刻清晰。'
      ],
      explanation: {
        summary: '夜间导视先保明度反差，再谈线路色彩，让赶路人秒读方向。',
        dailyTip: '夜晚做的提醒卡或屏幕锁屏字，深底配象牙白比纯红字更省眼。',
        deepNote: '暗环境下人眼对色相辨识减弱，但对亮度差极为敏感。无障碍标准 WCAG 建议正文对比度不低于 4.5:1，大号导视若达到 7:1（AAA级），即便在反光、逆光或雨雾中依然清晰可辨。'
      }
    },
    {
      id: 27,
      phase: 6,
      dimension: 'color',
      title: '晴日白底黑字牌',
      bossName: '眩光淡墨怪',
      bossTaunt: '白纸上写浅灰字，才叫仙气飘飘嘛！',
      taskPrompt: '反其道而行：做高明度素底配深墨清晰字',
      knowledgeTitle: '虚拟素纸排版师',
      badgeName: '墨韵清晰章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '纸面底明', min: 15, max: 96, step: 1, initial: 62, unit: '%' },
          { id: 'textLightness', label: '墨字明度', min: 6, max: 85, step: 1, initial: 48, unit: '%' },
          { id: 'guideHue', label: '导视色相', min: 0, max: 360, step: 1, initial: 148, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 82, max: 96, lowFeedback: '底色太暗沉，日光下不够清爽', highFeedback: '纸面太亮已到边缘' },
            { controlId: 'textLightness', min: 6, max: 26, lowFeedback: '几乎纯黑略硬，保留点炭灰温润', highFeedback: '字色太浅啦，眯眼都快看不见' }
          ],
          minDiff: {
            higherId: 'bgLightness',
            lowerId: 'textLightness',
            minDelta: 58,
            failFeedback: '亮底压暗字，明度差须达 58% 以上！'
          }
        },
        samplePassValues: { bgLightness: 90, textLightness: 16, guideHue: 152 },
        sampleFailValues: { bgLightness: 78, textLightness: 46, guideHue: 148 }
      },
      hints: [
        '这一关反过来练“亮底暗字”：宣纸底要亮，炭墨字要沉。',
        '把底明推到 82% 以上，字明压到 26% 以下就能一秒看清。'
      ],
      explanation: {
        summary: '亮底配深墨字是日间阅读王道，微暖米白比死白更护眼。',
        dailyTip: '打印讲义或写手账时，用深炭灰笔配米白纸比亮黑配刺白更柔和。',
        deepNote: '户外晴朗光线下，浅色高明度底板能减少热吸与镜面炫光，深色炭灰字则稳稳锁住轮廓。无论是地铁出口表还是书籍内页，“高明度底+低明度字”始终是阅读疲劳最低的经典方案。'
      }
    },
    {
      id: 28,
      phase: 6,
      dimension: 'color',
      title: '远山淡雾空气感',
      bossName: '闷浓糊墙怪',
      bossTaunt: '远山涂得比近树还艳还黑，抢镜第一！',
      taskPrompt: '降低纯度并提亮明度，调出远山空气透视',
      knowledgeTitle: '虚拟雾景造梦师',
      badgeName: '烟岚远岫章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '远山色相', min: 110, max: 250, step: 1, initial: 124, unit: '°' },
          { id: 'saturation', label: '雾气纯度', min: 6, max: 85, step: 1, initial: 76, unit: '%' },
          { id: 'lightness', label: '空灵明度', min: 30, max: 88, step: 1, initial: 38, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 162, max: 204, lowFeedback: '偏嫩草近景绿，向右退入青岚雾', highFeedback: '太偏深蓝紫，稍微拉回青灰山色' },
            { controlId: 'saturation', min: 10, max: 30, lowFeedback: '快褪成纯白纸了，留点青意', highFeedback: '远山太鲜艳会往前跳，再淡点' },
            { controlId: 'lightness', min: 62, max: 82, lowFeedback: '山体太暗压眼，提亮融入薄雾', highFeedback: '亮到化进天空，略压一点轮廓' }
          ]
        },
        samplePassValues: { hue: 184, saturation: 19, lightness: 72 },
        sampleFailValues: { hue: 140, saturation: 80, lightness: 46 }
      },
      hints: [
        '空气越厚越像白雾：景物越远，纯度越低、明度越高。',
        '把色相挪入青灰区间，再压纯度提明度，远山立刻退后！'
      ],
      explanation: {
        summary: '近实远虚、近艳远灰、近暗远亮，叫空气透视，一眼出纵深。',
        dailyTip: '手机修风景照时，把远处天空山影轻微降饱和，画面立刻透气。',
        deepNote: '大气层中微粒散射光线，使远景自然褪去锐利对比与高饱和暖色，偏冷且接近天光亮灰。文艺复兴画家与宋代山水皆深谙此道，只需调节纯度与明度就能在二维纸面上造出千里烟波。'
      }
    },
    {
      id: 29,
      phase: 6,
      dimension: 'color',
      title: '黑白灰三调检验',
      bossName: '灰糊泥潭怪',
      bossTaunt: '全糊成一片中灰，谁分得出前景背景！',
      taskPrompt: '眯眼看明暗关系，选出黑白灰层次最清晰的茶盒',
      knowledgeTitle: '虚拟素描判官',
      badgeName: '素影明暗章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          { id: 'muddy_gray_box', visualVariant: 'gray_dull_heavy', title: '灰闷糊成团', isCorrect: false, feedback: '边框底色全一样灰，远看失去轮廓。' },
          { id: 'clean_poetic_box', visualVariant: 'clean_whitespace_zen', title: '白底墨山明', isCorrect: true, feedback: '亮白底衬深字墨山，黑白灰井井有条！' },
          { id: 'crowded_rainbow_box', visualVariant: 'rainbow_crowded_loud', title: '红黄花哨堆', isCorrect: false, feedback: '色块互抢风头，转成黑白照样糊作一团。' },
          { id: 'clash_skew_stripe', visualVariant: 'clash_skew_scatter', title: '斜条乱分割', isCorrect: false, feedback: '重色斜块切碎主体，视觉重心全散了。' }
        ]
      },
      hints: [
        '检验配色高级感的绝招：把它转成黑白看，是否仍分明？',
        '素白大面积提亮，墨字与印章压深，留出清晰三调骨架。'
      ],
      explanation: {
        summary: '颜色背后藏着明暗骨架；黑白灰分明，彩色才站得稳。',
        dailyTip: '做海报或修照片前切一下黑白滤镜，能立刻找出发糊的角落。',
        deepNote: '专业画师与设计师常说“明度定生死，色相定情绪”。若主标题、背景和插画恰巧落在相同灰度层级，即便色相迥异也会产生阅读疲劳；先建立白(亮)-灰(中)-黑(暗)三级对比最稳妥。'
      }
    },
    {
      id: 30,
      phase: 6,
      dimension: 'composition',
      secondaryDimension: 'color',
      title: '逆光剪影看轮廓',
      bossName: '糊影黑团怪',
      bossTaunt: '背光黑乎乎，挤在墙边才够神秘！',
      taskPrompt: '把暖灯笼放进亮窗中心，借逆光衬出通透层次',
      knowledgeTitle: '虚拟逆光捕手',
      badgeName: '剪影琉璃章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          { id: 'dark_wall_corner', label: '暗墙角落', xPercent: 14, yPercent: 60, isCorrect: false, feedback: '深色贴深墙，轮廓完全融进黑暗里。' },
          { id: 'arch_rim_clash', label: '贴框边缘', xPercent: 72, yPercent: 26, isCorrect: false, feedback: '紧贴暗色拱框，失去了通透呼吸感。' },
          { id: 'bright_center_glow', label: '亮窗剪影', xPercent: 50, yPercent: 44, isCorrect: true, feedback: '稳居亮窗中，逆光让轮廓闪着金边！' },
          { id: 'low_clutter_sill', label: '沉底贴边', xPercent: 50, yPercent: 80, isCorrect: false, feedback: '压得太低被暗框吞掉一半，显得局促。' }
        ]
      },
      hints: [
        '逆光拍摄要让主体落在最干净明亮的背景开口里。',
        '远离深色暗框边缘，让暖色灯影借窗外天光脱颖而出。'
      ],
      explanation: {
        summary: '逆光不是拍黑废片，借明亮背景勾出干净轮廓就是大片。',
        dailyTip: '傍晚逆光拍朋友或花枝时，把他们移到亮天空区域并微降曝光。',
        deepNote: '逆光与剪影依赖强烈的背景与前景明暗反差。一旦主体边缘与暗墙或杂物重叠，剪影叙事便会崩塌；只有让主体悬浮于干净透亮的光窗之中，轮廓线才能清晰如版画般动人。'
      }
    },

    // Phase 7 (31–35): 光影质感与心理情绪
    {
      id: 31,
      phase: 7,
      dimension: 'color',
      secondaryDimension: 'composition',
      title: '伦勃朗斜侧柔光',
      bossName: '平光煎蛋怪',
      bossTaunt: '光从头顶直直劈下来，脸平得像煎蛋！',
      taskPrompt: '退去刺眼顶光，用斜侧柔光雕刻立体明暗',
      knowledgeTitle: '虚拟光影雕塑家',
      badgeName: '斜辉三角章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'ambient_base',
            label: '主光方向',
            initialOptionId: 'harsh_overhead_white',
            options: [
              { id: 'harsh_overhead_white', label: '惨白平顶', isBest: false, feedback: '正顶直射把一切拍扁，全无立体感。' },
              { id: 'off_total_black', label: '死黑摸瞎', isBest: false, feedback: '压得太黑，连家具边缘都丢失了。' },
              { id: 'warm_soft_ambient', label: '柔暖托底', isBest: true, feedback: '压柔环境底光，让主光方向更清晰！' }
            ]
          },
          {
            id: 'task_focus',
            label: '侧逆主灯',
            initialOptionId: 'none_side_light',
            options: [
              { id: 'none_side_light', label: '没有侧光', isBest: false, feedback: '缺乏方向光，画面平淡得像说明书。' },
              { id: 'cold_glare_beam', label: '冷光生硬', isBest: false, feedback: '光太冷太刺，像审讯室一样紧张。' },
              { id: 'warm_lamp_sculpt', label: '斜侧暖灯', isBest: true, feedback: '柔和侧光勾出明暗交界，立体极了！' }
            ]
          },
          {
            id: 'accent_mood',
            label: '补光余韵',
            initialOptionId: 'none_fill_wash',
            options: [
              { id: 'none_fill_wash', label: '暗角死沉', isBest: false, feedback: '阴影处缺乏过渡，显得闷堵僵硬。' },
              { id: 'neon_disco_fill', label: '霓虹彩光', isBest: false, feedback: '炫彩光把古典光影质感全破坏了。' },
              { id: 'warm_wash_art', label: '柔晕映画', isBest: true, feedback: '轻柔余光托住暗部，层次细腻如油画！' }
            ]
          }
        ]
      },
      hints: [
        '正面平光让物体像纸片，斜侧 45° 光才能画出立体圆润感。',
        '先降弱惨白顶光，再用一盏暖落地灯和柔洗画光呼应明暗。'
      ],
      explanation: {
        summary: '有了明暗交界与柔和暗部过渡，平墙和人像才显得立体有戏。',
        dailyTip: '在家拍静物或自拍时，关掉顶灯站到窗边斜侧 45°，质感立现。',
        deepNote: '荷兰画家伦勃朗善用高处斜侧窗光，在背光面脸颊留下一块温柔的亮三角。关键在于克制环境光、突出单一暖色方向光，并用微弱反射光托起暗部细节，避免“死黑”与“惨白平涂”。'
      }
    },
    {
      id: 32,
      phase: 7,
      dimension: 'color',
      title: '蓝调时刻电影感',
      bossName: '灰冷寒风怪',
      bossTaunt: '整张画面冻成死灰蓝，哪来的温度！',
      taskPrompt: '调出温暖琥珀灯火，在蓝调里点起人间烟火',
      knowledgeTitle: '虚拟映画调色官',
      badgeName: '蓝琥双影章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '炉火色相', min: 15, max: 220, step: 1, initial: 196, unit: '°' },
          { id: 'saturation', label: '氛围纯度', min: 15, max: 95, step: 1, initial: 86, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 26, max: 50, lowFeedback: '偏红过燥，往温暖金橘再靠一点', highFeedback: '太冷像冰块，左拖点亮暮色茶灯' },
            { controlId: 'saturation', min: 48, max: 74, lowFeedback: '暖光不够明显，压不住暮色寒意', highFeedback: '橘光太艳发俗，稍收纯度更电影' }
          ]
        },
        samplePassValues: { hue: 38, saturation: 62 },
        sampleFailValues: { hue: 18, saturation: 94 }
      },
      hints: [
        '电影里最耐看的经典配色，是“青蓝暮色 + 柔暖琥珀窗光”。',
        '把茶灯拉回 26°～50° 金琥珀，纯度保持温润不过艳。'
      ],
      explanation: {
        summary: '冷背景衬暖光点，就是电影界百用不腻的“青橙蓝调”密码。',
        dailyTip: '日落后的二十分钟天色偏蓝，此时开一盏暖黄灯拍照超有电影感。',
        deepNote: '日落后太阳余晖隐去，天空呈现深邃青蓝（Blue Hour），与室内约2700K的暖琥珀灯火构成天生冷暖对比。控制暖光纯度不溢出，才能营造宁静、怀旧又充满庇护感的电影叙事氛围。'
      }
    },
    {
      id: 33,
      phase: 7,
      dimension: 'color',
      title: '低饱和治愈陶土',
      bossName: '尖叫荧光怪',
      bossTaunt: '大红荧光才醒目，土陶色闷死啦！',
      taskPrompt: '往红橘里掺入雾灰与微光，调出温润陶土粉',
      knowledgeTitle: '虚拟陶色炼金师',
      badgeName: '赤陶温土章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '陶土色相', min: 0, max: 200, step: 1, initial: 168, unit: '°' },
          { id: 'saturation', label: '温润纯度', min: 8, max: 92, step: 1, initial: 88, unit: '%' },
          { id: 'lightness', label: '日晒明度', min: 25, max: 85, step: 1, initial: 42, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 10, max: 28, lowFeedback: '偏冷玫红，往暖橘赤陶偏一点', highFeedback: '太偏黄土啦，向左收回砖粉调' },
            { controlId: 'saturation', min: 22, max: 42, lowFeedback: '灰得发旧，补一点泥土暖红', highFeedback: '太艳像警戒旗，掺点灰更治愈' },
            { controlId: 'lightness', min: 52, max: 70, lowFeedback: '偏暗像湿泥，晒进一点午后阳光', highFeedback: '太白发粉嫩，压回沉稳赤陶' }
          ]
        },
        samplePassValues: { hue: 18, saturation: 32, lightness: 60 },
        sampleFailValues: { hue: 16, saturation: 88, lightness: 42 }
      },
      hints: [
        '赤陶色藏在红与橘之间的 10°～28° 暖区，带有泥土亲切感。',
        '把纯度压回 22%～42%，明度抬高一点，立刻像手作花盆般治愈。'
      ],
      explanation: {
        summary: '低饱和大地色自带天然触感记忆，温暖踏实不令人焦虑。',
        dailyTip: '家里铺奶白墙时，配一件赤陶红花瓶或亚麻抱枕就自带松弛感。',
        deepNote: '赤陶、砂岩、枯麦等大地色系（Earth Tones）取自自然矿物与土壤，视觉刺激温和、持久耐看。相比纯红与纯橘的紧迫感，掺灰调的赤陶既保留暖色温度，又多了一层质朴安静的岁月质感。'
      }
    },
    {
      id: 34,
      phase: 7,
      dimension: 'daily',
      secondaryDimension: 'color',
      title: '冷暖衣橱巧平衡',
      bossName: '炫彩杂货怪',
      bossTaunt: '荧光绿配大紫裤，回头率百分百！',
      taskPrompt: '选出一套冷暖互托、质感清爽的日常穿搭',
      knowledgeTitle: '虚拟四季色彩师',
      badgeName: '衣裳暖雾章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          { id: 'look_clash_vivid', visualVariant: 'clash_neon_split', title: '红绿硬撞色', isCorrect: false, feedback: '刺眼红绿互抢风头，显得躁动杂乱。' },
          { id: 'look_gray_dull', visualVariant: 'gray_muddy_mono', title: '沉闷全灰调', isCorrect: false, feedback: '从头到脚一片灰暗，气色显得没精神。' },
          { id: 'look_rainbow_many', visualVariant: 'rainbow_busy_five', title: '七彩拼盘装', isCorrect: false, feedback: '全身色块超过五种，视线完全没落脚点。' },
          { id: 'look_clean_warm_cool', visualVariant: 'clean_harmon_three', title: '雾蓝配米驼', isCorrect: true, feedback: '米白暖底衬雾蓝裤与棕鞋，清爽显气质！' }
        ]
      },
      hints: [
        '冷暖不用互斥：选一件低饱和冷蓝，搭温暖米白与驼棕。',
        '避开刺眼荧光和死沉一片灰，让鞋包与围巾同色呼应。'
      ],
      explanation: {
        summary: '暖米白提气色，雾蓝压稳重，小面积暖棕收尾最显从容。',
        dailyTip: '买衣服拿不准颜色时，用“上浅暖、下沉冷、配饰呼应”准没错。',
        deepNote: '冷暖搭配最怕两边都“用力过猛”。借助米白、燕麦等柔和中性色做桥梁，能轻松连接雾蓝裤装与焦糖色鞋包，既显肤色通透又在首尾之间形成耐看的呼应韵律。'
      }
    },
    {
      id: 35,
      phase: 7,
      dimension: 'color',
      title: '点缀色的小心机',
      bossName: '贪心全艳怪',
      bossTaunt: '既然点缀色好看，那干脆全屋涂满！',
      taskPrompt: '压住大面积素雅比例，只让 10% 点缀发光',
      knowledgeTitle: '虚拟点睛调色师',
      badgeName: '一点朱砂章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '安静底色', min: 25, max: 80, step: 1, initial: 40, unit: '%' },
          { id: 'subShare', label: '过渡辅色', min: 10, max: 55, step: 1, initial: 44, unit: '%' },
          { id: 'accentVivid', label: '点睛鲜度', min: 15, max: 95, step: 1, initial: 94, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'mainShare', min: 56, max: 68, lowFeedback: '素底偏窄，点缀色快压得人喘不过气', highFeedback: '背景占满，客厅少了家具锚点' },
            { controlId: 'subShare', min: 24, max: 34, lowFeedback: '缺少过渡色，主角显得孤零零', highFeedback: '辅色太庞大，空间变得厚重' },
            { controlId: 'accentVivid', min: 62, max: 82, lowFeedback: '点缀色太弱，失去眼神焦点', highFeedback: '太刺眼像霓虹灯，略收一档更高级' }
          ]
        },
        samplePassValues: { mainShare: 62, subShare: 28, accentVivid: 72 },
        sampleFailValues: { mainShare: 74, subShare: 18, accentVivid: 22 }
      },
      hints: [
        '点缀色之所以迷人，全靠“面积极小、鲜度适中”。',
        '先把安静底色拉回 60% 上下，再把刺眼鲜度收一档。'
      ],
      explanation: {
        summary: '好钢用在刀刃上，亮色越克制面积，越能瞬间锁住目光。',
        dailyTip: '极简穿搭或白墙房间里，一只暖橘杯子或一幅小画就能点亮全局。',
        deepNote: '色彩心理学中的“孤立效应”指出：当画面大面积处于低饱和中性态时，仅占约10%的略高饱和点缀会成为最优先被识别的视觉锚点；若面积放大或艳度爆表，魔力反而瞬间消失。'
      }
    },

    // Phase 8 (36–40): 色彩无障碍与空间光律
    {
      id: 36,
      phase: 8,
      dimension: 'color',
      secondaryDimension: 'daily',
      title: '老人友好药盒标',
      bossName: '迷糊淡字怪',
      bossTaunt: '小粉底配鹅黄字多可爱，谁管看不清！',
      taskPrompt: '拉开 65% 明度差，让长辈一眼分清早晚用药',
      knowledgeTitle: '虚拟适老色彩师',
      badgeName: '暖心晴朗章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '标签底明', min: 8, max: 88, step: 1, initial: 58, unit: '%' },
          { id: 'textLightness', label: '说明字明', min: 12, max: 98, step: 1, initial: 66, unit: '%' },
          { id: 'guideHue', label: '色带色相', min: 0, max: 360, step: 1, initial: 52, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 10, max: 22, lowFeedback: '死黑容易反光，留一点深底质感', highFeedback: '底色不够深，难以托起粗白字' },
            { controlId: 'textLightness', min: 88, max: 98, lowFeedback: '字不够亮白，长辈老花看吃力', highFeedback: '文字已达最清晰亮度' }
          ],
          minDiff: {
            higherId: 'textLightness',
            lowerId: 'bgLightness',
            minDelta: 66,
            failFeedback: '适老标签明度差须达 66% 以上才安心！'
          }
        },
        samplePassValues: { bgLightness: 14, textLightness: 95, guideHue: 24 },
        sampleFailValues: { bgLightness: 50, textLightness: 74, guideHue: 52 }
      },
      hints: [
        '别只靠颜色区分“早/晚”，明度差不够谁都容易拿混。',
        '把标签底压至 22% 以下，字体推至 88% 以上，达成超高对比。'
      ],
      explanation: {
        summary: '好设计藏着体贴：不依赖色觉，靠大明度差照顾每一位长辈。',
        dailyTip: '帮父母贴药瓶或开关标签时，深色胶带配粗白笔字最省心醒目。',
        deepNote: '全球约8%男性存在不同程度色觉差异，老年人晶状体亦随年龄变黄，对蓝紫及相近明度色分辨力下降。适老化与无障碍设计坚持“明度+图形+文字”三重提示，让清晰成为真正的善意。'
      }
    },
    {
      id: 37,
      phase: 8,
      dimension: 'daily',
      secondaryDimension: 'color',
      title: '暮色街角暖光檐',
      bossName: '炫光招牌怪',
      bossTaunt: '整条街大红大黄互闪，远看像马戏团！',
      taskPrompt: '统一克制店招与暖墙色调，重塑温柔街角',
      knowledgeTitle: '虚拟街景光色师',
      badgeName: '暖檐灯影章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'sign_order',
            label: '招牌形制',
            initialOptionId: 'chaos_loud_signs',
            options: [
              { id: 'chaos_loud_signs', label: '大红大黄', isBest: false, feedback: '刺眼撞色互吼，整条街显得躁动廉价。' },
              { id: 'plain_gray_board', label: '死灰冷牌', isBest: false, feedback: '太寡淡没有温度，路人容易走过错过。' },
              { id: 'unify_warm_sign', label: '深棕雅招', isBest: true, feedback: '克制稳重的招牌框住夜色，质感翻倍！' }
            ]
          },
          {
            id: 'wall_color',
            label: '立面墙色',
            initialOptionId: 'dirty_gray_wall',
            options: [
              { id: 'dirty_gray_wall', label: '污旧灰墙', isBest: false, feedback: '灰败阴冷，傍晚路过都让人想快步走。' },
              { id: 'bright_white_glare', label: '惨白强漆', isBest: false, feedback: '白晃晃不耐脏，和周围老街格格不入。' },
              { id: 'warm_cream_wall', label: '米杏暖墙', isBest: true, feedback: '温润米墙映衬灯光，像老电影一样舒心！' }
            ]
          },
          {
            id: 'green_seat',
            label: '街角休憩',
            initialOptionId: 'mess_none_seat',
            options: [
              { id: 'mess_none_seat', label: '杂物乱堆', isBest: false, feedback: '空箱桶堵在门口，街景气息全散了。' },
              { id: 'small_pot_only', label: '单薄小盆', isBest: false, feedback: '略显局促，少了能坐下来歇脚的温度。' },
              { id: 'lush_bench_cafe', label: '木椅绿植', isBest: true, feedback: '一排绿植配暖木长椅，街角立马活起来！' }
            ]
          }
        ]
      },
      hints: [
        '高明的店铺不用大红底喊话，深沉木色与米墙最衬暖光。',
        '把门口杂物换成绿植与木长椅，自然把街坊请进画面里。'
      ],
      explanation: {
        summary: '柔和米墙、雅致深招与青翠绿植，让老街角散出温暖人情味。',
        dailyTip: '观察喜欢的社区小店，它们大多遵守“底色克制、材质天然”。',
        deepNote: '城市街道色彩应遵循“背景退让、局部呼吸”原则。大面积建筑立面保持低饱和暖灰或米杏色，让木质长椅、植物叶片与黄昏灯光成为流动的主角，城市便有了令人想驻足的温柔面孔。'
      }
    },
    {
      id: 38,
      phase: 8,
      dimension: 'color',
      title: '粉雾紫丁香调律',
      bossName: '死亡芭比怪',
      bossTaunt: '紫就得涂成荧光紫！粉就得闪瞎路人！',
      taskPrompt: '收敛紫色刺眼纯度，调出清雅紫丁香灰调',
      knowledgeTitle: '虚拟雾紫调律官',
      badgeName: '紫荆雾霭章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '丁香色相', min: 180, max: 340, step: 1, initial: 322, unit: '°' },
          { id: 'saturation', label: '花雾纯度', min: 8, max: 92, step: 1, initial: 86, unit: '%' },
          { id: 'lightness', label: '柔和明度', min: 28, max: 88, step: 1, initial: 44, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 262, max: 294, lowFeedback: '偏冷海蓝，向右挪回柔紫丁香区', highFeedback: '偏艳紫红了，左收一点更清雅' },
            { controlId: 'saturation', min: 14, max: 32, lowFeedback: '灰得像白墙，留一点紫荆花意', highFeedback: '太艳俗发塑料感，再掺些雾灰' },
            { controlId: 'lightness', min: 58, max: 76, lowFeedback: '偏暗发瘀沉闷，提亮透进春光', highFeedback: '太白没份量，压一点更耐看' }
          ]
        },
        samplePassValues: { hue: 278, saturation: 22, lightness: 66 },
        sampleFailValues: { hue: 284, saturation: 88, lightness: 50 }
      },
      hints: [
        '紫色最怕高饱和，一艳就容易显廉价或浮躁。',
        '挪到 262°～294° 丁香区，压纯度至 14%～32%，瞬间变高级！'
      ],
      explanation: {
        summary: '紫色是最娇气的色相，降低纯度提高明度就化作诗意雾紫。',
        dailyTip: '选紫色围巾、手机壳或PPT主题时，带灰调的芋泥紫最百搭。',
        deepNote: '光谱短波端的紫红在天然植物中极少以高纯度大面积存在，故人眼对荧光紫易生不适。像紫荆花与暮云一般掺入灰白后，既保留浪漫与书卷气，又与原木、宣纸、雾灰无缝相融。'
      }
    },
    {
      id: 39,
      phase: 8,
      dimension: 'expression',
      secondaryDimension: 'color',
      title: '素纸赭墨清秋韵',
      bossName: '赛博花灯怪',
      bossTaunt: '节气卡片贴满霓虹才够炸场！',
      taskPrompt: '退去霓虹荧光，用赭墨留白与小印找回雅韵',
      knowledgeTitle: '虚拟节气设色师',
      badgeName: '清秋宣韵章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'palette_mood',
            label: '设色气质',
            initialOptionId: 'cyber_neon_clown',
            options: [
              { id: 'cyber_neon_clown', label: '赛博霓虹', isBest: false, feedback: '电光粉紫和东方清秋完全串台啦。' },
              { id: 'muddy_black_dark', label: '死黑沉闷', isBest: false, feedback: '黑压压失去透亮感，少了秋高气爽。' },
              { id: 'autumn_ochre_ink', label: '赭黄墨韵', isBest: true, feedback: '温润宣纸托起墨山赭月，韵味悠长！' }
            ]
          },
          {
            id: 'vertical_rhythm',
            label: '诗行排布',
            initialOptionId: 'squeezed_center_box',
            options: [
              { id: 'squeezed_center_box', label: '塞满居中', isBest: false, feedback: '密密麻麻挤一起，把山月都遮住了。' },
              { id: 'random_diagonal_fly', label: '歪斜乱飞', isBest: false, feedback: '斜歪字行破坏了文人画的静谧气场。' },
              { id: 'airy_vertical_flow', label: '竖排疏朗', isBest: true, feedback: '字如清风垂落，留白里满是呼吸感！' }
            ]
          },
          {
            id: 'seal_focal',
            label: '闲章压角',
            initialOptionId: 'giant_stamp_red',
            options: [
              { id: 'giant_stamp_red', label: '巨型红印', isBest: false, feedback: '大红章喧宾夺主，像快递签收戳。' },
              { id: 'missing_no_seal', label: '缺印飘浮', isBest: false, feedback: '少了那一抹朱红锚点，构图略显空。' },
              { id: 'vermilion_balance', label: '朱印轻点', isBest: true, feedback: '一枚小印四两拨千斤，画面立稳了！' }
            ]
          }
        ]
      },
      hints: [
        '中式高级色秘诀：宣纸微暖素底 + 赭石墨色 + 极小面积朱砂。',
        '让文字轻轻竖排在一侧呼吸，留出大片静谧天光。'
      ],
      explanation: {
        summary: '素底设色、竖排疏朗、小印压角，九字就能写出东方气韵。',
        dailyTip: '发秋游或喝茶照片时，配一小段竖排文字和一点红标立刻显韵味。',
        deepNote: '传统中国画色讲究“随类赋彩”与“留白蓄气”。大面积未染的宣纸底不仅提供空气感，更令低饱和赭石、石青与墨色和谐共鸣，最终由仅占百分之一的朱砂闲章收束视觉动线。'
      }
    },
    {
      id: 40,
      phase: 8,
      dimension: 'color',
      secondaryDimension: 'composition',
      title: '光影色彩展厅卷',
      bossName: '灰蒙霓虹王',
      bossTaunt: '红墙配惨灯，画全歪着挂才算前卫！',
      taskPrompt: '统合色彩与光影法则，布好第二章收官展厅',
      knowledgeTitle: '虚拟光色策展师',
      badgeName: '光影臻境章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'space_layout',
            label: '挂画间距',
            initialOptionId: 'crowd_skew_mess',
            options: [
              { id: 'crowd_skew_mess', label: '挤歪乱挂', isBest: false, feedback: '画框斜七扭八，视线晕得找不到重点。' },
              { id: 'tight_flat_row', label: '紧挨偏密', isBest: false, feedback: '呼吸间隙不够，作品色块互相干扰。' },
              { id: 'museum_even_eye', label: '疏朗视平', isBest: true, feedback: '每幅画都有独立舞台，步步如诗！' }
            ]
          },
          {
            id: 'light_spot',
            label: '展厅灯光',
            initialOptionId: 'harsh_dark_flat',
            options: [
              { id: 'harsh_dark_flat', label: '昏暗压抑', isBest: false, feedback: '看不清细腻色彩层次，白瞎了作品。' },
              { id: 'half_plain_wash', label: '匀射白灯', isBest: false, feedback: '全屋平均发白，没有光影戏剧起伏。' },
              { id: 'spot_focus_warm', label: '暖射聚焦', isBest: true, feedback: '暖光洗亮作品，色彩立刻鲜活呼吸！' }
            ]
          },
          {
            id: 'wall_color',
            label: '展墙底色',
            initialOptionId: 'loud_chaos_red',
            options: [
              { id: 'loud_chaos_red', label: '刺眼红墙', isBest: false, feedback: '背景抢尽风头，画里的颜色全被吃掉。' },
              { id: 'cold_raw_gray', label: '冰冷水泥', isBest: false, feedback: '略显冷硬疏离，暖色作品有点打架。' },
              { id: 'morandi_warm_calm', label: '柔暖雅墙', isBest: true, feedback: '素雅米灰托住全场，圆满收官第二章！' }
            ]
          }
        ]
      },
      hints: [
        '美术馆展墙从不与作品争艳，柔和米灰才是最稳配角。',
        '配合疏朗视平线间距与精准暖射聚光，色彩才能安静发光。'
      ],
      explanation: {
        summary: '素墙退让、暖光聚焦、间距留白，是光影与色彩的终极合奏。',
        dailyTip: '在家布置照片墙时，选同色木框拉齐中心线，挂盏暖射灯立显高级。',
        deepNote: '恭喜攻克第二章「色彩进阶与光影法则」！我们从冷暖色轮、明度无障碍对比一路走到伦勃朗光影与蓝调时刻。真正的高级感，从来不是把颜料全堆上去，而是懂得何时克制、何时点亮。'
      }
    },

    // ===================== 第 3 章：摄影构图与镜头语言 (41–60) =====================
    // Phase 9 (41–45): 景别、机位与黄金点
    {
      id: 41,
      phase: 9,
      dimension: 'composition',
      title: '给目光留出余地',
      bossName: '面壁憋屈怪',
      bossTaunt: '脸贴着画框边缘，看她往哪儿望！',
      taskPrompt: '点选合适交点，给人像朝向留出舒适视线空间',
      knowledgeTitle: '虚拟留白取景师',
      badgeName: '视线舒展章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          { id: 'right_wall_cramp', label: '右缘贴边', xPercent: 88, yPercent: 46, isCorrect: false, feedback: '贴死右边快撞墙了，视线无处伸展。' },
          { id: 'bottom_squeezed', label: '贴底发矮', xPercent: 48, yPercent: 82, isCorrect: false, feedback: '头顶空旷太多，人物显得局促发沉。' },
          { id: 'left_thirds_lead', label: '左上交点', xPercent: 34, yPercent: 36, isCorrect: true, feedback: '稳落左上交点，右侧留足视线呼吸带！' },
          { id: 'dead_left_edge', label: '最左夹角', xPercent: 12, yPercent: 52, isCorrect: false, feedback: '挤到左框边缘，身体被生硬切掉一截。' }
        ]
      },
      hints: [
        '人物朝哪边看、往哪边走，那一边就要多留出空位。',
        '把人落在左上三分交点上，右半幅风景自然承接目光。'
      ],
      explanation: {
        summary: '视线留白（Lead Room）让人物不面壁，故事感顺着目光流淌。',
        dailyTip: '拍侧脸或背影时，把人放在画面偏后一侧，前方空出风景更好看。',
        deepNote: '人眼会不由自主顺着被摄者的目光方向移动。如果在目光前方留白不足，观众会产生撞墙般的压抑与截断感；顺着朝向预留约三分之二的呼吸空间，画面便立刻有了叙事延展性。'
      }
    },
    {
      id: 42,
      phase: 9,
      dimension: 'composition',
      title: '低机位拍出修长',
      bossName: '断路矮墙怪',
      bossTaunt: '平视拍一堵砖墙，高大纵深算我输！',
      taskPrompt: '选出透视汇聚线最强、最显气势的走廊视角',
      knowledgeTitle: '虚拟视角导演',
      badgeName: '穹廊汇聚章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          { id: 'corr_wall_block', visualVariant: 'block_flat_wall', title: '砖墙拦视线', isCorrect: false, feedback: '横墙堵死前方，空间瞬间变扁又压抑。' },
          { id: 'corr_tilt_dizzy', visualVariant: 'tilt_horizon_skew', title: '歪斜乱晃图', isCorrect: false, feedback: '地平线倾斜太猛，看两秒让人站不稳。' },
          { id: 'corr_pole_mess', visualVariant: 'pole_chaotic_bars', title: '杂柱切碎图', isCorrect: false, feedback: '乱七八糟竖棍截断视野，全无主次。' },
          { id: 'corr_converg_deep', visualVariant: 'converg_path_focus', title: '低角透视廊', isCorrect: true, feedback: '双线汇聚奔向尽头，纵深和气场全开！' }
        ]
      },
      hints: [
        '想把走廊拍出大片纵深，记得蹲低机身靠近地面延伸线。',
        '找出两侧边线自然向中心灭点靠拢的那一张画面。'
      ],
      explanation: {
        summary: '蹲低拍利用“近大远小”汇聚透视，普通走廊一秒变电影长廊。',
        dailyTip: '拍建筑、树荫或朋友腿长时，手机放低至腰膝高度略微仰拍。',
        deepNote: '机位高度直接改变心理压迫感与透视张力。低角度放大前景地砖与栏杆的收拢斜率，使平行线更急剧地汇聚向远方焦点，同时赋予建筑与人物挺拔修长的纪念碑气质。'
      }
    },
    {
      id: 43,
      phase: 9,
      dimension: 'composition',
      title: '前景框景的纵深',
      bossName: '平扁白板怪',
      bossTaunt: '啥前景都不要，直愣愣糊脸才够实在！',
      taskPrompt: '把暖灯笼放进前景拱窗开口，营造近中远三层',
      knowledgeTitle: '虚拟纵深摄影师',
      badgeName: '三重画境章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          { id: 'hidden_wall_left', label: '挡在暗墙', xPercent: 14, yPercent: 34, isCorrect: false, feedback: '塞在实墙外边，根本没借到窗框纵深。' },
          { id: 'frame_lower_blocked', label: '卡在底框', xPercent: 50, yPercent: 84, isCorrect: false, feedback: '压在最底边框上，显得沉重又被挡住。' },
          { id: 'mid_right_depth', label: '中景右窗', xPercent: 56, yPercent: 42, isCorrect: true, feedback: '暗框竹影远山全到位，一眼望进画中画！' },
          { id: 'top_edge_cut', label: '顶边切半', xPercent: 32, yPercent: 18, isCorrect: false, feedback: '快被顶部拱边切掉了，显得局促紧张。' }
        ]
      },
      hints: [
        '好照片不只一层：有暗前景、有亮主体、还有远景山影。',
        '把灯笼请进拱窗中央偏右开阔处，竹枝远山刚好错落呼应。'
      ],
      explanation: {
        summary: '用前景门窗做画框，能让二维照片瞬间长出近、中、远三层。',
        dailyTip: '逛公园或古镇时，贴着花窗、门洞或树叶缝隙往里拍，层次绝佳。',
        deepNote: '前景（Foreground）是最容易被新手忽略的“免费立体滤镜”。深色或轻虚化的门框与枝叶把杂乱环境挡在画外，形成天然聚光隧道，令观众产生“推窗探看”的临场沉浸感。'
      }
    },
    {
      id: 44,
      phase: 9,
      dimension: 'composition',
      title: '大小对比见气势',
      bossName: '巨物压顶怪',
      bossTaunt: '小亭子贴紧大树干，挤成一坨才亲热！',
      taskPrompt: '拉开小亭与巨树的距离，靠悬殊体量托出平衡',
      knowledgeTitle: '虚拟比例掌舵人',
      badgeName: '天地小亭章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          { id: 'touch_tree_trunk', label: '紧贴大树', xPercent: 30, yPercent: 60, isCorrect: false, feedback: '和巨树糊在一起，大树的气势被搅碎了。' },
          { id: 'too_high_float', label: '飘在半空', xPercent: 68, yPercent: 28, isCorrect: false, feedback: '悬在天上没落地，看着不稳像贴纸。' },
          { id: 'right_scale_anchor', label: '右下远亭', xPercent: 72, yPercent: 62, isCorrect: true, feedback: '一大一小隔水遥望，画面稳重又大气！' },
          { id: 'edge_falling_out', label: '右边缘边', xPercent: 90, yPercent: 64, isCorrect: false, feedback: '太靠边像快滑出画外，视觉天平悬空了。' }
        ]
      },
      hints: [
        '没有小参照物，观众很难一眼看出大树究竟有多宏伟。',
        '把温暖小亭放在右侧三分之二地面上，以小衬大又稳当。'
      ],
      explanation: {
        summary: '以小衬大是古今通用妙招，既显宏伟又让视觉天平稳稳落平。',
        dailyTip: '拍大山或巨型建筑时，请朋友穿亮衣站在远处下方做比例尺。',
        deepNote: '体量对比（Scale Contrast）依赖两个元素在尺寸与疏密上的悬殊反差。左侧沉重巨树需要足够开阔的留白呼吸，再由远方小巧暖色凉亭压住右侧力臂，瞬间唤起“天地辽阔”的诗意。'
      }
    },
    {
      id: 45,
      phase: 9,
      dimension: 'daily',
      secondaryDimension: 'composition',
      title: '俯拍静物摆台法',
      bossName: '乱摊炸台怪',
      bossTaunt: '电线书本杯子全撒桌上，真实才好看！',
      taskPrompt: '藏线立书清空杂物，搭出清爽好拍的俯拍桌角',
      knowledgeTitle: '虚拟静物造型师',
      badgeName: '方寸整台章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'cable_manage',
            label: '电线走向',
            initialOptionId: 'tangle_mess_wire',
            options: [
              { id: 'tangle_mess_wire', label: '缠成乱麻', isBest: false, feedback: '黑线像蜘蛛网横穿画面，一眼扫出焦虑。' },
              { id: 'half_clip_wire', label: '半露线扣', isBest: false, feedback: '虽然收紧点，但主线仍切碎了台面留白。' },
              { id: 'hide_tray_neat', label: '藏入线槽', isBest: true, feedback: '杂线瞬间隐身，桌面像杂志封面般利落！' }
            ]
          },
          {
            id: 'book_order',
            label: '书本陈列',
            initialOptionId: 'pile_mess_books',
            options: [
              { id: 'pile_mess_books', label: '东倒西歪', isBest: false, feedback: '书本散成斜堆，破坏了桌面的垂直秩序。' },
              { id: 'flat_stack_books', label: '平叠成摞', isBest: false, feedback: '整齐了些，但压得略闷不好抽拿。' },
              { id: 'stand_row_books', label: '竖立齐排', isBest: true, feedback: '书脊高低成韵律，拿取顺手又上镜！' }
            ]
          },
          {
            id: 'clutter_desk',
            label: '小物归置',
            initialOptionId: 'full_mess_items',
            options: [
              { id: 'full_mess_items', label: '散铺满桌', isBest: false, feedback: '零碎杂物太抢戏，根本找不到视觉主角。' },
              { id: 'move_half_items', label: '挪走一半', isBest: false, feedback: '台面稍清，但剩余物件缺少容器聚拢。' },
              { id: 'tray_plant_clear', label: '托盘绿植', isBest: true, feedback: '小物收进浅盘配一枝绿意，透气又治愈！' }
            ]
          }
        ]
      },
      hints: [
        '拍书桌或咖啡静物，第一步永远是“藏杂线、做减法”。',
        '用托盘把零散小物聚成一组，留出大片桌面才显质感。'
      ],
      explanation: {
        summary: '藏杂线、齐书脊、聚小物，平拍俯拍都自带杂志松弛感。',
        dailyTip: '拍美食或开箱照前，花 10 秒把杂乱充电线和数据纸巾移出画框。',
        deepNote: '俯拍（Flat Lay）失去了透视纵深，观众对线条整洁度与负空间格外敏感。通过隐藏杂乱曲线、对齐书本边界并用托盘践行“邻近成组”，就能让日常角落秒变清爽静物画。'
      }
    },

    // Phase 10 (46–50): 线条、韵律与几何骨相
    {
      id: 46,
      phase: 10,
      dimension: 'composition',
      title: '对称回廊的仪式',
      bossName: '歪扭乱廊怪',
      bossTaunt: '歪七扭八拍走廊，对称太老土啦！',
      taskPrompt: '选出中轴对称、视线一路直抵远方的回廊',
      knowledgeTitle: '虚拟中轴建筑师',
      badgeName: '中正回廊章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          { id: 'sym_tilt_bad', visualVariant: 'tilt_skew_angle', title: '歪斜失衡廊', isCorrect: false, feedback: '中轴一歪，庄重仪式感瞬间塌了一半。' },
          { id: 'sym_converg_ok', visualVariant: 'converg_center_axis', title: '中轴汇聚廊', isCorrect: true, feedback: '左右对称稳稳收束，自带东方殿堂气象！' },
          { id: 'sym_wall_shut', visualVariant: 'wall_block_dead', title: '死墙堵门框', isCorrect: false, feedback: '没有景深出口，看着憋闷又无聊。' },
          { id: 'sym_pole_cut', visualVariant: 'pole_chaotic_mess', title: '电线杆横挡', isCorrect: false, feedback: '前景杂杆乱穿，对称秩序被彻底搅碎。' }
        ]
      },
      hints: [
        '拍古建门廊、博物馆大厅时，站正中轴是最稳的仪式感。',
        '确保水平线笔直、左右呼应、视线畅通直抵明亮尽头。'
      ],
      explanation: {
        summary: '中轴对称自带庄严秩序，适合表现建筑气度与安静仪式感。',
        dailyTip: '拍校园大门或地铁站厅时，脚踩地砖中缝蹲平举稳手机。',
        deepNote: '对称构图看似简单，实则对精准度要求极高——只要地平线偏斜 2° 或镜头偏左半步，庄重感就会立刻瓦解。善用手机水平仪与建筑地砖中线，能轻松拍出教科书级对称大片。'
      }
    },
    {
      id: 47,
      phase: 10,
      dimension: 'composition',
      title: '不等边三角更活',
      bossName: '排排队木偶怪',
      bossTaunt: '食物排成一根横线多听话！别搞三角形！',
      taskPrompt: '移开呆板直线，把点睛食材放到灵动三角顶点',
      knowledgeTitle: '虚拟三角构图师',
      badgeName: '灵动三角章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          { id: 'line_stiff_bot', label: '排成横线', xPercent: 50, yPercent: 74, isCorrect: false, feedback: '像排队站军姿一样死板，少了灵气。' },
          { id: 'edge_spill_rim', label: '压出盘边', xPercent: 86, yPercent: 18, isCorrect: false, feedback: '跑出盘沿画框了，显得凌乱不小心。' },
          { id: 'scalene_top_peak', label: '上方顶点', xPercent: 54, yPercent: 34, isCorrect: true, feedback: '不等边三角既稳又活，食欲一下醒了！' },
          { id: 'left_heap_blob', label: '贴主菜堆', xPercent: 26, yPercent: 64, isCorrect: false, feedback: '挤成一坨糊在左下，失去了三角呼吸。' }
        ]
      },
      hints: [
        '三个元素别排成一条直棍，也别挤成对称死板堆。',
        '移到盘心偏上形成不等边三角形，视线在三点间愉快跳跃。'
      ],
      explanation: {
        summary: '三角形稳重，不等边三角形更灵动，在稳定中藏着呼吸。',
        dailyTip: '玄关摆花瓶、香薰和相框时，高—中—矮错开成三角最耐看。',
        deepNote: '从古典油画《自由引导人民》到现代餐桌静物，三角构图一直是最可靠的结构骨架。相较绝对等腰三角的严谨，微微错位的不等边三角更能打破机械感，令视线自然循环停留。'
      }
    },
    {
      id: 48,
      phase: 10,
      dimension: 'composition',
      title: '曲线S形流动感',
      bossName: '僵硬刺角怪',
      bossTaunt: '到处都是尖锐折角，谁要柔美曲线！',
      taskPrompt: '选出轮廓圆融流转、最富有温柔呼吸感的图形',
      knowledgeTitle: '虚拟流线律动师',
      badgeName: '柔弧生韵章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          { id: 'line_sharp_zag', visualVariant: 'sharp_spike_bolt', title: '锯齿尖角形', isCorrect: false, feedback: '锋利尖刺带来警惕感，缺少流畅温柔。' },
          { id: 'line_square_stiff', visualVariant: 'square_rigid_box', title: '封闭死方框', isCorrect: false, feedback: '横平竖直过于规整，画面略显僵硬闭塞。' },
          { id: 'line_tri_steep', visualVariant: 'triangle_arrow_peak', title: '陡峭尖三角', isCorrect: false, feedback: '指向性太强略紧绷，缺乏舒展流动感。' },
          { id: 'line_round_flow', visualVariant: 'round_curve_soft', title: '圆融双弧形', isCorrect: true, feedback: '双圆与微笑弧流畅交融，温柔又有生命力！' }
        ]
      },
      hints: [
        '河流蜿蜒、山丘起伏、丝带轻舞，都藏着让人放松的弧线。',
        '找那枚轮廓顺滑圆润、视线能温柔滑动一圈的徽标。'
      ],
      explanation: {
        summary: '直线干脆利落，曲线轻盈流转，能温柔延长目光停留时间。',
        dailyTip: '拍小路、溪流或围巾飘动时，抓一段柔美弧线画面立刻变高级。',
        deepNote: '英国画家荷加斯称 S 形为“美之线”。相较尖锐折角触发的紧张避让反射，连续圆弧引导眼球平滑减速、优雅游走，天然联结自然山川与有机生命，传递温暖舒缓的情绪。'
      }
    },
    {
      id: 49,
      phase: 10,
      dimension: 'composition',
      title: '避开头顶杂线条',
      bossName: '穿头电线怪',
      bossTaunt: '背景杂物正好扎头顶，像长了两根天线！',
      taskPrompt: '移开拥挤死角，把人像放进干净清爽的三分位',
      knowledgeTitle: '虚拟净景排雷师',
      badgeName: '清净背景章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          { id: 'head_on_arch', label: '顶住门梁', xPercent: 34, yPercent: 52, isCorrect: false, feedback: '头顶正好卡在深色门洞线上，看着怪挤。' },
          { id: 'far_right_edge', label: '右边缘切', xPercent: 88, yPercent: 40, isCorrect: false, feedback: '半个肩膀贴出画框，显得很仓促。' },
          { id: 'clean_terrace_spot', label: '右上晴空', xPercent: 68, yPercent: 36, isCorrect: true, feedback: '背景干净通透，主角头肩线条清晰清爽！' },
          { id: 'low_corner_dark', label: '左下缩角', xPercent: 18, yPercent: 78, isCorrect: false, feedback: '缩在角落存在感太弱，浪费了大片天光。' }
        ]
      },
      hints: [
        '按下快门前，眼睛先绕主角脑袋四周扫一圈“排雷”。',
        '避开横穿头顶的门檐与电线，站到浅净开阔的右上交点。'
      ],
      explanation: {
        summary: '好人像不仅看表情，还要看脑袋后面干不干净、有没有“长天线”。',
        dailyTip: '拍游客照只需左右挪两步，就能让树枝灯杆神奇地避开头顶。',
        deepNote: '构图中的“切线干扰（Tangent）”指背景线条恰巧擦过或刺入主体轮廓，会瞬间破坏前后空间分离感。养成快门前一秒“巡检边缘”的习惯，是新手迈向进阶摄影师最立竿见影的一步。'
      }
    },
    {
      id: 50,
      phase: 10,
      dimension: 'composition',
      secondaryDimension: 'daily',
      title: '建筑立面韵律拍',
      bossName: '杂牌切割怪',
      bossTaunt: '三块大花牌瞎糊墙，韵律节奏全切碎！',
      taskPrompt: '理顺招牌墙面与前景节奏，拍出街景建筑韵律',
      knowledgeTitle: '虚拟街景构图师',
      badgeName: '檐廊韵律章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'sign_rhythm',
            label: '招牌横带',
            initialOptionId: 'chaos_loud_mix',
            options: [
              { id: 'chaos_loud_mix', label: '高低乱拼', isBest: false, feedback: '大小不一红黄互撞，把建筑线条全切碎。' },
              { id: 'plain_small_gray', label: '缩成灰块', isBest: false, feedback: '虽不刺眼，却乏力撑不起立面横带比例。' },
              { id: 'unify_clean_band', label: '齐整横带', isBest: true, feedback: '与雨棚平行成节奏，立面一下稳重耐看！' }
            ]
          },
          {
            id: 'wall_facade',
            label: '立面基调',
            initialOptionId: 'dirty_old_gray',
            options: [
              { id: 'dirty_old_gray', label: '灰暗斑驳', isBest: false, feedback: '脏灰底色压住了窗框和雨棚的几何节奏。' },
              { id: 'bright_white_glare', label: '刺眼冷白', isBest: false, feedback: '强反光失去温润肌理，拍出来容易过曝。' },
              { id: 'warm_brick_cream', label: '暖米素面', isBest: true, feedback: '素面衬托对称双窗与绿植，韵律清晰极了！' }
            ]
          },
          {
            id: 'bench_green',
            label: '对称绿植',
            initialOptionId: 'none_mess_boxes',
            options: [
              { id: 'none_mess_boxes', label: '杂箱挡角', isBest: false, feedback: '垃圾箱破坏了左右呼应，前景杂乱无章。' },
              { id: 'pot_one_side', label: '单侧一盆', isBest: false, feedback: '一侧重一侧空，画面略微有点歪斜失衡。' },
              { id: 'lush_bench_pair', label: '双绿木椅', isBest: true, feedback: '左右绿植夹着木长椅，节奏像音乐小节！' }
            ]
          }
        ]
      },
      hints: [
        '建筑美藏在“重复、对齐、呼应”形成的视觉节拍里。',
        '让招牌与雨棚齐平，两侧绿植对称框出中央长椅。'
      ],
      explanation: {
        summary: '对齐横带、干净素墙与呼应绿植，能拍出音乐般的建筑韵律。',
        dailyTip: '逛老街拍门面时，正对建筑站直并利用重复窗格构图超上镜。',
        deepNote: '格式塔“连续性与节奏原则”同样主宰建筑立面摄影。当招牌高度乱跳、杂物堆放无序时，视线被迫频频打断；一旦横带平齐、要素呼应，普通街角也能拍出明信片般的秩序美。'
      }
    },

    // Phase 11 (51–55): 视觉平衡与留白呼吸
    {
      id: 51,
      phase: 11,
      dimension: 'composition',
      title: '轻重色块杠杆律',
      bossName: '翘头翻车怪',
      bossTaunt: '全压左边把画面压翻，右边空着喝西北风！',
      taskPrompt: '选好右侧暖色配重点，借力杠杆稳住画面天平',
      knowledgeTitle: '虚拟平衡力学家',
      badgeName: '支点稳衡章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          { id: 'left_crowd_heavy', label: '树下挤堆', xPercent: 18, yPercent: 66, isCorrect: false, feedback: '重物都叠左边，整张画都快往左翻车啦。' },
          { id: 'middle_no_lever', label: '正中压轴', xPercent: 48, yPercent: 60, isCorrect: false, feedback: '放在支点附近起不到平衡力臂的作用。' },
          { id: 'far_right_tiny', label: '贴框将坠', xPercent: 92, yPercent: 60, isCorrect: false, feedback: '贴边过险，视线差点被甩出画框之外。' },
          { id: 'right_lever_gold', label: '右侧支臂', xPercent: 74, yPercent: 60, isCorrect: true, feedback: '暖亭借远力臂轻托巨树，稳稳平衡不呆板！' }
        ]
      },
      hints: [
        '记住跷跷板原理：大块深树重，小块暖亭要放得稍远一点。',
        '不要贴死右边边框，留在约四分之三处最为优雅稳妥。'
      ],
      explanation: {
        summary: '视觉权重像跷跷板：大深元素配远距离小暖元素，动态平衡最妙。',
        dailyTip: '拍海边日落或孤树时，主景偏左，右边留一点帆影或晚霞呼应。',
        deepNote: '鲁道夫·阿恩海姆在《艺术与视知觉》中指出，物体在画面边缘产生的视觉力矩远大于中心。运用“近重远轻”的非对称平衡法则，既打破死板对称，又令空间张力浑然天成。'
      }
    },
    {
      id: 52,
      phase: 11,
      dimension: 'composition',
      title: '大留白制造寂静',
      bossName: '聒噪贴纸怪',
      bossTaunt: '哪儿空哪儿就得贴满！留白是偷懒！',
      taskPrompt: '选出大面积留白、最具宁静诗意的一款构图',
      knowledgeTitle: '虚拟寂静捕手',
      badgeName: '空谷余音章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          { id: 'quiet_crowded_ads', visualVariant: 'rainbow_crowded_spam', title: '满版花广告', isCorrect: false, feedback: '信息扑面吼叫，连一丝呼吸缝隙都不留。' },
          { id: 'quiet_heavy_frame', visualVariant: 'gray_heavy_border', title: '黑框憋闷款', isCorrect: false, feedback: '粗黑死边压得死紧，窒息又沉重。' },
          { id: 'quiet_poetic_clean', visualVariant: 'clean_zen_minimal', title: '空谷远山款', isCorrect: true, feedback: '素纸如云雾裹住远山，一眼听见安静风声！' },
          { id: 'quiet_skew_clash', visualVariant: 'clash_skew_stripes', title: '斜条割裂款', isCorrect: false, feedback: '斜撞块面切得七零八落，宁静感荡然无存。' }
        ]
      },
      hints: [
        '留白不是浪费画布，而是把噪音关在门外的静音键。',
        '选那张主图形小而精致、周围留出从容素纸的画面。'
      ],
      explanation: {
        summary: '大留白就像画面里的静音键，让小主体瞬间发出温柔回响。',
        dailyTip: '拍一枝花或一朵云时，敢于让天空或白墙占满画面七成试试。',
        deepNote: '极简摄影与东方留白共同证明：当干扰元素被清空后，观众的注意力密度会大幅提升，连最纤细的一道山脉曲线或一枚小红印都拥有惊人的情绪穿透力。'
      }
    },
    {
      id: 53,
      phase: 11,
      dimension: 'composition',
      title: '景中景双重画框',
      bossName: '漏风杂景怪',
      bossTaunt: '窗边堆满破杂物，哪有心情看远山！',
      taskPrompt: '借拱窗与竹枝合围远山，把暖灯笼请进焦心',
      knowledgeTitle: '虚拟画框魔术师',
      badgeName: '月洞锁景章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          { id: 'frame_left_wall', label: '埋进暗柱', xPercent: 18, yPercent: 48, isCorrect: false, feedback: '被深色墙柱吞掉，看不到外面的山景层次。' },
          { id: 'frame_right_sill', label: '滑向右下', xPercent: 80, yPercent: 68, isCorrect: false, feedback: '贴到暗框下角，构图显得歪斜憋屈。' },
          { id: 'frame_inner_focus', label: '拱窗正心', xPercent: 48, yPercent: 46, isCorrect: true, feedback: '远山竹影拱框层层套叠，美如园林月洞门！' },
          { id: 'frame_too_high', label: '顶住拱顶', xPercent: 50, yPercent: 16, isCorrect: false, feedback: '顶着上边缘太紧，压掉了天光呼吸余地。' }
        ]
      },
      hints: [
        '拱门、竹影、远山一层套一层，像把风景装进相框。',
        '把主角稳稳放进最明亮通透的拱窗视觉中心偏左处。'
      ],
      explanation: {
        summary: '景中景就是天然的画框套画框，把普通远山拍出电影诗意。',
        dailyTip: '坐火车、逛书店或站在阳台时，试试透过窗棂框住窗外一角光。',
        deepNote: '苏州园林的漏窗与借景之所以百看不厌，是因为框架同时完成了“遮丑”与“引睛”两件事：它隔绝周边杂讯，并借由透视收敛将远方风景转化为挂在墙上的动态水墨。'
      }
    },
    {
      id: 54,
      phase: 11,
      dimension: 'composition',
      title: '减法构图去杂物',
      bossName: '贪多累赘怪',
      bossTaunt: '一根羽毛都不许删！塞满才算有诚意！',
      taskPrompt: '删掉冗余线条与噪点，留下神韵十足的飞燕',
      knowledgeTitle: '虚拟减法构图师',
      badgeName: '删繁就简章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          { id: 'sub_feather_busy', visualVariant: 'detailed_feather_heavy', title: '繁毛堆砌图', isCorrect: false, feedback: '满身羽毛细纹太碎，反而模糊了飞翔姿态。' },
          { id: 'sub_dot_lost', visualVariant: 'dot_tiny_abstract', title: '过简小方点', isCorrect: false, feedback: '减过了头，连燕子的特征剪影都丢光啦。' },
          { id: 'sub_broken_lines', visualVariant: 'broken_mess_lines', title: '断线乱涂鸦', isCorrect: false, feedback: '乱线交错没有章法，视线被缠在里面出不去。' },
          { id: 'sub_essence_wing', visualVariant: 'essence_clean_swallow', title: '利落飞燕影', isCorrect: true, feedback: '删到刚刚好，一笔羽尾灵动直飞春空！' }
        ]
      },
      hints: [
        '摄影和绘画都是做减法：把无关紧要的东西统统请出门。',
        '但减法不是删空，而是保住最具辨识度的剪刀尾神韵。'
      ],
      explanation: {
        summary: '减去杂音、留住神韵，就是“少即是多”最动人的构图法则。',
        dailyTip: '拍花朵或静物时走近半步换干净墙面，比事后疯狂P图管用十倍。',
        deepNote: '新手拍照总想把所有好看的东西都塞进画面，结果重点全被稀释。真正的克制是在不断剥离干扰之后，依然保留能一眼讲清故事的核心剪影。'
      }
    },
    {
      id: 55,
      phase: 11,
      dimension: 'daily',
      secondaryDimension: 'composition',
      title: '留一圈盘沿画框',
      bossName: '满溢大碗怪',
      bossTaunt: '盛到盘边流汤才叫实惠！留啥白呀！',
      taskPrompt: '选好点睛配菜落点，保留一圈干净餐盘留白',
      knowledgeTitle: '虚拟餐桌留白师',
      badgeName: '净沿盈盘章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          { id: 'plate_spill_top', label: '滑出盘边', xPercent: 86, yPercent: 20, isCorrect: false, feedback: '都跑到盘沿外面去了，显得邋遢没收口。' },
          { id: 'plate_low_crowd', label: '贴底挤堆', xPercent: 30, yPercent: 72, isCorrect: false, feedback: '把左侧挤满且贴边太近，失了圆盘画框感。' },
          { id: 'plate_inner_gold', label: '内圈三角', xPercent: 48, yPercent: 36, isCorrect: true, feedback: '盘沿干净留白，内圈三角饱满精致超诱人！' },
          { id: 'plate_flat_line', label: '拉成扁线', xPercent: 54, yPercent: 74, isCorrect: false, feedback: '排成平线太紧贴下沿，呼吸空间不匀。' }
        ]
      },
      hints: [
        '把洁白的圆盘外圈想象成裱画用的白色卡纸框。',
        '所有食材收在盘心偏上形成三角形，卖相立刻升两档。'
      ],
      explanation: {
        summary: '盘子外沿的 20% 留白就是天然画框，让家常菜秒变餐厅大片。',
        dailyTip: '下次盛炒菜或甜点别铺满，装八分满并擦净盘边汤汁试试。',
        deepNote: '留白不仅关乎雅致，更传递“从容与掌控感”。一圈洁净无渍的盘沿把观众视线稳稳聚拢在中心食材的色泽与肌理上，这与博物馆装裱画作使用宽幅卡纸的原理如出一辙。'
      }
    },

    // Phase 12 (56–60): 叙事镜头与故事感
    {
      id: 56,
      phase: 12,
      dimension: 'composition',
      title: '水平线放平才稳',
      bossName: '晕船歪框怪',
      bossTaunt: '斜着歪着拍才够潮！平平稳稳多无聊！',
      taskPrompt: '选出地平线笔直稳定、视线顺畅的安心镜头',
      knowledgeTitle: '虚拟稳像摄影师',
      badgeName: '水平澄镜章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          { id: 'hor_tilt_bad', visualVariant: 'tilt_dizzy_angle', title: '倾斜晕船照', isCorrect: false, feedback: '地平线歪了快二十度，整个人像要滑出画外。' },
          { id: 'hor_wall_flat', visualVariant: 'wall_shut_dead', title: '闷墙封死图', isCorrect: false, feedback: '虽然没歪，但一堵死墙把视野堵透了。' },
          { id: 'hor_converg_ok', visualVariant: 'converg_level_view', title: '水平稳透视', isCorrect: true, feedback: '地平线平直如镜，纵深稳稳铺向远方！' },
          { id: 'hor_pole_chaos', visualVariant: 'pole_skew_bars', title: '歪杆乱交叉', isCorrect: false, feedback: '斜杆乱插太焦虑，完全失去画面稳定感。' }
        ]
      },
      hints: [
        '没有强烈悬疑或动感需求时，歪斜地平线只会让人发晕。',
        '找那张水平端正、左右平稳且视线畅通引导向前的图。'
      ],
      explanation: {
        summary: '平直水平线给人安稳踏实感，是风景和建筑摄影的底线。',
        dailyTip: '打开手机相机“水平仪”，两条小十字重合那刻再按快门。',
        deepNote: '人耳前庭系统天生对重力垂直与水平极为敏感。只有刻意营造失衡、惊险氛围的“荷兰角”才使用大倾角；日常纪实、海平面与街景若无意歪斜，观众潜意识会立刻生出疲惫与不适。'
      }
    },
    {
      id: 57,
      phase: 12,
      dimension: 'composition',
      secondaryDimension: 'color',
      title: '电影感暗角聚光',
      bossName: '漏光全亮怪',
      bossTaunt: '四面八方全照亮，哪儿来的故事悬念！',
      taskPrompt: '压暗周围环境光，借暖聚光锁住客厅故事中心',
      knowledgeTitle: '虚拟影调叙事师',
      badgeName: '微光剧场章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'ambient_base',
            label: '暗部退让',
            initialOptionId: 'harsh_white_all',
            options: [
              { id: 'harsh_white_all', label: '全屋死亮', isBest: false, feedback: '亮得一览无余，把电影故事氛围全冲淡了。' },
              { id: 'dim_off_black', label: '黑到丢形', isBest: false, feedback: '黑得什么也看不清，失去了空间呼吸。' },
              { id: 'warm_soft_low', label: '柔暖微托', isBest: true, feedback: '退暗周围衬托光池，剧场感立刻涌现！' }
            ]
          },
          {
            id: 'task_focus',
            label: '主角光束',
            initialOptionId: 'none_main_beam',
            options: [
              { id: 'none_main_beam', label: '关闭主灯', isBest: false, feedback: '少了最抓人的暖光池，视线不知道往哪看。' },
              { id: 'cold_glare_spot', label: '刺眼冷光', isBest: false, feedback: '冷白硬光像审讯现场，少了温暖故事味。' },
              { id: 'warm_lamp_pool', label: '暖池聚焦', isBest: true, feedback: '柔和暖光稳稳照亮角落，像电影定格帧！' }
            ]
          },
          {
            id: 'accent_mood',
            label: '画幅余晖',
            initialOptionId: 'none_art_light',
            options: [
              { id: 'none_art_light', label: '背景漆黑', isBest: false, feedback: '后景太死沉，故事少了可回味的细节线索。' },
              { id: 'neon_purple_bg', label: '紫粉霓虹', isBest: false, feedback: '彩光过于浮躁，破坏了静谧沉浸的叙事。' },
              { id: 'warm_art_wash', label: '微暖洗墙', isBest: true, feedback: '一缕暗角暖光呼应挂画，意境醇厚耐品！' }
            ]
          }
        ]
      },
      hints: [
        '电影感来自“明暗有舍得”：不该亮的地方放心暗下去。',
        '保留一盏暖光池与轻轻洗亮墙画的余光，故事就自己开口。'
      ],
      explanation: {
        summary: '适度暗角压住四周干扰，让那一束暖光把视线牢牢吸进故事。',
        dailyTip: '夜晚拍桌面手账或茶杯时，关顶灯只留台灯斜照，氛围绝美。',
        deepNote: '影调控制是视觉叙事的“聚光灯”。相比一览无遗的均匀照明，明暗对比能隐藏无关细节、制造留白悬念，引导观众在暗处发挥想象，并在亮处收获情感共鸣。'
      }
    },
    {
      id: 58,
      phase: 12,
      dimension: 'composition',
      title: '抓拍行走动势感',
      bossName: '卡边绊脚怪',
      bossTaunt: '脚刚迈出就把边切掉，摔一跤多搞笑！',
      taskPrompt: '把行走人物放进右侧三分交点，留出前方奔跑路',
      knowledgeTitle: '虚拟动势抓拍师',
      badgeName: '风行留白章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          { id: 'walk_cut_left', label: '撞到左框', xPercent: 12, yPercent: 48, isCorrect: false, feedback: '人物往左走却贴死左边，看着马上要撞墙。' },
          { id: 'walk_dead_bot', label: '贴底卡脚', xPercent: 52, yPercent: 84, isCorrect: false, feedback: '脚下全被截断，完全失去迈步轻盈感。' },
          { id: 'walk_right_thirds', label: '右上留路', xPercent: 68, yPercent: 36, isCorrect: true, feedback: '身后留路眼前舒展，抓拍感充满轻快动势！' },
          { id: 'walk_edge_right', label: '右框擦边', xPercent: 90, yPercent: 50, isCorrect: false, feedback: '半个后背卡出边缘，动势一下泄光了。' }
        ]
      },
      hints: [
        '抓拍动势最忌“堵在运动方向面前”或“卡在死边上”。',
        '站到黄金交点上，给人物身后和视野前方留出舒展空间。'
      ],
      explanation: {
        summary: '运动与视线一样需要“前方余白”，才能让人读出流动和故事。',
        dailyTip: '抓拍骑车或散步的朋友时，让他的身前比身后多留出一倍空位。',
        deepNote: '构图中的动势感依赖心理预期路径。将行进主体置于九宫格交点，既能通过非对称制造跃动失衡感，又预留了“下一秒将会走到哪里”的想象舞台，让静态照片活起来。'
      }
    },
    {
      id: 59,
      phase: 12,
      dimension: 'expression',
      secondaryDimension: 'composition',
      title: '剪影叙事一瞬美',
      bossName: '噪点描边怪',
      bossTaunt: '涂满密密麻麻杂点，细节多才算真实！',
      taskPrompt: '选出轮廓利落、一瞬间就能讲出春天故事的剪影',
      knowledgeTitle: '虚拟剪影诗人',
      badgeName: '一掠春风章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          { id: 'sil_noisy_mess', visualVariant: 'broken_noisy_lines', title: '杂线乱划痕', isCorrect: false, feedback: '轮廓碎成一堆乱草，根本读不出飞翔姿态。' },
          { id: 'sil_essence_fly', visualVariant: 'essence_spring_wing', title: '流线飞燕影', isCorrect: true, feedback: '一掠羽翼轻盈穿空，弹簧般的春意扑面来！' },
          { id: 'sil_feather_cram', visualVariant: 'detailed_feather_crowded', title: '沉重羽毛堆', isCorrect: false, feedback: '堆得太实太沉，燕子快飞不起来啦。' },
          { id: 'sil_dot_empty', visualVariant: 'dot_square_stiff', title: '呆板方块标', isCorrect: false, feedback: '死板的几何方块，完全丢掉了轻盈诗意。' }
        ]
      },
      hints: [
        '优秀的剪影像诗里的动词：靠姿态本身说话，不靠堆细节。',
        '找那道弧线舒展、一眼能感受到振翅风速的飞燕剪影。'
      ],
      explanation: {
        summary: '姿态大于细节：干净有力的剪影一秒就能唤起情绪记忆。',
        dailyTip: '日落时分拍飞鸟、路灯或挥手剪影，背景越纯剪影越动人。',
        deepNote: '在去除表面纹理与颜色后，仅剩外部轮廓的剪影迫使观众调动自身记忆补全故事。只要关键动作弧线精准有力（如展翅与尾叉），极简反而拥有跨越语言的感染力。'
      }
    },
    {
      id: 60,
      phase: 12,
      dimension: 'composition',
      secondaryDimension: 'expression',
      title: '摄影个展墙面序',
      bossName: '乱挂菜市场王',
      bossTaunt: '高低大小瞎贴满墙，逛展像逛菜市场！',
      taskPrompt: '排顺视平线挂画间距与灯光，完成第三章摄影展',
      knowledgeTitle: '虚拟影展策展师',
      badgeName: '光影画廊章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'space_layout',
            label: '挂画排布',
            initialOptionId: 'crowd_skew_mess',
            options: [
              { id: 'crowd_skew_mess', label: '斜歪挤满', isBest: false, feedback: '画框高高低低贴一块，照片节奏全散架。' },
              { id: 'tight_flat_line', label: '紧贴太密', isBest: false, feedback: '相邻照片色块互抢，少了静心观看的停顿。' },
              { id: 'museum_even_eye', label: '视平留白', isBest: true, feedback: '按视平线均匀拉开呼吸，观展如读诗行！' }
            ]
          },
          {
            id: 'light_spot',
            label: '轨道照明',
            initialOptionId: 'harsh_dark_flat',
            options: [
              { id: 'harsh_dark_flat', label: '暗淡模糊', isBest: false, feedback: '暗部细节全糊进阴影，白费了摄影师苦心。' },
              { id: 'half_plain_wash', label: '匀光白照', isBest: false, feedback: '整面墙平平亮亮，照片缺少跳脱出的质感。' },
              { id: 'spot_focus_warm', label: '精准暖射', isBest: true, feedback: '光束稳落画框中央，像把观众请进故事里！' }
            ]
          },
          {
            id: 'wall_color',
            label: '展墙底调',
            initialOptionId: 'loud_chaos_bg',
            options: [
              { id: 'loud_chaos_bg', label: '刺眼红底', isBest: false, feedback: '强色墙面剧烈抢戏，毁掉了照片本来影调。' },
              { id: 'cold_raw_cement', label: '冷灰死沉', isBest: false, feedback: '略显冷漠生硬，削弱了人文纪实的温度。' },
              { id: 'morandi_warm_gray', label: '温润素墙', isBest: true, feedback: '低调米灰托出全部影调，圆满通关第三章！' }
            ]
          }
        ]
      },
      hints: [
        '摄影展的黄金高度：画心中心线离地约 1.5 米（视平线）。',
        '素净温润展墙配上均匀留白与精准聚光，作品会自己发光。'
      ],
      explanation: {
        summary: '构图不止在一张画里，也延伸到墙面挂画间距与观众视线。',
        dailyTip: '家里挂三幅装饰画时，先对齐中线再留约画宽三分之一的间隙。',
        deepNote: '恭喜完成第三章「摄影构图与镜头语言」！从黄金九宫格、视觉天平、引导线到框景与剪影，真正的构图大师不仅会剪裁眼前风景，更能编排整面展墙的观展节奏与情绪起伏。'
      }
    },

    // ===================== 第 4 章：平面排版与信息秩序 (61–80) =====================
    // Phase 13 (61–65): 字体气质与层级阶梯
    {
      id: 61,
      phase: 13,
      dimension: 'expression',
      title: '字号跳跃拉开序',
      bossName: '等大复读怪',
      bossTaunt: '标题正文一样大！公平民主别抢戏！',
      taskPrompt: '拉开字号阶梯、分组留隙并单点提亮核心标签',
      knowledgeTitle: '虚拟层级排版师',
      badgeName: '字阶阶梯章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'title_scale',
            label: '字号比例',
            initialOptionId: 'flat_same_size',
            options: [
              { id: 'flat_same_size', label: '全一样齐', isBest: false, feedback: '满版字号拉不开，眼睛扫半天找不到重点。' },
              { id: 'chaotic_font_mix', label: '花哨混跳', isBest: false, feedback: '字体忽大忽斜太跳脱，读起来像绕口令。' },
              { id: 'clear_hierarchy_scale', label: '阶梯倍增', isBest: true, feedback: '主标放大两倍领航，扫一眼秒懂主题！' }
            ]
          },
          {
            id: 'info_grouping',
            label: '信息区块',
            initialOptionId: 'wall_text_pack',
            options: [
              { id: 'wall_text_pack', label: '密排成墙', isBest: false, feedback: '文字糊成一堵砖墙，路人直接失去阅读欲。' },
              { id: 'random_scatter_fly', label: '斜飞乱飘', isBest: false, feedback: '日期地点各飞一角，视线像在迷宫乱撞。' },
              { id: 'grouped_card_gap', label: '分组留隙', isBest: true, feedback: '时间地点装进柔卡，三秒钟就能记牢！' }
            ]
          },
          {
            id: 'accent_highlight',
            label: '强调色彩',
            initialOptionId: 'all_red_loud',
            options: [
              { id: 'all_red_loud', label: '通篇标红', isBest: false, feedback: '处处大红警报，等于把真正重点淹没了。' },
              { id: 'no_contrast_gray', label: '处处浅淡', isBest: false, feedback: '对比度弱得像褪色，远看几乎一片模糊。' },
              { id: 'single_focal_tag', label: '单点提亮', isBest: true, feedback: '仅点亮行动标签，克制又抓眼球！' }
            ]
          }
        ]
      },
      hints: [
        '排版第一铁律：敢于拉开字号差，主标至少是正文的 2 倍。',
        '信息归类入卡，强调色只留给最关键的“什么时候来”。'
      ],
      explanation: {
        summary: '敢拉大字号差，读者才不用费力猜“哪句最重要”。',
        dailyTip: '写周报或活动群通知时，核心结论加粗放大，细节分点收进下一层。',
        deepNote: '平面排版的视觉层级（Typographic Hierarchy）像交响乐指挥，通过字号、字重、间距与留白的倍比（如 1 : 1.618 : 2.6）依次引导视线完成“扫标题—看要点—查行动”。'
      }
    },
    {
      id: 62,
      phase: 13,
      dimension: 'expression',
      title: '圆体亲和方体稳',
      bossName: '冷硬尖锋怪',
      bossTaunt: '绘本馆招牌就该用满身尖刺才够酷！',
      taskPrompt: '选出气质最吻合社区绘本馆的温柔图形语言',
      knowledgeTitle: '虚拟字形品鉴师',
      badgeName: '方圆语汇章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          { id: 'type_sharp_spike', visualVariant: 'sharp_jagged_warn', title: '锋利警告刺', isCorrect: false, feedback: '尖锐锯齿自带危险信号，小孩看了一秒紧张。' },
          { id: 'type_square_block', visualVariant: 'square_grid_iron', title: '刚硬冷铁块', isCorrect: false, feedback: '方正过头略严肃，像银行金库而非绘本角。' },
          { id: 'type_triangle_peak', visualVariant: 'triangle_arrow_peak', title: '疾冲箭头尖', isCorrect: false, feedback: '速度冲劲强，却缺少安静共读的包容温度。' },
          { id: 'type_round_warm', visualVariant: 'round_soft_embrace', title: '圆润包容弧', isCorrect: true, feedback: '圆角弧线温柔友好，像妈妈怀抱般安心！' }
        ]
      },
      hints: [
        '图形和字体都有性格：选气质前先问“是给谁看的？”。',
        '儿童绘本与治愈茶饮最适合圆润流畅、无尖角的造型。'
      ],
      explanation: {
        summary: '选字体与徽标就像选穿搭：场合气质对了，第一眼就信任。',
        dailyTip: '做生日请柬试圆体或手写感，做合同或财报选规整黑体与宋体。',
        deepNote: '形态心理学表明，圆形与柔和圆角引发安全、温暖与亲近联想；方形传递可靠、规则与专业；尖锐三角形与斜向箭头则表达速度、冲突或警示。风格匹配比炫技更重要。'
      }
    },
    {
      id: 63,
      phase: 13,
      dimension: 'expression',
      title: '删掉一半字更响',
      bossName: '话痨砌墙怪',
      bossTaunt: '把整篇演讲稿全贴上PPT！省得背稿！',
      taskPrompt: '精简长句墙、突出关键柱并换上干净素底页',
      knowledgeTitle: '虚拟减字编辑师',
      badgeName: '三点提要章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'text_density',
            label: '文字密度',
            initialOptionId: 'wall_dense_copy',
            options: [
              { id: 'wall_dense_copy', label: '满屏长句', isBest: false, feedback: '观众忙着读小字，根本顾不上听你讲话！' },
              { id: 'half_some_lines', label: '删留半屏', isBest: false, feedback: '还是偏啰嗦，扫一眼抓不住三个核心词。' },
              { id: 'short_bullet_key', label: '三行短句', isBest: true, feedback: '提炼三个短词要点，听众秒懂又记住！' }
            ]
          },
          {
            id: 'chart_visual',
            label: '数据图表',
            initialOptionId: 'mess_rainbow_3d',
            options: [
              { id: 'mess_rainbow_3d', label: '彩虹花柱', isBest: false, feedback: '五颜六色互相打架，谁才是主角看不清。' },
              { id: 'plain_raw_gray', label: '全灰无焦点', isBest: false, feedback: '整洁了些，但缺少引导视线的关键高光。' },
              { id: 'focus_clean_bar', label: '单柱高亮', isBest: true, feedback: '弱化配角点亮冠军柱，结论不言自明！' }
            ]
          },
          {
            id: 'bg_layout',
            label: '页面底色',
            initialOptionId: 'busy_neon_bg',
            options: [
              { id: 'busy_neon_bg', label: '炫彩花底', isBest: false, feedback: '几何花纹撞色抢戏，后排观众看花眼。' },
              { id: 'plain_cold_gray', label: '偏冷灰底', isBest: false, feedback: '略显沉闷单调，少了温和清晰的亲和力。' },
              { id: 'clean_warm_white', label: '米白留白', isBest: true, feedback: '干净暖白托起全部信息，专业气质满格！' }
            ]
          }
        ]
      },
      hints: [
        '幻灯片是“视觉路牌”，不是给你照着念的 Word 文档。',
        '每页砍掉废话留 3 个短词，背景素净、图表只亮一根重点柱。'
      ],
      explanation: {
        summary: '文字减半、信息翻倍：PPT 负责亮结论，嘴巴负责讲故事。',
        dailyTip: '汇报前试着把每条要点压缩成 8 个字以内，听众抬头率暴涨。',
        deepNote: '认知负荷理论指出，人类无法同时高效阅读长段文字并聆听口头讲解。精炼为关键词短句、配合干净留白与单焦点图表，才能实现“眼耳分工协作”的高效信息传达。'
      }
    },
    {
      id: 64,
      phase: 13,
      dimension: 'color',
      secondaryDimension: 'expression',
      title: '正文阅读高对比',
      bossName: '灰雾催眠怪',
      bossTaunt: '浅粉字配淡灰底，看三行就犯困才绝！',
      taskPrompt: '调出柔和素亮纸底配深炭墨字，守护舒适长阅读',
      knowledgeTitle: '虚拟可读性判官',
      badgeName: '净墨长读章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '底纸明度', min: 20, max: 96, step: 1, initial: 64, unit: '%' },
          { id: 'textLightness', label: '正文墨明', min: 8, max: 82, step: 1, initial: 46, unit: '%' },
          { id: 'guideHue', label: '主题色相', min: 0, max: 360, step: 1, initial: 218, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 86, max: 96, lowFeedback: '底纸太发灰发脏，提亮至柔白宣纸感', highFeedback: '底纸亮度已到边缘啦' },
            { controlId: 'textLightness', min: 10, max: 24, lowFeedback: '纯黑过硬易炫光，留一丁点炭灰温柔', highFeedback: '正文太浅费眼，再压深一些' }
          ],
          minDiff: {
            higherId: 'bgLightness',
            lowerId: 'textLightness',
            minDelta: 62,
            failFeedback: '纸底与墨字明度差须达 62% 以上！'
          }
        },
        samplePassValues: { bgLightness: 92, textLightness: 18, guideHue: 212 },
        sampleFailValues: { bgLightness: 84, textLightness: 48, guideHue: 218 }
      },
      hints: [
        '优雅长阅读不靠纯黑配死白，而是“暖白底 + 深炭灰字”。',
        '拉开 62% 以上明度差，眼睛读半小时也不酸胀。'
      ],
      explanation: {
        summary: '微暖浅纸底配深炭灰字，兼具高清晰度与温柔护眼体验。',
        dailyTip: '排电子文档或公众号时，正文色用 #333～#3C3840 比 #000 更柔和。',
        deepNote: '极端 100% 黑白对比在自发光屏幕上容易产生“光晕重影效应”，引发视觉疲劳；而低对比灰字又会令眼球频繁重新对焦。把纸面定在 90% 左右暖白、文字压在 18% 深炭灰最贴合生理舒适区。'
      }
    },
    {
      id: 65,
      phase: 13,
      dimension: 'expression',
      title: '竖排诗意字行距',
      bossName: '挤字压扁怪',
      bossTaunt: '文字全挤成方形肉丸，竖排有啥好看！',
      taskPrompt: '拉开竖排呼吸字距、柔化色韵并用小朱印压阵',
      knowledgeTitle: '虚拟诗笺排版师',
      badgeName: '竖行流风章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'palette_mood',
            label: '纸墨气质',
            initialOptionId: 'cyber_neon_card',
            options: [
              { id: 'cyber_neon_card', label: '荧光花哨', isBest: false, feedback: '刺眼霓虹打碎了诗笺的安静纸墨气质。' },
              { id: 'muddy_black_card', label: '闷黑发浊', isBest: false, feedback: '沉暗无光，像一块厚重的黑砖头压下来。' },
              { id: 'autumn_ochre_ink', label: '宣纸墨韵', isBest: true, feedback: '温润素纸承接淡墨远山，诗意缓缓流淌！' }
            ]
          },
          {
            id: 'vertical_rhythm',
            label: '行间呼吸',
            initialOptionId: 'squeezed_center_pile',
            options: [
              { id: 'squeezed_center_pile', label: '挤作一团', isBest: false, feedback: '行距密不透风，字与字快粘在一块了。' },
              { id: 'random_diagonal_tilt', label: '斜歪乱飘', isBest: false, feedback: '乱歪角度丢失了古书竖排的从容骨相。' },
              { id: 'airy_vertical_flow', label: '疏朗竖排', isBest: true, feedback: '字列舒展垂落，像雨丝落入宁静秋池！' }
            ]
          },
          {
            id: 'seal_focal',
            label: '印章落款',
            initialOptionId: 'giant_stamp_blob',
            options: [
              { id: 'giant_stamp_blob', label: '硕大红章', isBest: false, feedback: '章大得遮住整幅画，显得粗笨又急躁。' },
              { id: 'missing_no_stamp', label: '毫无收尾', isBest: false, feedback: '没有朱印压阵，字列结尾略显散飘。' },
              { id: 'vermilion_seal_tiny', label: '小印落款', isBest: true, feedback: '一点朱红稳稳落脚，气韵收放自如！' }
            ]
          }
        ]
      },
      hints: [
        '竖排文字忌挤忌斜，关键是顺应从上至下的阅读风度。',
        '保留宣纸浅底、松弛字距，以极小朱印轻点结尾。'
      ],
      explanation: {
        summary: '竖排自带东方书卷气，疏朗字距配小印压角立刻雅致翻倍。',
        dailyTip: '做书签、明信片或请柬时，短句竖排一侧留出另一侧画景超美。',
        deepNote: '传统中文典籍竖排阅读自右向左、自上而下，形成天然的“悬垂节奏”。现代平面设计借用竖排时，务必保持字号克制、列距宽阔，并善用标点简化与小印收束视线。'
      }
    },

    // Phase 14 (66–70): 对齐、亲密与留白网格
    {
      id: 66,
      phase: 14,
      dimension: 'expression',
      title: '亲密原则成信息',
      bossName: '迷路散字怪',
      bossTaunt: '时间放左上、地点丢右下，找着算我输！',
      taskPrompt: '把相关联的信息聚成小卡，排好清楚标题与重点',
      knowledgeTitle: '虚拟格式塔编排师',
      badgeName: '群组有序章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'title_scale',
            label: '主题领航',
            initialOptionId: 'flat_same_text',
            options: [
              { id: 'flat_same_text', label: '平铺无主', isBest: false, feedback: '标题混进正文里，第一眼抓不到活动主题。' },
              { id: 'chaotic_font_jump', label: '花字乱跳', isBest: false, feedback: '乱换花哨斜体，读起来磕磕绊绊好累。' },
              { id: 'clear_hierarchy_top', label: '主次清晰', isBest: true, feedback: '大标稳镇顶部，副标柔和承接信息！' }
            ]
          },
          {
            id: 'info_grouping',
            label: '亲密归组',
            initialOptionId: 'wall_text_all',
            options: [
              { id: 'wall_text_all', label: '糊成文字墙', isBest: false, feedback: '不相关内容粘成一坨，眼睛找不到入口。' },
              { id: 'random_scatter_mess', label: '满屏乱飘', isBest: false, feedback: '时间和地点被扯太远，脑子拼接太费力。' },
              { id: 'grouped_card_blocks', label: '卡片成组', isBest: true, feedback: '同类信息抱团留隙，逻辑一看就清！' }
            ]
          },
          {
            id: 'accent_highlight',
            label: '焦点收束',
            initialOptionId: 'all_red_panic',
            options: [
              { id: 'all_red_panic', label: '满屏皆红', isBest: false, feedback: '每句话都在尖叫，真正行动点反而埋没。' },
              { id: 'no_contrast_fade', label: '苍白无力', isBest: false, feedback: '重点太浅淡，扫一眼直接滑过去。' },
              { id: 'single_focal_cta', label: '单点聚光', isBest: true, feedback: '底部胶囊清晰收口，行动指引干净利落！' }
            ]
          }
        ]
      },
      hints: [
        '格式塔亲密原则：有关系的文字住一起，没关系的拉开距离。',
        '把时间地点归进同一小卡片，活动亮点独立成第二组。'
      ],
      explanation: {
        summary: '距离就是关系：同类信息靠紧成组，组间留空立刻变好读。',
        dailyTip: '排简历或通知时，增加“大段间距”、减小“组内行距”质感倍增。',
        deepNote: '亲密性（Proximity）是版面秩序的隐形魔法。大脑会自动将物理位置接近的元素归为一类，因此“组内紧凑、组外透气”比画满粗黑分割线更高级也更省眼。'
      }
    },
    {
      id: 67,
      phase: 14,
      dimension: 'expression',
      title: '页边距的喘息带',
      bossName: '贴边窒息怪',
      bossTaunt: '文字紧贴纸边不留一毫米，省纸冠军！',
      taskPrompt: '选出四周留足优雅页边距、版心从容不迫的封面',
      knowledgeTitle: '虚拟书装留白师',
      badgeName: '宽边雅页章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          { id: 'margin_crowded_red', visualVariant: 'rainbow_crowded_edge', title: '满边促销款', isCorrect: false, feedback: '字和图案挤到边框边缘，印刷一裁就缺角。' },
          { id: 'margin_clean_wide', visualVariant: 'clean_whitespace_page', title: '宽边留白款', isCorrect: true, feedback: '四周素边宽阔从容，精致如收藏版画册！' },
          { id: 'margin_heavy_black', visualVariant: 'gray_heavy_frame', title: '粗黑压迫款', isCorrect: false, feedback: '厚重深边把版心箍死，喘不上一点气。' },
          { id: 'margin_clash_split', visualVariant: 'clash_skew_cut', title: '斜带切边款', isCorrect: false, feedback: '斜向块面乱切边缘，阅读节奏全被打乱。' }
        ]
      },
      hints: [
        '高档画册为什么看着贵？秘密往往藏在宽阔的页边距里。',
        '找四周素净喘息、中央图形安安静静站稳的那一款。'
      ],
      explanation: {
        summary: '宽阔页边距像书页的肺，保护版心不被切边也显得从容大气。',
        dailyTip: '排 Word 汇报或做手机海报时，四周至少留出画面宽度 8%～12% 空白。',
        deepNote: '新手总担心浪费边缘空间而不断撑大内容，反而制造局促压迫感。留足安全边距既防止装订或屏幕圆角裁切，又为眼球提供了优雅的“起落缓冲区”。'
      }
    },
    {
      id: 68,
      phase: 14,
      dimension: 'expression',
      secondaryDimension: 'daily',
      title: '四边对齐像书脊',
      bossName: '歪斜乱堆怪',
      bossTaunt: '左歪一点右斜一点，随性乱丢才叫艺术！',
      taskPrompt: '藏线、竖齐书脊并收拢托盘，打造整齐对齐角',
      knowledgeTitle: '虚拟对齐强迫师',
      badgeName: '准绳齐整章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'cable_line',
            label: '线缆秩序',
            initialOptionId: 'tangle_mess_cord',
            options: [
              { id: 'tangle_mess_cord', label: '乱线飞窜', isBest: false, feedback: '曲线横穿破坏了桌面的横平竖直参考线。' },
              { id: 'half_clip_cord', label: '半露折线', isBest: false, feedback: '虽然好些，仍有拐角干扰视线流畅度。' },
              { id: 'hide_neat_tray', label: '隐入线槽', isBest: true, feedback: '线条归隐直线槽内，整洁度飙升满格！' }
            ]
          },
          {
            id: 'book_align',
            label: '书脊对齐',
            initialOptionId: 'pile_mess_stack',
            options: [
              { id: 'pile_mess_stack', label: '斜歪乱倒', isBest: false, feedback: '每本书各自倾斜，看得人强迫症都要犯了。' },
              { id: 'flat_stack_layer', label: '横叠平放', isBest: false, feedback: '虽有对齐，但压低层次略显沉闷难抽取。' },
              { id: 'stand_row_align', label: '竖排齐底', isBest: true, feedback: '竖直书脊沿着同一基线排列，赏心悦目！' }
            ]
          },
          {
            id: 'clutter_tray',
            label: '边缘收口',
            initialOptionId: 'full_mess_desk',
            options: [
              { id: 'full_mess_desk', label: '散落失控', isBest: false, feedback: '零散物件没有统一边线，视觉噪音极大。' },
              { id: 'move_half_away', label: '随手挪开', isBest: false, feedback: '少了托盘框定边缘，仍显松散随意。' },
              { id: 'tray_minimal_neat', label: '盘框收边', isBest: true, feedback: '托盘给出清晰几何边线，小物秒变陈列！' }
            ]
          }
        ]
      },
      hints: [
        '对齐的本质是：让每个元素都和别人共享一条隐形直线。',
        '藏起乱线、立齐书脊、用托盘收住散落小物边界。'
      ],
      explanation: {
        summary: '哪怕元素再多，只要沿着隐形直线对齐，画面瞬间变得高级。',
        dailyTip: '排PPT或手机相册时，统一左对齐比“一会儿居中一会儿右”稳十倍。',
        deepNote: '罗宾·威廉姆斯排版四原则之“对齐（Alignment）”指出：页面上没有任何东西可以随意摆放。建立清晰可见的左对齐或基线秩序，能以零成本创造专业、克制与可信感。'
      }
    },
    {
      id: 69,
      phase: 14,
      dimension: 'expression',
      title: '网格锁住幻灯片',
      bossName: '漂移错位怪',
      bossTaunt: '标题歪左上图表滑右下，自由奔放嘛！',
      taskPrompt: '用两栏网格锁住精简文字、聚焦柱图与暖白底',
      knowledgeTitle: '虚拟网格架构师',
      badgeName: '瑞士栅格章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'text_grid',
            label: '左栏文案',
            initialOptionId: 'wall_full_text',
            options: [
              { id: 'wall_full_text', label: '密排长段', isBest: false, feedback: '大块长文撑爆左栏，右栏图表完全失衡。' },
              { id: 'half_some_text', label: '参差半段', isBest: false, feedback: '行数还是略多，和图表顶底没对齐节奏。' },
              { id: 'short_key_bullets', label: '三点齐整', isBest: true, feedback: '短句左齐高度刚好，和右侧图表默契呼应！' }
            ]
          },
          {
            id: 'chart_grid',
            label: '右栏数据',
            initialOptionId: 'mess_rainbow_bars',
            options: [
              { id: 'mess_rainbow_bars', label: '杂色乱柱', isBest: false, feedback: '花花绿绿像儿童积木，严肃汇报瞬间翻车。' },
              { id: 'plain_raw_bars', label: '平淡灰柱', isBest: false, feedback: '排列虽稳，却少了最关键的一眼结论。' },
              { id: 'focus_clean_bar', label: '重点高亮', isBest: true, feedback: '统一灰柱中亮起核心增长，网格秩序满分！' }
            ]
          },
          {
            id: 'bg_grid',
            label: '画布秩序',
            initialOptionId: 'busy_loud_neon',
            options: [
              { id: 'busy_loud_neon', label: '荧光花底', isBest: false, feedback: '炫光三角圈干扰严重，隐形网格全失效。' },
              { id: 'plain_cold_bg', label: '冷硬灰幕', isBest: false, feedback: '显得略冷清，不如温润米白亲和舒展。' },
              { id: 'clean_grid_white', label: '洁净暖白', isBest: true, feedback: '干净留白衬托隐形两栏，瑞士风稳稳拿捏！' }
            ]
          }
        ]
      },
      hints: [
        '瑞士现代排版秘诀：看不见的网格线，托起所有文字与图表。',
        '左栏精简三要点、右栏干净高亮柱图，中间留出宽呼吸槽。'
      ],
      explanation: {
        summary: '隐形网格让图文左右对齐、呼吸均匀，越翻页越觉专业舒服。',
        dailyTip: '做多页 PPT 时复用同一套两栏或三栏母版，效率翻倍质感满分。',
        deepNote: '二战后兴起的瑞士国际主义平面设计（Swiss Style）以严谨的模块网格闻名。网格绝非束缚创意，而是提供稳定的骨架，让读者翻阅十页仍保持顺畅一致的视觉预期。'
      }
    },
    {
      id: 70,
      phase: 14,
      dimension: 'expression',
      secondaryDimension: 'composition',
      title: '版面焦点三角阵',
      bossName: '扁平排队怪',
      bossTaunt: '三张图排成一根扁担，死板到底才服气！',
      taskPrompt: '选定第三个锚点坐标，让版面视觉动线成三角',
      knowledgeTitle: '虚拟动线编排师',
      badgeName: '三锚导视章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          { id: 'anchor_line_flat', label: '拉成扁线', xPercent: 50, yPercent: 72, isCorrect: false, feedback: '三个元素挤在下部成横线，上半幅太空荡。' },
          { id: 'anchor_edge_out', label: '溢出页边', xPercent: 86, yPercent: 22, isCorrect: false, feedback: '贴出安全版心，视觉动线一下滑出纸外。' },
          { id: 'anchor_top_tri', label: '上方三角', xPercent: 52, yPercent: 34, isCorrect: true, feedback: '三锚点聚成循环动线，整版饱满又舒展！' },
          { id: 'anchor_left_blob', label: '叠在左上', xPercent: 24, yPercent: 66, isCorrect: false, feedback: '全挤左边压沉了半边版面，右半边空空。' }
        ]
      },
      hints: [
        '排版不止靠方框，还可以让主标、插图、标签构成三角引导。',
        '把第三锚点放到盘心偏上位置，让目光在三点间愉快流转。'
      ],
      explanation: {
        summary: '版面放三个视觉锚点并围成三角形，读者目光会自动逛完一圈。',
        dailyTip: '排小红书封面或手账拼贴时，用标题+贴纸+主图摆成三角超吸睛。',
        deepNote: '优秀的视觉动线追求“闭合循环”，而非让目光从左上直跌右下离开页面。三角形三锚点布局利用天然稳定性，在保持透气边距的同时高效锁住观众注意力。'
      }
    },

    // Phase 15 (71–75): 图表叙事与信息降噪
    {
      id: 71,
      phase: 15,
      dimension: 'expression',
      title: '柱状图只亮冠军',
      bossName: '五彩柱子怪',
      bossTaunt: '十根柱子涂十种彩虹色，亮瞎老板！',
      taskPrompt: '退暗配角柱、高亮唯一关键结论并清净底版',
      knowledgeTitle: '虚拟数据叙事师',
      badgeName: '一柱擎天章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'text_summary',
            label: '结论文案',
            initialOptionId: 'wall_long_stats',
            options: [
              { id: 'wall_long_stats', label: '复制长表', isBest: false, feedback: '堆满数字长句，观众读完早就忘掉核心了。' },
              { id: 'half_mid_notes', label: '半段说明', isBest: false, feedback: '仍显得拖沓，没把核心亮点直接端上来。' },
              { id: 'short_key_insight', label: '短词点题', isBest: true, feedback: '三行短句直击增长原因，干脆又利落！' }
            ]
          },
          {
            id: 'chart_color',
            label: '柱图配色',
            initialOptionId: 'mess_rainbow_all',
            options: [
              { id: 'mess_rainbow_all', label: '彩虹全亮', isBest: false, feedback: '五根柱子全抢戏，根本不知道你要夸谁。' },
              { id: 'plain_all_gray', label: '一片全灰', isBest: false, feedback: '过于平淡没指引，观众还要自己找最高柱。' },
              { id: 'focus_bar_hero', label: '单柱亮冠', isBest: true, feedback: '配角退成浅灰，核心柱稳稳跳出画面！' }
            ]
          },
          {
            id: 'bg_clean',
            label: '底图降噪',
            initialOptionId: 'busy_loud_dark',
            options: [
              { id: 'busy_loud_dark', label: '花哨暗底', isBest: false, feedback: '彩圈背景吞掉坐标轴，读数吃力又吵闹。' },
              { id: 'plain_cold_tint', label: '灰青冷底', isBest: false, feedback: '稍微稳住些，但不及米白底通透清晰。' },
              { id: 'clean_warm_bg', label: '洁净白底', isBest: true, feedback: '零干扰底纸让数据故事清晰如水晶！' }
            ]
          }
        ]
      },
      hints: [
        '做图表不是为了把数据倒出来，而是为了讲清“一个发现”。',
        '把无关柱子涂成浅灰，只给你要强调的那一根涂主题色。'
      ],
      explanation: {
        summary: '图表高级感的秘密：90% 浅灰退让，只让 1 个结论柱跳色。',
        dailyTip: 'Excel 或 Keynote 做汇报图时，删掉网格粗线并只亮最高数据。',
        deepNote: '信息可视化大师爱德华·塔夫特倡导“最大化数据墨水比”：去掉装饰性彩虹色与无意义边框，利用灰阶压制背景数据，使最重要的趋势在 0.5 秒内被前注意视觉自动捕获。'
      }
    },
    {
      id: 72,
      phase: 15,
      dimension: 'color',
      secondaryDimension: 'expression',
      title: '版面底色六三一',
      bossName: '满版浓色怪',
      bossTaunt: '整张海报全涂成重色块，才显得有分量！',
      taskPrompt: '按 60-30-10 分配素底、辅区与鲜亮按钮比例',
      knowledgeTitle: '虚拟版色配比师',
      badgeName: '版面六三章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '素净底版', min: 25, max: 80, step: 1, initial: 30, unit: '%' },
          { id: 'subShare', label: '模块辅色', min: 10, max: 55, step: 1, initial: 46, unit: '%' },
          { id: 'accentVivid', label: '按钮鲜度', min: 15, max: 95, step: 1, initial: 20, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'mainShare', min: 55, max: 67, lowFeedback: '素底太小啦，整页信息挤成厚块', highFeedback: '底色过空，内容模块撑不住骨架' },
            { controlId: 'subShare', min: 25, max: 35, lowFeedback: '次级模块太弱，层级过渡断开', highFeedback: '辅色面积太大，抢走主体呼吸' },
            { controlId: 'accentVivid', min: 65, max: 88, lowFeedback: '强调色按钮发灰，点击欲不够', highFeedback: '艳到发光发刺，略微收柔和一档' }
          ]
        },
        samplePassValues: { mainShare: 61, subShare: 30, accentVivid: 75 },
        sampleFailValues: { mainShare: 36, subShare: 48, accentVivid: 92 }
      },
      hints: [
        '60-30-10 不只在客厅管用，做网页和海报同样是铁律。',
        '大块素底托住正文，中块辅色分区，小面积鲜色只给按钮。'
      ],
      explanation: {
        summary: '60% 素底呼吸、30% 辅色区块、10% 鲜亮按钮，信息一目了然。',
        dailyTip: '做简历封面或小红书图时，大块用白米灰，只让标题标签跳色。',
        deepNote: '平面与 UI 界面同样遵循面积配比纪律。把鲜艳色严格限制在仅占 10% 的行动号召（CTA）或关键标签上，不仅视觉优雅不刺眼，更能显著提升关键信息的点击与记忆效率。'
      }
    },
    {
      id: 73,
      phase: 15,
      dimension: 'expression',
      title: '图标减到一眼懂',
      bossName: '繁琐细毛怪',
      bossTaunt: '小图标也要画一百根细线才叫工匠精神！',
      taskPrompt: '选出缩到拇指大依然利落好认的极简图形符号',
      knowledgeTitle: '虚拟图标提纯师',
      badgeName: '方寸符号章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          { id: 'ico_feather_mess', visualVariant: 'feather_over_detailed', title: '密线繁复标', isCorrect: false, feedback: '线条太密，缩成小图标立刻糊成黑疙瘩。' },
          { id: 'ico_essence_crisp', visualVariant: 'essence_clean_icon', title: '极简剪影标', isCorrect: true, feedback: '大形利落留白通透，缩到 16px 也一眼懂！' },
          { id: 'ico_dot_abstract', visualVariant: 'dot_vague_blob', title: '无特征小点', isCorrect: false, feedback: '过度抽象，观众根本猜不出它代表什么。' },
          { id: 'ico_broken_chaos', visualVariant: 'broken_mess_scribble', title: '碎线断口标', isCorrect: false, feedback: '断碎线条没有凝聚感，识别速度慢半拍。' }
        ]
      },
      hints: [
        '检验图标的终极考题：把它缩到米粒大小，还能认出来吗？',
        '保留清晰外轮廓和大块负空间，果断删掉多余琐碎线条。'
      ],
      explanation: {
        summary: '图标越大越容易画，缩到指甲盖仍清楚认出才叫真本事。',
        dailyTip: '画手绘笔记小图标时，试着用 3 笔以内的粗轮廓概括物件特征。',
        deepNote: '现代界面图标与交通符号均遵循“远视可辨、微缩不糊”原则。剥离写实纹理、统一线宽与转角半径，并仅保留核心辨识轮廓，才能在零点几秒内跨越文字障碍完成提示。'
      }
    },
    {
      id: 74,
      phase: 15,
      dimension: 'color',
      secondaryDimension: 'expression',
      title: '柔和底色衬深墨',
      bossName: '刺眼荧光牌',
      bossTaunt: '卡片底色涂成纯青绿才显科技感呀！',
      taskPrompt: '降低纯度抬高明度，调出耐看的青雾信息卡底色',
      knowledgeTitle: '虚拟卡片调色官',
      badgeName: '青雾素卡章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '卡片色相', min: 80, max: 260, step: 1, initial: 244, unit: '°' },
          { id: 'saturation', label: '底色纯度', min: 6, max: 88, step: 1, initial: 80, unit: '%' },
          { id: 'lightness', label: '底色明度', min: 32, max: 90, step: 1, initial: 42, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 148, max: 186, lowFeedback: '偏黄绿发闷，往清雅鼠尾草青挪一点', highFeedback: '偏冷海蓝，左收回温柔松青雾' },
            { controlId: 'saturation', min: 10, max: 26, lowFeedback: '太接近纯灰失去氛围，添点清茶青', highFeedback: '底色太鲜会抢文字风头，再淡一档' },
            { controlId: 'lightness', min: 68, max: 84, lowFeedback: '卡片发暗压住文字，提亮加点空气', highFeedback: '快成白纸看不出卡片边界了，微压' }
          ]
        },
        samplePassValues: { hue: 166, saturation: 18, lightness: 76 },
        sampleFailValues: { hue: 170, saturation: 82, lightness: 46 }
      },
      hints: [
        '文字底卡要学会“低调退后”，绝不能和上面文字抢风头。',
        '低纯度（10%～26%）+ 高明度（68%～84%）是最舒心的卡片底。'
      ],
      explanation: {
        summary: '文字卡片底色越克制清透，上面的文字就越清晰有呼吸。',
        dailyTip: '做表格或思维导图填充色时，把默认鲜色改用“最浅那一档灰调”。',
        deepNote: '信息卡片的作用是轻柔分组而非自我炫耀。高明度低纯度的“微染中性底色”（Tinted Neutral）既与大白底形成微妙区隔，又保证深墨文字拥有充沛阅读对比度。'
      }
    },
    {
      id: 75,
      phase: 15,
      dimension: 'expression',
      title: '强调色克制单点',
      bossName: '全红警报怪',
      bossTaunt: '怕大家不看重点？那就全都涂成大红！',
      taskPrompt: '退掉满屏大红，排好阶梯字号并只留一处提亮',
      knowledgeTitle: '虚拟降噪指挥家',
      badgeName: '一灯引路章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'title_scale',
            label: '标题层级',
            initialOptionId: 'flat_same_all',
            options: [
              { id: 'flat_same_all', label: '通篇齐小', isBest: false, feedback: '全篇一样大，看不出先读标题还是正文。' },
              { id: 'chaotic_font_all', label: '歪斜花字', isBest: false, feedback: '装饰太多干扰了快速提取关键信息。' },
              { id: 'clear_hierarchy_ok', label: '清晰倍比', isBest: true, feedback: '大标题沉稳领航，副标轻柔跟进！' }
            ]
          },
          {
            id: 'info_grouping',
            label: '版块分区',
            initialOptionId: 'wall_text_dense',
            options: [
              { id: 'wall_text_dense', label: '文字密墙', isBest: false, feedback: '大坨文字不喘气，看着就想直接划走。' },
              { id: 'random_scatter_bad', label: '四处飘散', isBest: false, feedback: '缺乏对齐边线，读起来像在玩找茬。' },
              { id: 'grouped_card_ok', label: '卡片分区', isBest: true, feedback: '两条柔卡整齐分块，效率一下拉高！' }
            ]
          },
          {
            id: 'accent_focus',
            label: '高亮克制',
            initialOptionId: 'all_red_scream',
            options: [
              { id: 'all_red_scream', label: '全部标红', isBest: false, feedback: '满版警报红疲劳刺眼，反而谁也不突出。' },
              { id: 'no_contrast_pale', label: '处处浅灰', isBest: false, feedback: '毫无强调锚点，路过根本没注意到活动。' },
              { id: 'single_focal_pill', label: '单点亮标', isBest: true, feedback: '一盏柔暖聚光只照关键按钮，绝了！' }
            ]
          }
        ]
      },
      hints: [
        '记住这句设计名言：“如果所有东西都是重点，那就没有重点。”',
        '保留深炭主文字，只把最关键的日期或按钮轻轻点亮。'
      ],
      explanation: {
        summary: '敢于让 90% 的文字安静下来，剩下 10% 的高亮才真正有力。',
        dailyTip: '荧光笔做读书笔记时，每页最多只划 1～2 句真正金句。',
        deepNote: '强调效果本质上是“差异比例”。当整版 100% 标红加粗时，强调对比归零，反而产生情绪焦躁；唯有在素雅克制的主体基调上单点施力，视线才会像磁铁般被精确吸附。'
      }
    },

    // Phase 16 (76–80): 标志系统与整合编排
    {
      id: 76,
      phase: 16,
      dimension: 'expression',
      title: '徽标几何性格学',
      bossName: '性格错乱怪',
      bossTaunt: '给温柔烘焙坊配一把带刺闪电标！',
      taskPrompt: '选出轮廓厚重稳固、最显严谨可靠秩序感的徽标',
      knowledgeTitle: '虚拟品牌架构师',
      badgeName: '方正基石章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          { id: 'brand_sharp_zap', visualVariant: 'sharp_spike_alert', title: '尖锐锯齿标', isCorrect: false, feedback: '锋利攻击性太强，缺乏长期信赖的安全感。' },
          { id: 'brand_square_solid', visualVariant: 'square_block_stable', title: '规整稳方标', isCorrect: true, feedback: '嵌套方正厚重稳当，一眼传递专业与可靠！' },
          { id: 'brand_round_bub', visualVariant: 'round_soft_play', title: '软萌双圆标', isCorrect: false, feedback: '非常温柔亲切，更适合绘本馆或亲子品牌。' },
          { id: 'brand_tri_rush', visualVariant: 'triangle_arrow_fast', title: '疾升三角标', isCorrect: false, feedback: '充满冲刺感，更契合运动或科技加速主题。' }
        ]
      },
      hints: [
        '这一关反过来考“稳重可靠”：想象建筑事务所和博物馆。',
        '四平八稳、边界严密嵌套的方形徽标最具信任与秩序感。'
      ],
      explanation: {
        summary: '没有“最好”的图形，只有“最合身份”的几何性格。',
        dailyTip: '逛街留意银行、书店、甜品店的 Logo，看它们是不是都在用方圆说话。',
        deepNote: '成熟的品牌识别系统（VI）会把图形性格与核心价值深度绑定：方形传递稳健、公正与结构感；圆形表达友好、共鸣与治愈；三角形则暗示突破、方向与锐度。'
      }
    },
    {
      id: 77,
      phase: 16,
      dimension: 'expression',
      title: '极简符号耐缩放',
      bossName: '毛边糊糊怪',
      bossTaunt: '放手机图标里糊成一团也没关系啦！',
      taskPrompt: '挑出经得起 16px 极小缩放、仍能识别的飞燕标',
      knowledgeTitle: '虚拟符号精炼师',
      badgeName: '灵羽徽记章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          { id: 'scale_feather_blob', visualVariant: 'feather_busy_noise', title: '繁纹细毛标', isCorrect: false, feedback: '缩小后细线全粘成黑斑，彻底失去识别度。' },
          { id: 'scale_dot_cube', visualVariant: 'dot_plain_square', title: '秃头小方标', isCorrect: false, feedback: '简到没特征，放在应用桌面谁也记不住。' },
          { id: 'scale_broken_wire', visualVariant: 'broken_scribble_net', title: '杂线缠绕标', isCorrect: false, feedback: '细碎交错在低分辨率屏幕上直接糊成锯齿。' },
          { id: 'scale_essence_mark', visualVariant: 'essence_scalable_bird', title: '剪影飞燕标', isCorrect: true, feedback: '轮廓干脆留白清爽，大旗小徽章一样惊艳！' }
        ]
      },
      hints: [
        '一枚好标志要同时扛住：印在大楼外墙 & 缩在名片角落。',
        '选轮廓果断、没有细碎毛刺、剪影一眼可辨的飞燕符号。'
      ],
      explanation: {
        summary: '好标志敢做减法：去繁纹、留大形，放大缩小数百倍依然清晰。',
        dailyTip: '设计班级或社团徽章时，把草图眯眼看或退后三步检验辨识度。',
        deepNote: '专业标志设计流程必经“极小尺寸压测（Scalability Test）”：剔除小于整体宽度 3% 的微碎笔画，保持正负空间呼吸均衡，确保它从 favicon 到户外灯箱都锋利优雅。'
      }
    },
    {
      id: 78,
      phase: 16,
      dimension: 'expression',
      secondaryDimension: 'color',
      title: '公共导视排版尺',
      bossName: '迷途糊牌怪',
      bossTaunt: '出口箭头和底色一个亮度，慢慢找吧！',
      taskPrompt: '调出深底亮字高对比，配合清晰色相引导线',
      knowledgeTitle: '虚拟导视规划师',
      badgeName: '明途引标章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '牌面底明', min: 8, max: 82, step: 1, initial: 48, unit: '%' },
          { id: 'textLightness', label: '箭头字明', min: 18, max: 98, step: 1, initial: 58, unit: '%' },
          { id: 'guideHue', label: '线色识别', min: 0, max: 360, step: 1, initial: 28, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 10, max: 24, lowFeedback: '底面过于死黑，留出一点温雅深底色', highFeedback: '底面偏浅，白色出口字拉不开清晰度' },
            { controlId: 'textLightness', min: 86, max: 98, lowFeedback: '字与箭头不够亮，远距离识别吃力', highFeedback: '前景明度已达极亮' }
          ],
          minDiff: {
            higherId: 'textLightness',
            lowerId: 'bgLightness',
            minDelta: 62,
            failFeedback: '公共导视明度差至少拉开 62% 才过关！'
          }
        },
        samplePassValues: { bgLightness: 16, textLightness: 94, guideHue: 164 },
        sampleFailValues: { bgLightness: 44, textLightness: 76, guideHue: 28 }
      },
      hints: [
        '优秀的公共导视是“文字+箭头+明度反差+色带”四剑合璧。',
        '先把底压深至 24% 以下、字推亮至 86% 以上，远看一秒识途。'
      ],
      explanation: {
        summary: '导视排版第一美德是体贴：30 米外一眼看懂往哪走。',
        dailyTip: '帮家里做收纳箱标签或活动路牌时，简短粗字配高对比底最实用。',
        deepNote: '环境图形设计（EGD）将平面排版带入三维公共空间。面对赶路行人、弱光与人群遮挡，必须严格执行高明度对比与简洁箭头符号系统，让信息秩序成为城市最安静的守护者。'
      }
    },
    {
      id: 79,
      phase: 16,
      dimension: 'expression',
      secondaryDimension: 'daily',
      title: '门店招牌排版法',
      bossName: '拼贴杂市怪',
      bossTaunt: '三家店名凑一块大吼，谁嗓门大听谁！',
      taskPrompt: '统一雅致店招排版、暖米立面与门口木椅绿意',
      knowledgeTitle: '虚拟街铺排版师',
      badgeName: '雅铺清招章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'sign_board',
            label: '招牌排版',
            initialOptionId: 'chaos_loud_banners',
            options: [
              { id: 'chaos_loud_banners', label: '杂色拼凑', isBest: false, feedback: '红黄蓝三块互抢，字挤满框一点不耐看。' },
              { id: 'plain_small_slab', label: '局促小牌', isBest: false, feedback: '虽收敛了噪声，但比例弱气缺乏门头精神。' },
              { id: 'unify_clean_typo', label: '留白雅招', isBest: true, feedback: '深底浅字居中留白，老远就觉精致体面！' }
            ]
          },
          {
            id: 'wall_facade',
            label: '立面衬底',
            initialOptionId: 'dirty_gray_old',
            options: [
              { id: 'dirty_gray_old', label: '陈旧灰墙', isBest: false, feedback: '墙面发灰发脏，把招牌的高级感拖了后腿。' },
              { id: 'bright_white_harsh', label: '过白刺眼', isBest: false, feedback: '白光反射太生硬，缺了社区小店的亲和力。' },
              { id: 'warm_cream_brick', label: '暖米衬墙', isBest: true, feedback: '米杏墙面柔和托起深色招牌，和谐舒心！' }
            ]
          },
          {
            id: 'green_entry',
            label: '入口留白',
            initialOptionId: 'none_mess_entry',
            options: [
              { id: 'none_mess_entry', label: '堆物堵门', isBest: false, feedback: '纸箱铁桶挡着入口，路人下意识想绕走。' },
              { id: 'pot_single_tiny', label: '单薄小盆', isBest: false, feedback: '有一点绿意，但不足以撑起温润欢迎感。' },
              { id: 'bench_lush_welcome', label: '绿植长椅', isBest: true, feedback: '清风绿植配长椅，街角小店有了书卷气！' }
            ]
          }
        ]
      },
      hints: [
        '招牌不是越大越满越吸客，敢留白的门头反而最显档次。',
        '深色克制招牌配暖米立面与整洁绿植，自然把客人请进来。'
      ],
      explanation: {
        summary: '敢留白、字清晰、材质温润的门店招牌，才是街角长红秘诀。',
        dailyTip: '开小摊或做活动展位时，把横幅精简到 4 个字留足边距更高级。',
        deepNote: '好的街头排版懂得尊重公共视觉环境。当周围店铺都在比拼高饱和底色与巨大字号时，一块克制比例、四周留白、材质温润的深色招牌反而会因“视觉降噪”脱颖而出。'
      }
    },
    {
      id: 80,
      phase: 16,
      dimension: 'expression',
      secondaryDimension: 'daily',
      title: '信息秩序双年卷',
      bossName: '乱码排版魔王',
      bossTaunt: '字墙红墙歪框全上阵，看谁理得清秩序！',
      taskPrompt: '融通字体层级、留白网格与光影，完成第四章大展',
      knowledgeTitle: '虚拟秩序总编排',
      badgeName: '网格秩序冠章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'space_grid',
            label: '展板网格',
            initialOptionId: 'crowd_skew_chaos',
            options: [
              { id: 'crowd_skew_chaos', label: '歪斜堆叠', isBest: false, feedback: '展板东倒西歪挤一起，信息阅读完全瘫痪。' },
              { id: 'tight_flat_dense', label: '紧排太密', isBest: false, feedback: '板块之间缺少透气缝，读两块就眼花。' },
              { id: 'museum_even_grid', label: '网格齐展', isBest: true, feedback: '等距对齐视平线，整面展墙井然如典籍！' }
            ]
          },
          {
            id: 'light_focus',
            label: '导览聚光',
            initialOptionId: 'harsh_dark_dim',
            options: [
              { id: 'harsh_dark_dim', label: '昏暗难读', isBest: false, feedback: '文字展板看不清楚，白费了精巧的排版。' },
              { id: 'half_plain_even', label: '无序散光', isBest: false, feedback: '整墙泛白缺少层次，重点展板没跳出来。' },
              { id: 'spot_focus_warm', label: '重点暖射', isBest: true, feedback: '光池精准落在主展板上，导览体验丝滑！' }
            ]
          },
          {
            id: 'wall_theme',
            label: '信息底调',
            initialOptionId: 'loud_chaos_wall',
            options: [
              { id: 'loud_chaos_wall', label: '喧嚣花墙', isBest: false, feedback: '花哨底墙猛烈抢戏，文字层级彻底失灵。' },
              { id: 'cold_raw_slate', label: '生冷灰墙', isBest: false, feedback: '略显工业冷峻，削弱了人文展览亲和度。' },
              { id: 'morandi_calm_paper', label: '素雅纸墙', isBest: true, feedback: '温润素墙托起全部秩序，第四章完美通关！' }
            ]
          }
        ]
      },
      hints: [
        '平面排版走到最高处，就是让人“忘记规则、只觉顺畅”。',
        '网格对齐 + 重点暖射 + 素雅纸墙，为信息秩序画下优雅句号。'
      ],
      explanation: {
        summary: '层层有阶、对齐成网、降噪留白，信息秩序让美更易被懂。',
        dailyTip: '无论是PPT、手册还是家里墙面，先想“秩序”，再谈“装饰”。',
        deepNote: '恭喜通关第四章「平面排版与信息秩序」！从字号倍比、亲密归组、瑞士网格、数据单柱高亮到公共导视与双年展板，秩序的终极使命从来不是死板，而是用温柔清晰的方式把意义交给他人。'
      }
    }
  ];

  ArtQuestRPG.registerLevels(LEVELS_21_80);
})(typeof globalThis !== 'undefined' ? globalThis : window);

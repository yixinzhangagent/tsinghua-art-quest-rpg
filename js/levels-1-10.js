(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG;
  if (!ArtQuestRPG || typeof ArtQuestRPG.registerLevels !== 'function') {
    throw new Error('levels-1-10.js 需在 core-contract.js 之后加载');
  }

  const LEVELS_1_10 = [
    {
      id: 1,
      phase: 1,
      dimension: 'color',
      title: '破冰唤醒热茶亭',
      bossName: '冰蓝冷颤怪',
      bossTaunt: '冻住茶亭！看谁敢进门暖手！',
      taskPrompt: '拖动两条滑块：调出暖琥珀色，并收柔和不刺眼',
      knowledgeTitle: '虚拟色彩破冰手',
      badgeName: '暖茶破冰双滴章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '冷暖色温', min: 15, max: 220, step: 1, initial: 205, unit: '°' },
          { id: 'saturation', label: '柔和雅度', min: 15, max: 95, step: 1, initial: 88, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 16,
              max: 52,
              lowFeedback: '偏红过燥，往右轻移到暖琥珀',
              highFeedback: '还是太冷啦，往左拉回暖橙区'
            },
            {
              controlId: 'saturation',
              min: 42,
              max: 76,
              lowFeedback: '太灰像凉白开，再加一点暖意',
              highFeedback: '太艳辣眼睛，往左收柔和一些'
            }
          ]
        },
        quickPresets: [
          { label: '冰封蓝', values: { hue: 205, saturation: 88 } },
          { label: '辣眼橘', values: { hue: 26, saturation: 94 } }
        ],
        samplePassValues: { hue: 30, saturation: 60 },
        sampleFailValues: { hue: 205, saturation: 88 }
      },
      hints: [
        '先向左拖「冷暖色温」，让蓝色冰凌变成暖橙琥珀。',
        '再把「柔和雅度」拉回中间，避开刺眼高饱和。'
      ],
      explanation: {
        summary: '色相决定冷暖情绪，适中饱和度才暖得舒服耐看。',
        dailyTip: '茶馆灯光和暖冬海报，常用低饱和琥珀色营造安心感。',
        deepNote:
          '色轮上蓝青区（约180°～220°）联结寒冷与理性；橙黄区（约20°～50°）唤起篝火与热茶记忆。但高饱和橙色长时间注视易产生视觉疲劳，把饱和度收在42%～76%之间，才能兼顾亲和力与高级质感。'
      }
    },
    {
      id: 2,
      phase: 1,
      dimension: 'composition',
      title: '别把主角塞进死角',
      bossName: '死角挤挤怪',
      bossTaunt: '哼，把朋友挤到边角才够怪！',
      taskPrompt: '点选取景框圆点，把朋友移到黄金交点',
      knowledgeTitle: '虚拟三分取景手',
      badgeName: '九宫黄金交点章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          {
            id: 'corner_cramped',
            label: '左下死角',
            xPercent: 14,
            yPercent: 80,
            isCorrect: false,
            feedback: '挤在角落太压抑，朋友快掉出画面啦。'
          },
          {
            id: 'dead_center_low',
            label: '正中贴底',
            xPercent: 50,
            yPercent: 78,
            isCorrect: false,
            feedback: '头顶空荡脚贴边，风景被截得很呆板。'
          },
          {
            id: 'thirds_right_eye',
            label: '右上交点',
            xPercent: 66,
            yPercent: 34,
            isCorrect: true,
            feedback: '稳落黄金交点，人物舒展又能看见远景！'
          },
          {
            id: 'edge_cut_off',
            label: '右侧贴边',
            xPercent: 90,
            yPercent: 44,
            isCorrect: false,
            feedback: '贴边太紧没留呼吸空间，视线被切掉了。'
          }
        ]
      },
      hints: [
        '打开脑海里的九宫格，找竖线与横线交叉的四个点。',
        '人物偏右上方交点时，左侧远山也能自然入画呼吸。'
      ],
      explanation: {
        summary: '把主角放在三分线交点上，画面瞬间自然又透气。',
        dailyTip: '手机拍照打开网格线，把朋友眼睛对齐右上或左上交点。',
        deepNote:
          '三分法（九宫格构图）源自黄金分割的简化应用。将主体从正中或边缘移至约1/3与2/3交汇处，能打破绝对对称的刻板感，同时为主体朝向与背景景观预留充足的视觉流动空间。'
      }
    },
    {
      id: 3,
      phase: 1,
      dimension: 'expression',
      title: '一眼看懂的重点',
      bossName: '字海复读怪',
      bossTaunt: '全都一样大！谁也别想先看清！',
      taskPrompt: '点选三组方案，给混乱海报排出主次秩序',
      knowledgeTitle: '虚拟视觉聚光师',
      badgeName: '主次阶梯聚光章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'title_scale',
            label: '标题大小',
            initialOptionId: 'flat_same',
            options: [
              {
                id: 'flat_same',
                label: '一般大小',
                isBest: false,
                feedback: '全一样大，眼睛不知道该先看哪行。'
              },
              {
                id: 'clear_hierarchy',
                label: '主次阶梯',
                isBest: true,
                feedback: '大标题抓眼球，副标正文顺着往下读！'
              },
              {
                id: 'chaotic_fonts',
                label: '花哨混排',
                isBest: false,
                feedback: '字形跳来跳去，反而让人读得累。'
              }
            ]
          },
          {
            id: 'info_grouping',
            label: '信息排布',
            initialOptionId: 'wall_of_text',
            options: [
              {
                id: 'wall_of_text',
                label: '密密铺满',
                isBest: false,
                feedback: '文字糊成一堵墙，路人一眼就划走。'
              },
              {
                id: 'grouped_cards',
                label: '分组留隙',
                isBest: true,
                feedback: '时间地点归成小卡，扫一眼全记牢！'
              },
              {
                id: 'random_scatter',
                label: '满屏乱飘',
                isBest: false,
                feedback: '四处散落没有对齐，找信息像寻宝。'
              }
            ]
          },
          {
            id: 'accent_highlight',
            label: '重点高亮',
            initialOptionId: 'all_red',
            options: [
              {
                id: 'all_red',
                label: '全部标红',
                isBest: false,
                feedback: '处处都是重点，就等于没有重点。'
              },
              {
                id: 'single_focal_tag',
                label: '单点提亮',
                isBest: true,
                feedback: '只亮出关键日期标签，一眼锁住核心！'
              },
              {
                id: 'no_contrast',
                label: '一片浅灰',
                isBest: false,
                feedback: '对比太弱，远看就像一张白纸。'
              }
            ]
          }
        ]
      },
      hints: [
        '好海报像导游，按“先大后小、先近后远”领着视线走。',
        '把零散文字分组成块，再只给最关键的词留一盏聚光灯。'
      ],
      explanation: {
        summary: '大小层级、信息分组和单点高亮，让重点3秒入眼。',
        dailyTip: '写活动通知或笔记时，标题加倍放大，时间地点单独成块。',
        deepNote:
          '视觉层级依赖字号、粗细、间距与色彩对比共同建立。遵循格式塔邻近性原则，将相关内容成组并留白分隔，同时严格克制强调色数量，才能有效降低阅读认知负荷，避免“全员抢戏”。'
      }
    },
    {
      id: 4,
      phase: 1,
      dimension: 'daily',
      title: '穿搭不过三色',
      bossName: '五彩乱搭怪',
      bossTaunt: '红橙黄绿全穿上！热闹才算潮！',
      taskPrompt: '选出一套色系克制、清爽耐看的日常穿搭',
      knowledgeTitle: '虚拟清爽衣橱官',
      badgeName: '三色织物叠层章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          {
            id: 'card_rainbow_five',
            visualVariant: 'rainbow_five',
            title: '五彩混搭',
            isCorrect: false,
            feedback: '颜色太多打成一团，看不出气质重点。'
          },
          {
            id: 'card_balanced_three',
            visualVariant: 'balanced_three',
            title: '三色呼应',
            isCorrect: true,
            feedback: '米白雾蓝配陶土点缀，清爽又有层次！'
          },
          {
            id: 'card_clashing_neon',
            visualVariant: 'clashing_neon',
            title: '荧光撞色',
            isCorrect: false,
            feedback: '高饱和互抢风头，远看刺眼又显杂乱。'
          },
          {
            id: 'card_dull_muddy',
            visualVariant: 'dull_muddy',
            title: '暗浊一片',
            isCorrect: false,
            feedback: '全是沉闷灰暗色，缺乏呼吸与精神气。'
          }
        ]
      },
      hints: [
        '先找一套颜色不超过三种、有浅色打底的搭配。',
        '中性色打底加主色上衣，再配小面积暖色最耐看。'
      ],
      explanation: {
        summary: '全身主色控制在三种内，明暗有对比就自带高级感。',
        dailyTip: '出门前数一遍鞋包衣裤颜色，超过三种就先撤掉一个亮色。',
        deepNote:
          '“全身不过三色”是日常配色最实用的降噪法则：以米白、雾灰等中性色作为大面积基底，搭配一个冷或暖的主色，再用小面积对比色（如包袋或鞋履）点睛，既和谐统一又富有层次。'
      }
    },
    {
      id: 5,
      phase: 1,
      dimension: 'daily',
      secondaryDimension: 'composition',
      title: '书桌的呼吸感',
      bossName: '堆堆杂乱怪',
      bossTaunt: '桌面不堆满，我都觉得亏得慌！',
      taskPrompt: '调整三项桌面设定，找回清爽舒心的阅读角',
      knowledgeTitle: '虚拟桌面秩序家',
      badgeName: '暖灯书案几何章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'surface_whitespace',
            label: '台面留白',
            initialOptionId: 'cluttered_full',
            options: [
              {
                id: 'cluttered_full',
                label: '堆满杂物',
                isBest: false,
                feedback: '手边挤得没处放书，越坐越容易烦躁。'
              },
              {
                id: 'breathing_desk',
                label: '留白透气',
                isBest: true,
                feedback: '常用品靠边留出中心空位，心一下静了！'
              },
              {
                id: 'sterile_empty',
                label: '空无一物',
                isBest: false,
                feedback: '冷清得像样板间，少了生活与阅读温度。'
              }
            ]
          },
          {
            id: 'lamp_warmth',
            label: '台灯光色',
            initialOptionId: 'harsh_blue',
            options: [
              {
                id: 'harsh_blue',
                label: '惨白刺眼',
                isBest: false,
                feedback: '冷白强光泛蓝，夜晚盯久了眼睛发酸。'
              },
              {
                id: 'warm_focus',
                label: '柔和暖光',
                isBest: true,
                feedback: '温润暖光聚焦书页，氛围立刻变治愈！'
              },
              {
                id: 'dim_flicker',
                label: '昏暗发闷',
                isBest: false,
                feedback: '光线太弱看不清字，还容易让人犯困。'
              }
            ]
          },
          {
            id: 'height_rhythm',
            label: '高低错落',
            initialOptionId: 'flat_mess',
            options: [
              {
                id: 'flat_mess',
                label: '平铺乱摊',
                isBest: false,
                feedback: '物件全躺平挤一块，看着散乱没有重心。'
              },
              {
                id: 'staggered_triangle',
                label: '三角错落',
                isBest: true,
                feedback: '灯高书矮绿植点缀，视线自然成三角！'
              },
              {
                id: 'blocking_screen',
                label: '高物挡前',
                isBest: false,
                feedback: '高瓶子挡住视线中心，拿东西也别扭。'
              }
            ]
          }
        ]
      },
      hints: [
        '好的书桌像一幅静物画：留出中央空位，灯光柔和不刺眼。',
        '摆件按高、中、低排成稳稳的三角形，视线最顺滑。'
      ],
      explanation: {
        summary: '台面留白、柔暖聚焦光与三角高低错落，让角落会呼吸。',
        dailyTip: '每天收工留出桌面中心巴掌大空位，只留书、灯和一件小物。',
        deepNote:
          '空间美感同样遵循构图规律。桌面留白减少视觉杂讯，3000K左右的暖白聚焦灯建立温暖心理包裹感，而高低错落的三角形陈设（如台灯—笔筒—矮绿植）则创造稳定又生动的视觉韵律。'
      }
    },
    {
      id: 6,
      phase: 2,
      dimension: 'color',
      title: '60-30-10配色比',
      bossName: '抢戏大色怪',
      bossTaunt: '主色配角点缀一起吼，谁都别歇着！',
      taskPrompt: '拖动三条滑块，调出经典的60-30-10比例',
      knowledgeTitle: '虚拟黄金配比师',
      badgeName: '六三一扇环章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '主色背景', min: 25, max: 80, step: 1, initial: 34, unit: '%' },
          { id: 'subShare', label: '辅色家具', min: 10, max: 55, step: 1, initial: 42, unit: '%' },
          { id: 'accentVivid', label: '点缀鲜度', min: 15, max: 95, step: 1, initial: 25, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'mainShare',
              min: 52,
              max: 68,
              lowFeedback: '背景太小啦，空间显得拥挤碎乱',
              highFeedback: '背景占太满，缺乏家具过渡层次'
            },
            {
              controlId: 'subShare',
              min: 24,
              max: 36,
              lowFeedback: '辅色太少，画面容易头重脚轻',
              highFeedback: '辅色抢了主角位，房间有点闷'
            },
            {
              controlId: 'accentVivid',
              min: 60,
              max: 90,
              lowFeedback: '小点缀太暗淡，像漏掉的高光',
              highFeedback: '点缀艳过头啦，略微收一收更雅'
            }
          ]
        },
        quickPresets: [
          { label: '辅色抢戏', values: { mainShare: 34, subShare: 42, accentVivid: 25 } },
          { label: '素净缺神', values: { mainShare: 76, subShare: 18, accentVivid: 22 } },
          { label: '接近黄金', values: { mainShare: 56, subShare: 32, accentVivid: 52 } }
        ],
        samplePassValues: { mainShare: 60, subShare: 30, accentVivid: 76 },
        sampleFailValues: { mainShare: 34, subShare: 42, accentVivid: 25 }
      },
      hints: [
        '先把大面积墙面背景推到约60%，给空间定下安静底色。',
        '辅色家具收在30%左右，再把小抱枕点缀鲜度拉高提神。'
      ],
      explanation: {
        summary: '60%安静背景、30%柔和辅色、10%鲜明点缀，稳又不闷。',
        dailyTip: '布置客厅或做PPT时，大块留素色，只让小物件大胆跳色。',
        deepNote:
          '60-30-10法则源自室内设计与平面配色经典经验。大比例低饱和主色奠定稳定基调，中等比例辅色承接空间过渡，仅占10%的点缀色则可适当提升饱和度，成为激发视线活力的记忆点。'
      }
    },
    {
      id: 7,
      phase: 2,
      dimension: 'composition',
      title: '看不见的视觉天平',
      bossName: '失衡歪斜怪',
      bossTaunt: '全堆左边压翻画框，这才叫有分量！',
      taskPrompt: '点选配重圆点，帮画面找回舒心的左右平衡',
      knowledgeTitle: '虚拟均衡摆渡人',
      badgeName: '几何天平章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          {
            id: 'left_heavy_crowd',
            label: '左下扎堆',
            xPercent: 22,
            yPercent: 64,
            isCorrect: false,
            feedback: '全挤在左侧大树下，整张画都往左倾啦。'
          },
          {
            id: 'center_collision',
            label: '贴近树干',
            xPercent: 46,
            yPercent: 54,
            isCorrect: false,
            feedback: '和主树粘太近，右边大片空虚没托住。'
          },
          {
            id: 'right_thirds_counterweight',
            label: '右侧压秤',
            xPercent: 70,
            yPercent: 58,
            isCorrect: true,
            feedback: '小物稳托右侧，视觉天平刚好放平！'
          },
          {
            id: 'far_edge_falling',
            label: '贴边险坠',
            xPercent: 92,
            yPercent: 60,
            isCorrect: false,
            feedback: '放太远贴边框，像快从画外掉下去啦。'
          }
        ]
      },
      hints: [
        '想象画面正中有个支点：左边大树重，右边需要轻巧呼应。',
        '把暖色小物体放到右侧约三分之二处，像跷跷板配重。'
      ],
      explanation: {
        summary: '大小不同的物体按视觉分量互托，不用对称也能很稳。',
        dailyTip: '拍大风景或摆花瓶时，主景偏一侧，另一侧放小亮点来平衡。',
        deepNote:
          '非对称平衡比完全对称更灵动。大面积深色或低明度元素（如左侧大树）具有较重视觉权重；在右侧更远一点的力臂位置放置高明度或暖色小元素，就能借力杠杆原理达成动态平衡。'
      }
    },
    {
      id: 8,
      phase: 2,
      dimension: 'expression',
      title: '留白不是没画完',
      bossName: '塞满强迫怪',
      bossTaunt: '有一丝空隙都浑身难受！贴满贴满！',
      taskPrompt: '选出最有呼吸感与东方韵味的茶盒包装设计',
      knowledgeTitle: '虚拟留白呼吸师',
      badgeName: '远山负空间章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          {
            id: 'card_crammed_promo',
            visualVariant: 'crammed_promo',
            title: '塞满促销',
            isCorrect: false,
            feedback: '徽章口号贴满盒子，喘不过气也显廉价。'
          },
          {
            id: 'card_poetic_whitespace',
            visualVariant: 'poetic_whitespace',
            title: '远山留白',
            isCorrect: true,
            feedback: '大片素纸衬出远山印章，雅致一下到位！'
          },
          {
            id: 'card_tiny_unreadable',
            visualVariant: 'tiny_unreadable',
            title: '过小难读',
            isCorrect: false,
            feedback: '虽然空着，但字太小偏角落像没排完版。'
          },
          {
            id: 'card_four_corner_mess',
            visualVariant: 'four_corner_mess',
            title: '四角填满',
            isCorrect: false,
            feedback: '四角贴满花边，视线被拉散没有主次。'
          }
        ]
      },
      hints: [
        '留白是把舞台让给主角，而不是随便把字缩到看不见。',
        '找那款大片留空、但茶名与山形印章位置从容的包装。'
      ],
      explanation: {
        summary: '有意识的留白叫负空间，能让主角更安静、更显质感。',
        dailyTip: '写卡片、做封面时，试着删掉三分之一装饰，留白自带气场。',
        deepNote:
          '东方水墨“计白当黑”与现代极简设计殊途同归：留白并非空白偷懒，而是通过大比例无干扰区域来聚拢焦点、营造意境。关键是文字尺寸与位置必须经过克制比例推敲，避免沦为空洞。'
      }
    },
    {
      id: 9,
      phase: 2,
      dimension: 'daily',
      title: '餐盘几何美学',
      bossName: '乱摆餐盘怪',
      bossTaunt: '食物随便糊一坨，能吃饱就行啦！',
      taskPrompt: '点选摆盘位置，把主菜点缀组成稳稳三角形',
      knowledgeTitle: '虚拟食光造型师',
      badgeName: '圆盘三角叶章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          {
            id: 'rim_spill',
            label: '盘沿溢出',
            xPercent: 86,
            yPercent: 22,
            isCorrect: false,
            feedback: '快滑出盘边啦，盘沿要留白才干净讲究。'
          },
          {
            id: 'stiff_row',
            label: '排成直线',
            xPercent: 50,
            yPercent: 72,
            isCorrect: false,
            feedback: '排成一条扁线太呆板，缺少聚拢食欲感。'
          },
          {
            id: 'golden_triangle_center',
            label: '三角高点',
            xPercent: 50,
            yPercent: 38,
            isCorrect: true,
            feedback: '三点聚成黄金三角，盘沿透气又诱人！'
          },
          {
            id: 'messy_heap',
            label: '左下堆叠',
            xPercent: 24,
            yPercent: 68,
            isCorrect: false,
            feedback: '全塌在盘边一团，看不清食材形状与层次。'
          }
        ]
      },
      hints: [
        '盘子外圈像画框，留出一圈干净边缘食物立刻精致。',
        '让三份食材在盘心偏上围成三角形，视觉最稳也最饱满。'
      ],
      explanation: {
        summary: '盘沿留白框住视线，三点三角摆盘让家常菜秒变大片。',
        dailyTip: '盛菜时少盛八分满、擦净盘边，放两片绿叶形成三角呼应。',
        deepNote:
          '餐盘摆盘遵循“画框+重心”原则：外圈约20%～30%的留白充当视觉画框，将食材凝聚于视觉中心；而三元素构成的三角形（无论等腰或不等边）是最具安定感与纵深层次的经典构图。'
      }
    },
    {
      id: 10,
      phase: 2,
      dimension: 'expression',
      secondaryDimension: 'color',
      title: '不辣眼的汇报页',
      bossName: '霓虹闪瞎怪',
      bossTaunt: '彩虹底配全加粗，看谁还敢眨眼！',
      taskPrompt: '优化三项排版设定，把霓虹页变成清爽汇报页',
      knowledgeTitle: '虚拟信息降噪师',
      badgeName: '极简网格幻灯章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'bg_purity',
            label: '背景底色',
            initialOptionId: 'neon_gradient',
            options: [
              {
                id: 'neon_gradient',
                label: '霓虹渐变',
                isBest: false,
                feedback: '炫光底色抢尽风头，字浮在上面看不清。'
              },
              {
                id: 'soft_neutral_bg',
                label: '柔和素底',
                isBest: true,
                feedback: '浅米灰素底安静稳重，内容立刻浮出来！'
              },
              {
                id: 'pitch_red',
                label: '通屏刺红',
                isBest: false,
                feedback: '大面积高饱和红压迫感太强，看两秒眼累。'
              }
            ]
          },
          {
            id: 'grid_alignment',
            label: '网格对齐',
            initialOptionId: 'zig_zag_boxes',
            options: [
              {
                id: 'zig_zag_boxes',
                label: '错位乱摆',
                isBest: false,
                feedback: '框框高低歪斜，读起来总像在跳格子。'
              },
              {
                id: 'aligned_clean_grid',
                label: '整齐网格',
                isBest: true,
                feedback: '横平竖直有秩序，专业感一下提上来！'
              },
              {
                id: 'cramped_edge',
                label: '贴满四周',
                isBest: false,
                feedback: '文字快贴到页边了，投影时最容易被裁。'
              }
            ]
          },
          {
            id: 'key_data_focus',
            label: '核心数据',
            initialOptionId: 'everything_bold',
            options: [
              {
                id: 'everything_bold',
                label: '全部加粗',
                isBest: false,
                feedback: '满页粗体黑压压，根本找不到关键结论。'
              },
              {
                id: 'one_accent_metric',
                label: '突出一数',
                isBest: true,
                feedback: '只放大提亮一个核心指标，一秒抓重点！'
              },
              {
                id: 'tiny_gray_all',
                label: '全缩浅灰',
                isBest: false,
                feedback: '信息全弱成背景，后排观众根本看不清。'
              }
            ]
          }
        ]
      },
      hints: [
        '汇报页是帮你说话的工具，先把花哨背景换成柔和素底。',
        '卡片按网格对齐，再只给最关键的那个数据加粗提亮。'
      ],
      explanation: {
        summary: '素净底色、整齐网格与单点数据聚焦，汇报页立刻耐看。',
        dailyTip: '做PPT时一页尽量只讲一个重点，删掉花哨边框改用对齐留白。',
        deepNote:
          '优秀的信息视觉设计本质是“降噪”：低干扰中性底色保护阅读对比度，隐藏网格线确保元素精准对齐，克制的强调色则引导听众视线直接落在核心指标上，让沟通效率成倍提升。'
      }
    }
  ];

  ArtQuestRPG.registerLevels(LEVELS_1_10);
})(typeof globalThis !== 'undefined' ? globalThis : window);

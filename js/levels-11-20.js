(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG;
  if (!ArtQuestRPG || typeof ArtQuestRPG.registerLevels !== 'function') {
    throw new Error('请先加载 core-contract.js 再加载 levels-11-20.js');
  }

  const LEVELS_11_20 = [
    {
      id: 11,
      phase: 3,
      dimension: 'color',
      title: '莫兰迪雅色秘密',
      bossName: '刺眼荧光怪',
      bossTaunt: '哇哦！荧光青闪瞎眼才叫时髦高级！',
      taskPrompt: '降纯度加明度，调出温柔莫兰迪色！',
      knowledgeTitle: '虚拟柔灰调律者',
      badgeName: '雾灰山峦章',
      hints: [
        '把高纯度降到 42% 以下，像调色盘掺进雾灰。',
        '明度拉到 54%～78%，色彩立刻变柔和耐看！'
      ],
      explanation: {
        summary: '莫兰迪色靠低纯度与中高明度营造雾感，像蒙了一层薄纱，久看也舒服。',
        dailyTip: '挑床品、窗帘或封面时，选“带灰调的柔色”比亮荧光更显高级。',
        deepNote: '乔治·莫兰迪在静物画中常混入白与灰降低饱和度，弱化色块边界的攻击性。色相本身不必受限，关键在于控制纯度区间并抬升明度，让相邻色块和平共处、安静呼吸，非常适合海报底色、家居软装与 UI 界面长期阅读。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '色相', min: 10, max: 240, step: 1, initial: 190, unit: '°' },
          { id: 'saturation', label: '纯度', min: 8, max: 95, step: 1, initial: 92, unit: '%' },
          { id: 'lightness', label: '明度', min: 25, max: 86, step: 1, initial: 46, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 15,
              max: 225,
              lowFeedback: '色相偏太暖，往中间调一点。',
              highFeedback: '色相偏太冷，稍微收回来点。'
            },
            {
              controlId: 'saturation',
              min: 14,
              max: 42,
              lowFeedback: '颜色几乎全灰啦，添一点色味。',
              highFeedback: '纯度太高好刺眼，再掺点灰！'
            },
            {
              controlId: 'lightness',
              min: 54,
              max: 78,
              lowFeedback: '画面太闷暗，提亮加点空气感。',
              highFeedback: '太白发飘啦，压一点明度更稳。'
            }
          ]
        },
        samplePassValues: { hue: 178, saturation: 24, lightness: 68 },
        sampleFailValues: { hue: 190, saturation: 92, lightness: 46 }
      }
    },
    {
      id: 12,
      phase: 3,
      dimension: 'composition',
      title: '带着眼睛去散步',
      bossName: '迷路断墙怪',
      bossTaunt: '一堵墙堵死视线，看谁还往画里走！',
      taskPrompt: '选出能把视线自然引向远方的画面！',
      knowledgeTitle: '虚拟视线领航员',
      badgeName: '回廊流线章',
      hints: [
        '找两条向远处微微靠拢的线条，像铁轨或回廊。',
        '好的引导线会帮观众先看主体，再感受到空间纵深！'
      ],
      explanation: {
        summary: '汇聚线顺着透视把视线牵向焦点，让平面照片瞬间长出立体纵深。',
        dailyTip: '拍走廊、林荫道或楼梯时，蹲低贴近栏杆扶手，引导线立刻变强。',
        deepNote: '引导线是视觉动线设计的基础工具。利用地面拼接缝、屋檐、光线斜影或护栏形成的透视斜线，能在零点几秒内把观众视线导入视觉重心（灭点附近），既减少杂乱干扰，又增强叙事上的“行进感”与空间沉浸感。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          {
            id: 'blocked_wall',
            visualVariant: 'blocked_wall',
            title: '断墙死胡同',
            isCorrect: false,
            feedback: '视线刚进门就撞墙，闷又压抑。'
          },
          {
            id: 'converging_path',
            visualVariant: 'converging_path',
            title: '回廊汇聚线',
            isCorrect: true,
            feedback: '完美！线条带眼睛一路走入深处。'
          },
          {
            id: 'tilted_horizon',
            visualVariant: 'tilted_horizon',
            title: '歪斜地平线',
            isCorrect: false,
            feedback: '地面倾斜让人头晕，站都站不稳。'
          },
          {
            id: 'chaotic_poles',
            visualVariant: 'chaotic_poles',
            title: '乱棍挡路图',
            isCorrect: false,
            feedback: '竖棍把画面切碎，视线无处落脚。'
          }
        ]
      }
    },
    {
      id: 13,
      phase: 3,
      dimension: 'expression',
      title: '形状也会说话',
      bossName: '尖刺刺猬怪',
      bossTaunt: '浑身是刺才够酷，谁管亲和力！',
      taskPrompt: '社区绘本馆招徽标，选最温柔亲近的一款！',
      knowledgeTitle: '虚拟图形译码人',
      badgeName: '方圆共鸣章',
      hints: [
        '想一想鹅卵石、云朵和拥抱，都是什么轮廓？',
        '圆润曲线传递安全与友善，尖锐折角传递速度与警惕。'
      ],
      explanation: {
        summary: '几何轮廓自带情绪语言：圆形温柔包容，三角锋利紧绷，方形沉稳可靠。',
        dailyTip: '看品牌图标或玩具外观时，试着眯眼看外轮廓，情绪一秒读懂。',
        deepNote: '心理学研究发现人类对尖锐角存在天然警觉（源于自然界荆棘与獠牙），而对圆弧及有机曲线产生放松与亲近感。设计图标、字体或家具边角时，先定“情绪气质”再选轮廓语言，比堆砌装饰元素更精准高效。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          {
            id: 'sharp_spikes',
            visualVariant: 'sharp_spikes',
            title: '锐利三角刺',
            isCorrect: false,
            feedback: '尖角自带警告感，像警示牌。'
          },
          {
            id: 'soft_organic_circles',
            visualVariant: 'soft_organic_circles',
            title: '圆润有机形',
            isCorrect: true,
            feedback: '击中！圆弧线条软软的，超治愈。'
          },
          {
            id: 'cold_iron_bars',
            visualVariant: 'cold_iron_bars',
            title: '冷硬铁栅栏',
            isCorrect: false,
            feedback: '硬直线太冰冷，像把人关门外。'
          },
          {
            id: 'broken_shards',
            visualVariant: 'broken_shards',
            title: '破碎玻璃片',
            isCorrect: false,
            feedback: '碎裂尖角让人紧张，缺少安全感。'
          }
        ]
      }
    },
    {
      id: 14,
      phase: 3,
      dimension: 'daily',
      title: '家的三层温柔光',
      bossName: '惨白灯管怪',
      bossTaunt: '一盏大白灯照全屋，省事又刺眼！',
      taskPrompt: '改造三层灯光，打败惨白大顶灯！',
      knowledgeTitle: '虚拟暮光造境师',
      badgeName: '三重光晕章',
      hints: [
        '好灯光分三层：柔和底光 + 局部任务光 + 角落氛围光。',
        '避开惨白与炫彩，用有高有低的暖光造出明暗呼吸！'
      ],
      explanation: {
        summary: '“无主灯”的精髓不是灯多，而是环境、功能、氛围三层各司其职。',
        dailyTip: '晚上回家关掉客厅惨白顶灯，只留落地灯和台灯，幸福感立刻翻倍。',
        deepNote: '单一顶灯从头顶垂直打下，会把空间拍扁并在人脸上投出疲惫阴影。三层照明分别解决“看得见（基础漫射）”、“看得清（桌面/灶台重点光）”和“看得美（角落洗墙或氛围灯）”，既护眼又塑造温暖的家居节奏。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'ambient_base',
            label: '基础环境',
            initialOptionId: 'glaring_white_tube',
            options: [
              { id: 'glaring_white_tube', label: '惨白顶灯', isBest: false, feedback: '全屋平涂死白，像手术室一样累。' },
              { id: 'soft_warm_indirect', label: '暖柔漫射', isBest: true, feedback: '温柔打底！眼睛一下就放松了。' },
              { id: 'total_darkness', label: '摸黑不开', isBest: false, feedback: '反差太狠，久看屏幕很伤眼。' }
            ]
          },
          {
            id: 'task_focus',
            label: '局部功能',
            initialOptionId: 'no_reading_light',
            options: [
              { id: 'no_reading_light', label: '没有台灯', isBest: false, feedback: '书页一片黑影，读写费劲又驼背。' },
              { id: 'focused_desk_pool', label: '暖光台灯', isBest: true, feedback: '光池精准照桌面，专注又安心。' },
              { id: 'blinding_spotlight', label: '刺眼射灯', isBest: false, feedback: '桌面反光刺眼，白晃晃看不清字。' }
            ]
          },
          {
            id: 'warm_accent',
            label: '氛围点缀',
            initialOptionId: 'disco_rgb',
            options: [
              { id: 'disco_rgb', label: '蹦迪彩灯', isBest: false, feedback: '红绿闪烁乱成一锅粥，睡不着啦。' },
              { id: 'gentle_corner_glow', label: '角落小灯', isBest: true, feedback: '绝了！一缕暖晕让家瞬间有层次。' },
              { id: 'harsh_shadow', label: '死黑墙角', isBest: false, feedback: '墙角冷清沉闷，空间显得更小。' }
            ]
          }
        ]
      }
    },
    {
      id: 15,
      phase: 3,
      dimension: 'expression',
      secondaryDimension: 'composition',
      title: '秋分节气意境卡',
      bossName: '花哨土味怪',
      bossTaunt: '荧光配大印章，才够热闹够喜庆！',
      taskPrompt: '调出清雅东方意境，净化花哨怪！',
      knowledgeTitle: '虚拟东方意境官',
      badgeName: '秋月朱印章',
      hints: [
        '选秋日温润的赭石与墨色，让文字竖排呼吸、留出天空。',
        '朱砂小印不必大，轻轻一点就能压住整张画面的重心！'
      ],
      explanation: {
        summary: '东方节气卡片讲究“清、疏、点”：温润色调、竖排留白、小印压角。',
        dailyTip: '做朋友圈贺卡或书签时，只留一句短诗和一枚小小红标就很高级。',
        deepNote: '传统文人画与节气海报善用“素底设色”与“朱印破闷”。大面积宣纸灰白托住清雅的赭黄与松烟墨，竖排字列顺应从上至下的阅读韵律，最后以极小面积的朱红闲章平衡留白并形成视觉锚点，尽显克制的东方美学。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'palette_mood',
            label: '配色气韵',
            initialOptionId: 'cyber_neon',
            options: [
              { id: 'cyber_neon', label: '赛博荧光', isBest: false, feedback: '霓虹配秋分？画风瞬间串台了。' },
              { id: 'autumn_ochre_ink', label: '赭黄墨韵', isBest: true, feedback: '太雅了！像一幅会呼吸的秋日画。' },
              { id: 'muddy_black', label: '沉闷死黑', isBest: false, feedback: '黑压压一片，少了秋高气爽劲。' }
            ]
          },
          {
            id: 'vertical_rhythm',
            label: '字列节奏',
            initialOptionId: 'squeezed_center',
            options: [
              { id: 'squeezed_center', label: '挤成一团', isBest: false, feedback: '字全堆在中间，一点风都吹不进。' },
              { id: 'airy_vertical_flow', label: '竖排留白', isBest: true, feedback: '字随清风落，疏密有致超耐看！' },
              { id: 'random_diagonal', label: '乱歪斜飞', isBest: false, feedback: '东倒西歪，东方气韵全散架了。' }
            ]
          },
          {
            id: 'seal_focal_point',
            label: '朱印点睛',
            initialOptionId: 'giant_stamp',
            options: [
              { id: 'giant_stamp', label: '巨型红章', isBest: false, feedback: '印章大得抢戏，像盖了退货戳。' },
              { id: 'vermilion_seal_balance', label: '小印压角', isBest: true, feedback: '四两拨千斤！一抹朱红稳住画面。' },
              { id: 'missing_anchor', label: '空无落款', isBest: false, feedback: '少了一点压阵，结尾有点飘浮。' }
            ]
          }
        ]
      }
    },
    {
      id: 16,
      phase: 4,
      dimension: 'color',
      title: '善意的高对比导视',
      bossName: '模糊近视怪',
      bossTaunt: '灰底配浅灰字，谁能看清算谁赢！',
      taskPrompt: '拉开底与字的明度差，让导视清晰可读！',
      knowledgeTitle: '虚拟善意色彩家',
      badgeName: '高对比棱镜章',
      hints: [
        '把底色压暗到 10%～28%，同时把文字提亮到 84% 以上。',
        '明度差超过 58%，老人和赶路人都能一眼看清方向！'
      ],
      explanation: {
        summary: '设计也是温柔的善意：深底亮字拉开明度差，信息一秒入眼不费力。',
        dailyTip: '做 PPT、招牌或提醒贴纸时，把图转成黑白看看，还清楚才过关。',
        deepNote: '色相再漂亮，如果底色与文字明度接近，在弱光、反光或视力退化的人群眼中都会糊成一片。无障碍设计强调“亮度对比度优先”：确保关键导视信息拥有足够大的明度差，是对每一位公共空间使用者最实在的关怀。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '底色明度', min: 8, max: 85, step: 1, initial: 54, unit: '%' },
          { id: 'textLightness', label: '文字明度', min: 15, max: 98, step: 1, initial: 62, unit: '%' },
          { id: 'guideHue', label: '导视色相', min: 0, max: 360, step: 1, initial: 42, unit: '°' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'bgLightness',
              min: 10,
              max: 28,
              lowFeedback: '底色太黑闷，留一点呼吸感。',
              highFeedback: '底色还是偏亮，再压深一些！'
            },
            {
              controlId: 'textLightness',
              min: 84,
              max: 98,
              lowFeedback: '文字不够亮，拉开反差更醒目。',
              highFeedback: '文字已达最高亮度啦。'
            }
          ],
          minDiff: {
            higherId: 'textLightness',
            lowerId: 'bgLightness',
            minDelta: 58,
            failFeedback: '底和字明度差须拉开 58% 以上才清晰！'
          }
        },
        samplePassValues: { bgLightness: 18, textLightness: 94, guideHue: 210 },
        sampleFailValues: { bgLightness: 54, textLightness: 62, guideHue: 42 }
      }
    },
    {
      id: 17,
      phase: 4,
      dimension: 'composition',
      title: '借一扇窗框风景',
      bossName: '遮挡柱子怪',
      bossTaunt: '柱子正站脸中央，风景全归我挡！',
      taskPrompt: '点选最妙框景位置，把风景请进画框！',
      knowledgeTitle: '虚拟框景造园师',
      badgeName: '海棠花窗章',
      hints: [
        '试着用前景的窗框当作画框，把主体稳稳包在中间。',
        '远离柱子和杂物边缘，找前景遮暗、中景亮透的位置！'
      ],
      explanation: {
        summary: '框景借前景门窗当“天然画框”，一眼制造近、中、远三重层次。',
        dailyTip: '旅行拍照别只拍大景，站进拱门、窗台或树荫下，画面瞬间变电影。',
        deepNote: '中国古典园林最擅“框景”与“借景”——海棠花窗、月洞门和廊柱都不是障眼物，而是剪裁风景的取景器。较暗的前景框架不仅遮蔽了杂乱周边，还能把视觉焦点牢牢聚向明亮处，让小空间也有望不尽的意境。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          {
            id: 'wall_blocks_view',
            label: '实墙死角',
            xPercent: 16,
            yPercent: 52,
            isCorrect: false,
            feedback: '全被白墙挡住了，看不见窗外。'
          },
          {
            id: 'frame_centered_depth',
            label: '窗框正中',
            xPercent: 50,
            yPercent: 46,
            isCorrect: true,
            feedback: '太妙了！门窗把远山画成了立体画。'
          },
          {
            id: 'clutter_outside_edge',
            label: '杂物窗边',
            xPercent: 84,
            yPercent: 74,
            isCorrect: false,
            feedback: '角落堆满杂物，画意一下就破了。'
          },
          {
            id: 'pillar_splits_face',
            label: '柱子劈中',
            xPercent: 70,
            yPercent: 32,
            isCorrect: false,
            feedback: '硬柱子横插进来，生硬切开视线。'
          }
        ]
      }
    },
    {
      id: 18,
      phase: 4,
      dimension: 'expression',
      title: '少即是多极简燕',
      bossName: '繁杂羽毛怪',
      bossTaunt: '每根绒毛都画上，才算真功夫嘛！',
      taskPrompt: '选出最神似又最利落的极简飞燕标！',
      knowledgeTitle: '虚拟极简提纯师',
      badgeName: '一笔飞燕章',
      hints: [
        '好标志缩小到指甲盖大，依然能一眼认出是谁。',
        '删掉多余绒毛，只保留燕子最具辨识度的剪刀尾弧线！'
      ],
      explanation: {
        summary: '极简不是乱删，而是留下最核心的特征——剪刀尾一笔就能唤起飞燕。',
        dailyTip: '写总结或做图表时，删到“再删一个字就不懂”就刚好最有力。',
        deepNote: '视觉提纯讲究“减法有度”：画太繁会失去识别速度和美感，减过头又会丧失特征变成抽象黑点。找到对象最具记忆点的关键剪影（如飞燕的翅弧与剪刀尾），用最少的笔触传达最大的神韵，正是“少即是多”的真谛。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          {
            id: 'noisy_photo_trace',
            visualVariant: 'noisy_photo_trace',
            title: '噪点描边燕',
            isCorrect: false,
            feedback: '杂点满满，缩小后糊成一团黑影。'
          },
          {
            id: 'over_detailed_feathers',
            visualVariant: 'over_detailed_feathers',
            title: '堆毛繁复燕',
            isCorrect: false,
            feedback: '细节太多太累赘，一眼抓不住神韵。'
          },
          {
            id: 'essence_curve_swallow',
            visualVariant: 'essence_curve_swallow',
            title: '一笔剪影燕',
            isCorrect: true,
            feedback: '绝妙！两道弧线就飞出春天的灵气。'
          },
          {
            id: 'unrecognizable_dot',
            visualVariant: 'unrecognizable_dot',
            title: '孤零一小点',
            isCorrect: false,
            feedback: '简过头啦，完全看不出是只燕子。'
          }
        ]
      }
    },
    {
      id: 19,
      phase: 4,
      dimension: 'daily',
      title: '街角审美微更新',
      bossName: '违和招牌怪',
      bossTaunt: '大红横幅贴满墙，越吵闹越抢镜！',
      taskPrompt: '柔化招牌材质与绿植，焕新街角小店！',
      knowledgeTitle: '虚拟生活美育家',
      badgeName: '街角木檐章',
      hints: [
        '招牌要克制清晰，和墙面材质融为一体，不靠吼叫抢眼。',
        '用温润木砖配一角整齐绿植，让路人愿意停下来喘口气！'
      ],
      explanation: {
        summary: '街角好审美从不靠大喊大叫：克制招牌、温润材质、留出绿意与路权。',
        dailyTip: '逛街时多看转角咖啡馆或老书店，留意它怎么留白、怎么配木色。',
        deepNote: '城市微更新的核心是尊重人的尺度与感受。收起喧哗刺眼的拼贴横幅，采用有触感温度的木材、陶砖等自然材质，并把绿植整齐归拢到建筑转角不侵占步行空间，便能用极小改动唤醒一条老街的体面与生机。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'signboard_harmony',
            label: '招牌秩序',
            initialOptionId: 'loud_clash_banners',
            options: [
              { id: 'loud_clash_banners', label: '吵闹横幅', isBest: false, feedback: '各喊各话撞成一团，走过都头痛。' },
              { id: 'unified_calm_sign', label: '素雅店招', isBest: true, feedback: '清爽有序！字虽不大反而更想进。' },
              { id: 'blank_no_name', label: '无名白板', isBest: false, feedback: '店名全藏起来，路人根本不敢进。' }
            ]
          },
          {
            id: 'material_warmth',
            label: '材质温度',
            initialOptionId: 'cold_rusty_sheet',
            options: [
              { id: 'cold_rusty_sheet', label: '冷锈铁皮', isBest: false, feedback: '生硬冰冷，像没修完的临时工棚。' },
              { id: 'warm_wood_brick', label: '温润木砖', isBest: true, feedback: '太舒服了！木纹红砖自带烟火温度。' },
              { id: 'plastic_glare', label: '反光塑料', isBest: false, feedback: '日头一照晃得睁不开眼，显廉价。' }
            ]
          },
          {
            id: 'greenery_breathing',
            label: '绿意呼吸',
            initialOptionId: 'blocked_sidewalk',
            options: [
              { id: 'blocked_sidewalk', label: '堵路花盆', isBest: false, feedback: '把人行道占满了，推车都过不去。' },
              { id: 'framed_planter_corner', label: '转角花池', isBest: true, feedback: '点睛！一角绿植让老街瞬间鲜活。' },
              { id: 'withered_pile', label: '枯枝杂堆', isBest: false, feedback: '干巴巴堆着，看着就想绕道走开。' }
            ]
          }
        ]
      }
    },
    {
      id: 20,
      phase: 4,
      dimension: 'daily',
      secondaryDimension: 'color',
      title: '日常之美总策展',
      bossName: '混沌策展魔王',
      bossTaunt: '作品塞满像仓库，看你如何拯救毕业展！',
      taskPrompt: '统筹四维法则，完成终极美育大展！',
      knowledgeTitle: '虚拟总策展人',
      badgeName: '紫荆艺冠院长章',
      hints: [
        '用 60-30-10 素雅底色配视平线留白，把 C 位还给作品。',
        '清晰导视加上温暖互动角，好展览会照顾到每位观众！'
      ],
      explanation: {
        summary: '策展是审美的集大成：素底衬主、留白呼吸、清晰导视、贴近生活。',
        dailyTip: '整理相册墙、书架或家庭聚会动线时，都可以用这四招秒变高级。',
        deepNote: '恭喜走完 20 关审美闯关！从冷暖色彩、三分构图、视觉层级、60-30-10 到框景、对比与极简，所有法则最终都回归“以人为本的日常之美”。总策展不是炫技，而是用克制的秩序和温柔的留白，让更多人轻松遇见美。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'theme_palette',
            label: '展厅色调',
            initialOptionId: 'chaotic_walls',
            options: [
              { id: 'chaotic_walls', label: '花哨杂墙', isBest: false, feedback: '背景太吵，主角作品全被淹没了。' },
              { id: 'warm_gallery_60_30_10', label: '素墙金比例', isBest: true, feedback: '高级！作品一秒跃升为绝对主角。' },
              { id: 'gloomy_cave', label: '阴沉暗洞', isBest: false, feedback: '压抑黑漆漆，连展品细节都看不清。' }
            ]
          },
          {
            id: 'wall_spacing_rhythm',
            label: '挂画节奏',
            initialOptionId: 'packed_like_supermarket',
            options: [
              { id: 'packed_like_supermarket', label: '货架堆满', isBest: false, feedback: '挤成超市货架，眼睛根本喘不上气。' },
              { id: 'breathing_eye_level', label: '视平线留白', isBest: true, feedback: '节奏舒展！每件作品都能好好说话。' },
              { id: 'ceiling_too_high', label: '贴顶吊高', isBest: false, feedback: '仰着脖子看画，看完脖子都酸啦。' }
            ]
          },
          {
            id: 'visitor_flow_guide',
            label: '观展动线',
            initialOptionId: 'no_wayfinding',
            options: [
              { id: 'no_wayfinding', label: '毫无指引', isBest: false, feedback: '观众原地打转，逛完一头雾水。' },
              { id: 'clear_hierarchy_flow', label: '层级导视', isBest: true, feedback: '太顺滑！一路像读好故事般惬意。' },
              { id: 'maze_arrows', label: '迷宫乱箭', isBest: false, feedback: '箭头满天飞，比密室逃脱还绕。' }
            ]
          },
          {
            id: 'daily_interactive_corner',
            label: '互动体验',
            initialOptionId: 'do_not_touch_cold',
            options: [
              { id: 'do_not_touch_cold', label: '高冷禁碰', isBest: false, feedback: '冷冰冰贴封条，美感离人好遥远。' },
              { id: 'tactile_life_corner', label: '日常共创角', isBest: true, feedback: '完美收官！让艺术真正走进生活。' },
              { id: 'messy_storage_pile', label: '杂物堆角', isBest: false, feedback: '纸箱扫把堆角落，气氛瞬间破功。' }
            ]
          }
        ]
      }
    }
  ];

  ArtQuestRPG.registerLevels(LEVELS_11_20);
})(typeof globalThis !== 'undefined' ? globalThis : window);

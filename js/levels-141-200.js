(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG;
  if (!ArtQuestRPG || typeof ArtQuestRPG.registerLevels !== 'function') {
    throw new Error('请先加载 core-contract.js 再加载 levels-141-200.js');
  }

  const LEVELS_141_200 = [
    // ==================== 第八章：数字界面与视觉传达 (141-160, phase 29-32) ====================
    // Phase 29 (141-145): 界面明暗与视觉引导
    {
      id: 141,
      phase: 29,
      dimension: 'color',
      title: '深夜导航高亮字',
      bossName: '夜行迷雾怪',
      bossTaunt: '灰底配暗字，深夜开车全靠猜！',
      taskPrompt: '拉开夜间导航底色与文字明度差',
      knowledgeTitle: '虚拟夜航对比师',
      badgeName: '夜灯导视章',
      hints: [
        '把底色明度压到 10%～24%，减少夜间眩光。',
        '文字明度推至 86%～98%，让明度差达 62% 以上。'
      ],
      explanation: {
        summary: '夜间界面用深底亮字降眩光，同时拉大明度差保一秒识路。',
        dailyTip: '手机开启深色模式后，仍觉得字发糊就略微调高文字亮度。',
        deepNote: '人眼在暗光环境下对高亮大面积背景极易疲劳，且瞳孔放大导致光晕扩散。深色低明度底（10%～24%）搭配高明度文字（86%+）既避免刺眼白屏，又守住 WCAG 高可读对比度门槛，确保行车或夜读扫视零负担。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '底色明度', min: 8, max: 85, step: 1, initial: 48, unit: '%' },
          { id: 'textLightness', label: '文字明度', min: 15, max: 98, step: 1, initial: 60, unit: '%' },
          { id: 'guideHue', label: '导视色相', min: 0, max: 360, step: 1, initial: 195, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 10, max: 24, lowFeedback: '底色略黑死，留一点灰雾层次', highFeedback: '夜里底色太亮，快压暗减少眩光' },
            { controlId: 'textLightness', min: 86, max: 98, lowFeedback: '字还不够亮，扫一眼容易漏看', highFeedback: '文字已达最亮上限啦' }
          ],
          minDiff: { higherId: 'textLightness', lowerId: 'bgLightness', minDelta: 62, failFeedback: '底与字明度差须拉开 62% 以上！' }
        },
        samplePassValues: { bgLightness: 16, textLightness: 92, guideHue: 188 },
        sampleFailValues: { bgLightness: 58, textLightness: 68, guideHue: 195 }
      }
    },
    {
      id: 142,
      phase: 29,
      dimension: 'expression',
      title: '首页卡片降噪术',
      bossName: '弹窗轰炸怪',
      bossTaunt: '角标横幅全塞满，点错才算热闹！',
      taskPrompt: '精简文字、聚焦数据并净化底色',
      knowledgeTitle: '虚拟界面降噪师',
      badgeName: '清爽首页章',
      hints: [
        '手机屏小，把长段落提炼成短要点词组。',
        '去掉花哨底纹与彩虹图表，一卡只突出一个核心数。'
      ],
      explanation: {
        summary: '短文案、单焦点图表和素净背景，能让移动首页三秒可读。',
        dailyTip: '清理常用 App 首页或桌面小组件，把低频弹窗全部折叠收起。',
        deepNote: '移动端阅读窗口不足桌面端三分之一，用户多为碎片化扫视。依据席克定律与视觉降噪原则，精简每张卡片的文字密度、收起彩虹装饰色并突出单一核心指标，能显著减少决策犹豫与误触率。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'copy_density',
            label: '文字密度',
            initialOptionId: 'wall_long_copy',
            options: [
              { id: 'wall_long_copy', label: '长段铺满', isBest: false, feedback: '满屏说明字太密，拇指滑过就关掉。' },
              { id: 'half_trimmed', label: '删去一半', isBest: false, feedback: '稍微透气了，但重点词还不够脆利。' },
              { id: 'short_key_bullet', label: '短词要点', isBest: true, feedback: '一句一要点，扫一眼就懂该点哪里！' }
            ]
          },
          {
            id: 'data_visual',
            label: '图表聚焦',
            initialOptionId: 'rainbow_mess_chart',
            options: [
              { id: 'rainbow_mess_chart', label: '五彩柱图', isBest: false, feedback: '柱子全在吼叫，看不出哪项最关键。' },
              { id: 'plain_gray_chart', label: '全灰无主', isBest: false, feedback: '虽然安静了，但关键峰值也被藏住。' },
              { id: 'focus_clean_bar', label: '高亮峰值', isBest: true, feedback: '底灰衬一柱青绿，核心结果秒跳出！' }
            ]
          },
          {
            id: 'card_bg',
            label: '卡片底色',
            initialOptionId: 'neon_busy_bg',
            options: [
              { id: 'neon_busy_bg', label: '炫光底纹', isBest: false, feedback: '底图花纹抢戏，文字浮着看不踏实。' },
              { id: 'cold_plain_bg', label: '冷灰平底', isBest: false, feedback: '比炫光耐看些，但少了柔和暖意。' },
              { id: 'clean_warm_grid', label: '米白留白', isBest: true, feedback: '干净暖白底配齐整边距，高级又舒心！' }
            ]
          }
        ]
      }
    },
    {
      id: 143,
      phase: 29,
      dimension: 'composition',
      title: '滚动动线向哪走',
      bossName: '乱跳光标怪',
      bossTaunt: '横挡竖截绕晕你，谁也别想翻下去！',
      taskPrompt: '选出能把视线自然引向按钮的动线',
      knowledgeTitle: '虚拟动线引导师',
      badgeName: '视流箭羽章',
      hints: [
        '找有明确方向汇聚感的线条，视线会跟着滑向终点。',
        '避开横亘堵路的色墙和杂乱歪斜的竖条干扰。'
      ],
      explanation: {
        summary: '汇聚透视线能像路标一样，带用户眼睛顺滑抵达行动按钮。',
        dailyTip: '排版长图或公众号推文时，善用对齐线和箭头指引下一步。',
        deepNote: '在交互界面中，“引导线”既可以是物理照片里的透视走廊，也可以是栅格边缘、留白走廊或视流暗示。保持清晰的单向汇聚能降低眼球跳跃距离，让用户从标题、内容自然滑向核心操作按钮。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          { id: 'blocked_wall_ui', visualVariant: 'blocked_wall_ui', title: '横墙截流', isCorrect: false, feedback: '粗墙堵死视线，看到一半就被劝退。' },
          { id: 'converging_cta', visualVariant: 'converging_cta', title: '汇聚引流', isCorrect: true, feedback: '视线一路收拢到终点圆点，超顺滑！' },
          { id: 'tilted_scroll', visualVariant: 'tilted_scroll', title: '歪斜失衡', isCorrect: false, feedback: '斜切屏幕让人晕眩，找不到阅读基准。' },
          { id: 'chaotic_poles_ui', visualVariant: 'chaotic_poles_ui', title: '竖条割裂', isCorrect: false, feedback: '杂乱分割线抢戏，内容碎得拼不起来。' }
        ]
      }
    },
    {
      id: 144,
      phase: 29,
      dimension: 'daily',
      title: '护眼阅读莫兰迪底',
      bossName: '刺白背光怪',
      bossTaunt: '纯白荧光才醒目，盯久酸眼怪谁呢！',
      taskPrompt: '调出柔和护眼纸感阅读背景色',
      knowledgeTitle: '虚拟护眼调色官',
      badgeName: '暖纸书卷章',
      hints: [
        '色相靠暖杏或浅鼠尾草区（30°～165°），纯度压低。',
        '明度保持在 64%～82% 之间，像晒过太阳的旧书页。'
      ],
      explanation: {
        summary: '低饱和中高明度的暖灰或青雾底色，最适合长时间沉浸阅读。',
        dailyTip: '记笔记或看电子书时，把纯白底切换成淡米灰纸感背景。',
        deepNote: '刺眼高饱和背景与纯白全亮屏幕都会加重睫状肌调节负担。将饱和度收在 12%～36%、明度托至 64%～82%，既保留温和纸张肌理与情绪倾向，又能维持黑色正文的舒适对比度，实现久读不累。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '纸感色相', min: 10, max: 240, step: 1, initial: 218, unit: '°' },
          { id: 'saturation', label: '背景纯度', min: 8, max: 95, step: 1, initial: 82, unit: '%' },
          { id: 'lightness', label: '背景明度', min: 25, max: 86, step: 1, initial: 40, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 30, max: 165, lowFeedback: '偏红过燥，往暖杏或柔绿移一点', highFeedback: '太偏冷蓝啦，拉回温润纸感区' },
            { controlId: 'saturation', min: 12, max: 36, lowFeedback: '灰得发死气，留一抹极淡色调', highFeedback: '太艳抢文字啦，赶紧降纯度！' },
            { controlId: 'lightness', min: 64, max: 82, lowFeedback: '纸底偏暗沉，再提亮一些更清透', highFeedback: '亮到接近刺白，略压一点更护眼' }
          ]
        },
        samplePassValues: { hue: 46, saturation: 24, lightness: 74 },
        sampleFailValues: { hue: 145, saturation: 78, lightness: 52 }
      }
    },
    {
      id: 145,
      phase: 29,
      dimension: 'composition',
      title: '弹窗焦点黄金位',
      bossName: '角落小字怪',
      bossTaunt: '把主角藏到边角，让你找半天！',
      taskPrompt: '点选最醒目舒服的主视觉人物落点',
      knowledgeTitle: '虚拟屏面焦点师',
      badgeName: '九宫视点章',
      hints: [
        '横竖三分线交叉点，比死角或贴边更容易第一眼捕获。',
        '人物落在右上交点，左侧恰好留白排标题与按钮！'
      ],
      explanation: {
        summary: '开屏图或弹窗把主体移到三分交点，天然给文案腾出呼吸区。',
        dailyTip: '做微信封面或视频首帧时，主体偏右侧三分线，文字放左超稳。',
        deepNote: '图文混排界面最忌主体与文案打架。利用九宫格交点法则将视觉重心稳定安置在右上（或左上）1/3 交汇处，另一侧自然形成干净的文字承载区，兼顾画面张力与信息一眼即达。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          { id: 'bottom_left_hidden', label: '左下死角', xPercent: 15, yPercent: 80, isCorrect: false, feedback: '藏进左下角落，常被底部按钮挡住。' },
          { id: 'low_center_flat', label: '正中贴底', xPercent: 50, yPercent: 78, isCorrect: false, feedback: '贴底发沉，上方文字和头部容易挤。' },
          { id: 'upper_right_golden', label: '右上交点', xPercent: 67, yPercent: 34, isCorrect: true, feedback: '稳站黄金交点，左侧刚好留给标题！' },
          { id: 'right_clip_edge', label: '右侧贴边', xPercent: 90, yPercent: 45, isCorrect: false, feedback: '贴边太紧，不同比例手机一裁就断。' }
        ]
      }
    },

    // Phase 30 (146-150): 图标语义与信息架构
    {
      id: 146,
      phase: 30,
      dimension: 'expression',
      title: '按钮圆角的信赖感',
      bossName: '尖刺按钮怪',
      bossTaunt: '扎手才够酷，谁管点下去安心不！',
      taskPrompt: '为母婴社区选最温柔亲和的品牌标',
      knowledgeTitle: '虚拟语义塑形师',
      badgeName: '柔弧信赖章',
      hints: [
        '想一想抱枕、水滴和笑脸，哪种轮廓最让人放下戒备？',
        '圆弧曲线传递亲切与安全，尖角三角则暗示警戒与速度。'
      ],
      explanation: {
        summary: '圆润弧形传递安全包容，非常适合生活服务与友好型产品。',
        dailyTip: '挑选卡片圆角或头像框时，温和微圆角通常比直角更显亲近。',
        deepNote: '图形心理学指出，视觉皮层对锐利折角会触发潜在防御联想，对连续圆弧则产生放松情绪。产品品牌标、主按钮圆角与插画造型保持语义一致，才能在用户阅读文字前就先建立第一层信任。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          { id: 'sharp_alert_mark', visualVariant: 'sharp_alert_mark', title: '尖角警报', isCorrect: false, feedback: '锋利尖角太具攻击性，让人不敢靠近。' },
          { id: 'round_warm_hug', visualVariant: 'round_warm_hug', title: '圆润相拥', isCorrect: true, feedback: '柔弧重叠像拥抱，信赖感一下拉满！' },
          { id: 'square_rigid_box', visualVariant: 'square_rigid_box', title: '刻板方框', isCorrect: false, feedback: '太严肃像公文印章，少了社区暖意。' },
          { id: 'triangle_speed_tip', visualVariant: 'triangle_speed_tip', title: '冷峻锐峰', isCorrect: false, feedback: '锋芒太露，更像运动或科技警示标。' }
        ]
      }
    },
    {
      id: 147,
      phase: 30,
      dimension: 'expression',
      title: '通知列表一眼分级',
      bossName: '同号瀑布怪',
      bossTaunt: '标题正文一样大，让你从头看到尾！',
      taskPrompt: '重排消息通知页，建立清晰阅读层级',
      knowledgeTitle: '虚拟信息架构师',
      badgeName: '消息阶梯章',
      hints: [
        '让主题标题明显大于辅助时间，信息块之间留出空隙。',
        '不要全部标红提醒，只亮出真正紧急的那一枚标签！'
      ],
      explanation: {
        summary: '字号对比、成组留隙与单一高亮，让消息列表扫视效率翻倍。',
        dailyTip: '写群公告或活动接龙时，把关键日期单独拎成一行重点标注。',
        deepNote: '信息架构的首要任务不是“把东西全摆出来”，而是帮助大脑快速过滤。结合邻近性原则把时间、地点与正文归成独立卡片，同时将强调色控制在 1 处，能瞬间终结“全员红点等于没有重点”的焦虑。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'title_scale_ui',
            label: '标题字号',
            initialOptionId: 'flat_same_size',
            options: [
              { id: 'flat_same_size', label: '均等字号', isBest: false, feedback: '全是一般大，眼睛像掉进文字海里。' },
              { id: 'chaotic_mix_font', label: '花哨混排', isBest: false, feedback: '字形跳脱太杂，看着累也显不专业。' },
              { id: 'clear_hierarchy_ui', label: '主次阶梯', isBest: true, feedback: '标题稳稳领读，副标自然跟在下面！' }
            ]
          },
          {
            id: 'group_layout_ui',
            label: '信息分组',
            initialOptionId: 'wall_dense_list',
            options: [
              { id: 'wall_dense_list', label: '糊成一团', isBest: false, feedback: '段落挤没缝隙，找时间地点超费劲。' },
              { id: 'random_scatter_ui', label: '四处飘散', isBest: false, feedback: '对齐乱了套，眼球来回跳非常疲劳。' },
              { id: 'grouped_card_ui', label: '分卡留隙', isBest: true, feedback: '相关内容归成小卡，结构清清楚楚！' }
            ]
          },
          {
            id: 'accent_tag_ui',
            label: '提醒高亮',
            initialOptionId: 'all_red_alert',
            options: [
              { id: 'all_red_alert', label: '通篇标红', isBest: false, feedback: '处处都是警告，真正急事反被淹没。' },
              { id: 'no_contrast_gray', label: '全淡无主', isBest: false, feedback: '太素没有锚点，扫过容易错过关键。' },
              { id: 'single_focal_cta', label: '单点提亮', isBest: true, feedback: '只亮出关键操作按钮，一眼锁核心！' }
            ]
          }
        ]
      }
    },
    {
      id: 148,
      phase: 30,
      dimension: 'expression',
      title: '小图标极简提纯',
      bossName: '糊墨图标怪',
      bossTaunt: '羽毛纹理全塞进去，缩小糊成黑疙瘩！',
      taskPrompt: '选出缩到指甲盖仍清晰的飞燕图标',
      knowledgeTitle: '虚拟图标提纯师',
      badgeName: '像素剪影章',
      hints: [
        '好图标缩小看剪影，依然能靠关键特征一秒认出。',
        '保留翅弧与剪刀尾轮廓，删掉挤成一团的细碎羽毛。'
      ],
      explanation: {
        summary: '图标设计讲究减法提纯：留下最核心的剪影特征才能跨尺寸清晰。',
        dailyTip: '自制头像或徽章时，把预览缩到拇指大小看一眼，糊了就做减法。',
        deepNote: '在小尺寸（16px～32px）像素网格中，多余细节会因抗锯齿相互粘连变成噪点。极简提纯不是盲目删到只剩一点，而是抓住对象独一无二的辨识特征（如飞燕双翼弧线与分叉尾），达成高效率符号沟通。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          { id: 'feather_overkill', visualVariant: 'feather_overkill', title: '满屏细羽', isCorrect: false, feedback: '细线太多，一缩小立刻糊成黑灰团。' },
          { id: 'essence_clean_bird', visualVariant: 'essence_clean_bird', title: '极简神韵', isCorrect: true, feedback: '弧线干脆俐落，缩小十倍也认得出！' },
          { id: 'dot_lost_shape', visualVariant: 'dot_lost_shape', title: '删过头了', isCorrect: false, feedback: '只剩孤零小点，完全失去飞鸟语义。' },
          { id: 'broken_mess_lines', visualVariant: 'broken_mess_lines', title: '断线杂乱', isCorrect: false, feedback: '线条碎成乱麻，毫无识别与美感可言。' }
        ]
      }
    },
    {
      id: 149,
      phase: 30,
      dimension: 'color',
      title: '界面60-30-10法则',
      bossName: '满屏彩虹钮',
      bossTaunt: '所有按钮一样艳，看你敢不敢乱点！',
      taskPrompt: '调出大面积安静、小点缀鲜明的比例',
      knowledgeTitle: '虚拟UI配比官',
      badgeName: '三层配比章',
      hints: [
        '背景墙面推至 54%～68%，把舞台稳稳让给内容。',
        '次要容器收在 24%～36%，再把主操作按钮鲜度拉高！'
      ],
      explanation: {
        summary: '60%素底、30%柔和组件、10%鲜明按钮，让界面稳重又有行动感。',
        dailyTip: '做简历或个人作品集网页时，用大素底配一个主色按钮就很高级。',
        deepNote: '与室内空间同理，数字界面同样遵循 60-30-10 视觉能量分配。克制的背景面积保护阅读舒适度，次级中性块建立卡片边界，而仅占 10% 的高鲜度主色调则能精准引导点击，避免视觉噪音。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '主色背景', min: 25, max: 80, step: 1, initial: 32, unit: '%' },
          { id: 'subShare', label: '辅色容器', min: 10, max: 55, step: 1, initial: 45, unit: '%' },
          { id: 'accentVivid', label: '点缀鲜度', min: 15, max: 95, step: 1, initial: 22, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'mainShare', min: 54, max: 68, lowFeedback: '素底占比太小，页面拥挤又局促', highFeedback: '背景太满啦，留点空间给组件层次' },
            { controlId: 'subShare', min: 24, max: 36, lowFeedback: '辅色太弱，结构缺乏稳重承托', highFeedback: '辅色抢风头啦，收一点更清透' },
            { controlId: 'accentVivid', min: 62, max: 90, lowFeedback: '按钮太暗淡，一眼找不到主操作', highFeedback: '点缀艳过头啦，略微收敛更耐看' }
          ]
        },
        samplePassValues: { mainShare: 60, subShare: 30, accentVivid: 74 },
        sampleFailValues: { mainShare: 74, subShare: 18, accentVivid: 24 }
      }
    },
    {
      id: 150,
      phase: 30,
      dimension: 'daily',
      title: '手机桌面断舍离',
      bossName: '红点爆炸怪',
      bossTaunt: '桌面堆满无序图标，找软件像捉迷藏！',
      taskPrompt: '整理线槽、归位书架并留出桌面呼吸角',
      knowledgeTitle: '虚拟数字整理师',
      badgeName: '清净工作台章',
      hints: [
        '藏起杂乱线条，把高频工具立齐归类、减少视觉碎块。',
        '保留一角留白与小绿植，打开屏幕瞬间心平气和！'
      ],
      explanation: {
        summary: '数字空间也需断舍离：收线归类、留出空位，专注力立刻回归。',
        dailyTip: '把手机首屏精简到只放高频 App，其余按用途收进文件夹。',
        deepNote: '物理书桌与电脑/手机桌面共享同一套认知负荷规律。杂乱散落的入口和失控的通知线会持续偷走注意力。通过隐藏干扰、成组排列与保留留白角，就能打造既高效又令人愉悦的数字工作环境。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'cable_order',
            label: '线缆收纳',
            initialOptionId: 'tangle_wires',
            options: [
              { id: 'tangle_wires', label: '缠成乱麻', isBest: false, feedback: '桌面线头乱窜，看着就让人心烦。' },
              { id: 'half_clip_wire', label: '简单一捆', isBest: false, feedback: '整齐了些，但仍暴露在外略显杂碎。' },
              { id: 'hide_tray_neat', label: '理线槽隐藏', isBest: true, feedback: '把冗余线全收进暗槽，瞬间清爽！' }
            ]
          },
          {
            id: 'book_order',
            label: '文档归类',
            initialOptionId: 'pile_mess_docs',
            options: [
              { id: 'pile_mess_docs', label: '东倒西歪', isBest: false, feedback: '高低乱堆，找一本手册要翻半天。' },
              { id: 'flat_stack_docs', label: '平放成摞', isBest: false, feedback: '看似整齐，抽底层那本就会倒塌。' },
              { id: 'stand_row_neat', label: '立齐归档', isBest: true, feedback: '竖立排成清晰秩序，一秒精准抽取！' }
            ]
          },
          {
            id: 'desk_corner',
            label: '留白角落',
            initialOptionId: 'full_mess_items',
            options: [
              { id: 'full_mess_items', label: '塞满小物', isBest: false, feedback: '角落堆满零碎物件，毫无透气空间。' },
              { id: 'move_half_items', label: '移走一半', isBest: false, feedback: '腾出些许空位，但还差一点统一感。' },
              { id: 'tray_plant_clear', label: '托盘配绿植', isBest: true, feedback: '小物归盘点一抹绿，呼吸感满分！' }
            ]
          }
        ]
      }
    },

    // Phase 31 (151-155): 移动端留白与动效节奏
    {
      id: 151,
      phase: 31,
      dimension: 'expression',
      title: '卡片留白的呼吸',
      bossName: '挤爆边框怪',
      bossTaunt: '不留一丝白边，才能多塞十条广告！',
      taskPrompt: '选出最有呼吸感与精致感的包装版式',
      knowledgeTitle: '虚拟负空间策士',
      badgeName: '呼吸留白章',
      hints: [
        '大片素底托住核心文字与图形，反而显得分量更足。',
        '远离塞满横幅、粗重黑框和斜切杂块的窒息版面。'
      ],
      explanation: {
        summary: '留白是高级感放大器，把舞台让给主体，视线才愿意停留。',
        dailyTip: '排版海报或笔记封面时，先试着把外边距放大一倍看看变化。',
        deepNote: '负空间（Negative Space）不是浪费屏幕面积，而是帮助大脑区分元素边界、调节阅读呼吸节奏的主动设计。充足的内边距与外留白能让有限内容释放出远超堆砌版本的信任感与品牌格调。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          { id: 'rainbow_full_box', visualVariant: 'rainbow_full_box', title: '横条塞满', isCorrect: false, feedback: '满版色带贴着边框，看了喘不过气。' },
          { id: 'clean_breathe_box', visualVariant: 'clean_breathe_box', title: '留白清雅', isCorrect: true, feedback: '素纸衬出远山一印，高级感立刻上线！' },
          { id: 'gray_heavy_border', visualVariant: 'gray_heavy_border', title: '粗框压顶', isCorrect: false, feedback: '死黑厚框把空间压小，闷得像牢笼。' },
          { id: 'clash_diagonal_wrap', visualVariant: 'clash_diagonal_wrap', title: '斜切碎乱', isCorrect: false, feedback: '乱飞色块把视线拽散，完全没有焦点。' }
        ]
      }
    },
    {
      id: 152,
      phase: 31,
      dimension: 'color',
      title: '客服气泡暖意色温',
      bossName: '冰冷拒人怪',
      bossTaunt: '冷青机械回复，把烦恼冻成冰块！',
      taskPrompt: '调出温柔亲切、不刺眼的暖琥珀色',
      knowledgeTitle: '虚拟温度沟通师',
      badgeName: '暖语茶泡章',
      hints: [
        '向左拖动色温滑块进入 20°～48° 暖琥珀区间。',
        '把饱和度收在 44%～72%，亲切又不喧宾夺主。'
      ],
      explanation: {
        summary: '适中饱和度的暖琥珀色，能瞬间消解界面沟通的冰冷距离感。',
        dailyTip: '写感谢卡或活动提示牌时，优先选用柔和暖杏与米黄底色。',
        deepNote: '色彩直接参与情绪叙事：冰青色虽显得理性冷静，但在需要安抚与鼓励的服务场景中易显疏离；温润的暖橙琥珀能唤起陪伴感，而控制饱和度避免高亢燥热，则能让对话气泡更耐看、更体贴。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '冷暖色温', min: 15, max: 220, step: 1, initial: 196, unit: '°' },
          { id: 'saturation', label: '柔和雅度', min: 15, max: 95, step: 1, initial: 86, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 20, max: 48, lowFeedback: '偏红太急躁，往右一点更温柔', highFeedback: '还是冷冰冰，向左拉回暖琥珀区' },
            { controlId: 'saturation', min: 44, max: 72, lowFeedback: '略显苍白，再加一点暖意温度', highFeedback: '太艳刺眼啦，往左收柔和一些' }
          ]
        },
        samplePassValues: { hue: 34, saturation: 58 },
        sampleFailValues: { hue: 30, saturation: 92 }
      }
    },
    {
      id: 153,
      phase: 31,
      dimension: 'composition',
      title: '菜单三图标稳三角',
      bossName: '歪排工具栏',
      bossTaunt: '三个按钮排乱线，点哪颗全看运气！',
      taskPrompt: '点选最稳固舒展的第三枚焦点落点',
      knowledgeTitle: '虚拟平衡构图师',
      badgeName: '三点稳阵章',
      hints: [
        '避免贴边溢出或排成呆板直线，留出一圈干净边缘。',
        '让三枚元素围成稳稳三角形，视线会自然聚拢在中央！'
      ],
      explanation: {
        summary: '三点三角形是最安定的视觉阵型，外圈留白则像自带画框。',
        dailyTip: '摆设餐盘或设计页脚图标组时，试着营造高低三角呼吸感。',
        deepNote: '与圆盘摆盘一致，界面组件集群若挤在边缘会破坏画框完整性，若排成单调水平线则易显扁平。让三个视觉节点形成非对称或等腰三角呼应，既保证稳定重心，又让视线顺畅巡游三处信息。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          { id: 'edge_overflow_ui', label: '边缘溢出', xPercent: 85, yPercent: 22, isCorrect: false, feedback: '贴边太紧快掉出框，缺少安全边距。' },
          { id: 'flat_line_ui', label: '死板直线', xPercent: 50, yPercent: 72, isCorrect: false, feedback: '全排在底边一条线，显得呆板拥挤。' },
          { id: 'tri_apex_ui', label: '三角顶点', xPercent: 50, yPercent: 38, isCorrect: true, feedback: '三点聚成黄金三角，留白透气超稳！' },
          { id: 'bottom_pile_ui', label: '左下堆挤', xPercent: 24, yPercent: 68, isCorrect: false, feedback: '挤成一团分不清彼此，层次全塌掉了。' }
        ]
      }
    },
    {
      id: 154,
      phase: 31,
      dimension: 'expression',
      title: '数据看板一秒读峰',
      bossName: '乱线饼图怪',
      bossTaunt: '所有指标一样艳，看谁能找出最高！',
      taskPrompt: '重做汇报页：精炼文字、突出关键柱',
      knowledgeTitle: '虚拟数据叙事师',
      badgeName: '峰值灯塔章',
      hints: [
        '先删去冗长铺陈，用三行短要点说清结论。',
        '把普通柱子退回灰调，只给最高峰值披上清晰主色！'
      ],
      explanation: {
        summary: '好图表会自己讲结论：弱化陪衬、点亮峰值、配清爽米白底。',
        dailyTip: '做周报图表时，把非重点序列全部改成浅灰，结论一秒显现。',
        deepNote: '数据可视化的核心并非展示软件配色能力，而是加速洞察。利用“前注意加工”原理，当其余柱条退为低对比中性色、唯独关键数据保持明晰色彩对比时，人眼在 0.2 秒内即可锁定结论。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'slide_text_kpi',
            label: '结论提炼',
            initialOptionId: 'wall_data_copy',
            options: [
              { id: 'wall_data_copy', label: '堆满长句', isBest: false, feedback: '文字墙堵满左栏，听众根本没空读。' },
              { id: 'half_data_copy', label: '缩减一半', isBest: false, feedback: '好了些许，但缺乏利落的视觉锚点。' },
              { id: 'short_key_kpi', label: '三行核心点', isBest: true, feedback: '干脆利落，结论与图表彼此呼应！' }
            ]
          },
          {
            id: 'slide_chart_kpi',
            label: '图表对比',
            initialOptionId: 'rainbow_all_bar',
            options: [
              { id: 'rainbow_all_bar', label: '彩虹乱涂', isBest: false, feedback: '红黄蓝绿齐上阵，反而找不到重点。' },
              { id: 'plain_flat_bar', label: '全灰无焦点', isBest: false, feedback: '整洁却平淡，看不出要强调哪一项。' },
              { id: 'focus_peak_bar', label: '单柱点亮', isBest: true, feedback: '灰衬一抹青绿峰值，汇报一击命中！' }
            ]
          },
          {
            id: 'slide_bg_kpi',
            label: '页面底调',
            initialOptionId: 'busy_neon_bg',
            options: [
              { id: 'busy_neon_bg', label: '深紫炫彩', isBest: false, feedback: '背景光效刺眼，投影后字迹容易发糊。' },
              { id: 'cold_gray_bg', label: '冷硬灰底', isBest: false, feedback: '勉强能读，但氛围略显冰冷生硬。' },
              { id: 'clean_warm_bg', label: '温润留白', isBest: true, feedback: '干净透气，无论大屏小屏都超耐看！' }
            ]
          }
        ]
      }
    },
    {
      id: 155,
      phase: 31,
      dimension: 'daily',
      title: '品牌三色延展手册',
      bossName: '撞色皮肤怪',
      bossTaunt: '换套皮肤涂满五色，亮瞎用户才叫新！',
      taskPrompt: '选出克制和谐、不超过三色的视觉方案',
      knowledgeTitle: '虚拟品牌配色官',
      badgeName: '三色系带章',
      hints: [
        '挑一套浅中性色打底、一主色承接、一点缀色提神的方案。',
        '避开五彩乱堆、死灰无神和刺眼红绿强撞的组合。'
      ],
      explanation: {
        summary: '品牌延展和日常穿搭同源：守住三色上限，跨物料才显统一。',
        dailyTip: '布置ppt模板或手账配色时，事先定好底色+主色+点缀色。',
        deepNote: '过多品牌色会稀释记忆点并提高跨部门协作成本。用高明度中性色兜底、低饱和主色建立气质、小面积暖色作为呼应点缀，无论印在名片、手提袋还是界面卡片上都能浑然一体。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          { id: 'rainbow_brand', visualVariant: 'rainbow_brand', title: '五彩乱涂', isCorrect: false, feedback: '五色齐鸣没有主次，识别度大幅稀释。' },
          { id: 'clean_brand_three', visualVariant: 'clean_brand_three', title: '三色呼应', isCorrect: true, feedback: '米白雾蓝配暖棕点缀，高级又耐记！' },
          { id: 'gray_dead_brand', visualVariant: 'gray_dead_brand', title: '一片沉灰', isCorrect: false, feedback: '缺乏明暗对比，整体显得没精神气。' },
          { id: 'clash_red_green', visualVariant: 'clash_red_green', title: '刺眼强撞', isCorrect: false, feedback: '高饱和互掐，久看极易让人眼酸。' }
        ]
      }
    },

    // Phase 32 (156-160): 无障碍读图与跨屏系统
    {
      id: 156,
      phase: 32,
      dimension: 'color',
      title: '长辈模式大字对比',
      bossName: '浅灰盲读怪',
      bossTaunt: '优雅浅灰配白底，眯起眼睛才看得见！',
      taskPrompt: '拉开文字与底色亮度差，守护无障碍阅读',
      knowledgeTitle: '虚拟适老色彩师',
      badgeName: '无碍高反章',
      hints: [
        '先压低底色明度到 12%～26%，稳住画面沉静底盘。',
        '文字明度抬到 88%～98%，确保明度差拉满 64% 以上！'
      ],
      explanation: {
        summary: '设计里的温柔善意，就是不让弱视与长辈费力猜测灰字。',
        dailyTip: '把作品截图转成黑白检查一遍，若文字模糊就立刻拉大对比。',
        deepNote: '过度追求“极简浅灰美学”往往牺牲真实可用性。对于适老产品、医院标牌与公共导视而言，满足 WCAG AAA 级别的亮度对比度不是美学妥协，而是让每个人平等获取信息的基石。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '底色明度', min: 8, max: 85, step: 1, initial: 60, unit: '%' },
          { id: 'textLightness', label: '文字明度', min: 15, max: 98, step: 1, initial: 74, unit: '%' },
          { id: 'guideHue', label: '提示色相', min: 0, max: 360, step: 1, initial: 24, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 12, max: 26, lowFeedback: '底色压得过黑，微抬一点更温和', highFeedback: '底色还是太浅，字容易融进背景里' },
            { controlId: 'textLightness', min: 88, max: 98, lowFeedback: '字还不够明晰，再提亮一些！', highFeedback: '已达最清晰亮度啦' }
          ],
          minDiff: { higherId: 'textLightness', lowerId: 'bgLightness', minDelta: 64, failFeedback: '适老模式明度差须拉开 64% 以上！' }
        },
        samplePassValues: { bgLightness: 18, textLightness: 94, guideHue: 28 },
        sampleFailValues: { bgLightness: 72, textLightness: 84, guideHue: 24 }
      }
    },
    {
      id: 157,
      phase: 32,
      dimension: 'composition',
      title: '缩略图取景防裁切',
      bossName: '断头封面怪',
      bossTaunt: '主体贴边放，换个屏幕就削掉半张脸！',
      taskPrompt: '把视觉重心稳放框景中心安全区',
      knowledgeTitle: '虚拟跨屏取景师',
      badgeName: '画窗安全章',
      hints: [
        '远离会被不同比例裁切的墙边与角落杂物。',
        '让焦点稳落窗框中央安全区，方图横图都能完整入画！'
      ],
      explanation: {
        summary: '用前景拱窗框住核心安全区，跨屏裁切时依然稳稳留住主角。',
        dailyTip: '拍社交媒体封面时，把重要元素都收在画面中央六成范围里。',
        deepNote: '同一张内容图常需同时适配 16:9 横屏、4:3 卡片与 1:1 缩略图。运用框景思维把核心视觉锚点锁定在中心安全框内，既强化近中远景层次，又从根本上避免关键信息被裁头截尾。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          { id: 'dark_wall_clip', label: '实墙遮挡', xPercent: 16, yPercent: 52, isCorrect: false, feedback: '落在框外暗墙区，小图根本看不到。' },
          { id: 'safe_center_frame', label: '框景中心', xPercent: 50, yPercent: 46, isCorrect: true, feedback: '稳锁安全框正中，怎么裁切都漂亮！' },
          { id: 'edge_corner_cut', label: '右下贴角', xPercent: 84, yPercent: 74, isCorrect: false, feedback: '角落太靠边，方形封面直接切出画。' },
          { id: 'top_bar_split', label: '偏高逼仄', xPercent: 70, yPercent: 32, isCorrect: false, feedback: '靠框梁太近，显得压抑且容易被遮。' }
        ]
      }
    },
    {
      id: 158,
      phase: 32,
      dimension: 'daily',
      title: '暗黑模式柔光层次',
      bossName: '纯黑死白怪',
      bossTaunt: '一片死白配刺眼冷光，关灯刷屏真酸爽！',
      taskPrompt: '调出有环境、任务与氛围的三层暗场光',
      knowledgeTitle: '虚拟暗场光影师',
      badgeName: '柔夜三光章',
      hints: [
        '告别惨白顶光与全黑无光，用暖柔底光铺出层次。',
        '叠加局部功能暖光与画墙氛围晕，暗场也能舒适有温度！'
      ],
      explanation: {
        summary: '好的暗黑体验像三层暖光客厅：柔和打底、精准聚焦、微微晕染。',
        dailyTip: '夜晚睡前刷手机，记得顺手打开旁边一盏小暖灯减少光比差。',
        deepNote: '许多人误以为暗黑模式就是“纯黑底+纯白字”，其实过高明暗反差会在暗室造成散光重影。借鉴室内三层照明哲学：以微暖灰黑打底、局部柔光突出当前任务、角落微光点缀层级，护眼又高级。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'ambient_dark',
            label: '底光层次',
            initialOptionId: 'harsh_cold_white',
            options: [
              { id: 'harsh_cold_white', label: '惨白强光', isBest: false, feedback: '整屏刺眼惨白，深夜注视非常疲惫。' },
              { id: 'off_dim_black', label: '全黑闷死', isBest: false, feedback: '压得太死黑，界面层次全粘在一起。' },
              { id: 'warm_soft_base', label: '柔和暖灰底', isBest: true, feedback: '柔暗托底不刺眼，空间一下静下来！' }
            ]
          },
          {
            id: 'task_dark',
            label: '阅读光池',
            initialOptionId: 'none_task_off',
            options: [
              { id: 'none_task_off', label: '毫无焦点', isBest: false, feedback: '阅读区暗沉沉，眼睛得使劲去认字。' },
              { id: 'glare_cold_beam', label: '刺眼冷光', isBest: false, feedback: '冷白强光晃眼，与暗底冲突生硬。' },
              { id: 'warm_lamp_pool', label: '柔暖聚焦', isBest: true, feedback: '温柔光池托住文字，久读也安心！' }
            ]
          },
          {
            id: 'accent_dark',
            label: '氛围晕染',
            initialOptionId: 'none_mood_off',
            options: [
              { id: 'none_mood_off', label: '死寂无晕', isBest: false, feedback: '边角一片呆板，缺少空间呼吸温度。' },
              { id: 'neon_purple_disco', label: '炫紫霓虹', isBest: false, feedback: '高饱和炫彩太吵，瞬间破坏静谧感。' },
              { id: 'warm_wash_art', label: '微暖洗墙', isBest: true, feedback: '一缕温润高光点睛，层次质感拉满！' }
            ]
          }
        ]
      }
    },
    {
      id: 159,
      phase: 32,
      dimension: 'expression',
      title: '跨屏徽标清晰度',
      bossName: '细丝断线怪',
      bossTaunt: '画上百条细绒丝，大屏看才显我能耐！',
      taskPrompt: '选出大屏精致、小屏利落的极简徽标',
      knowledgeTitle: '虚拟跨屏符号师',
      badgeName: '灵燕双屏章',
      hints: [
        '真正耐看的徽标，放大不空洞、缩小不粘连。',
        '找到轮廓流畅、留白匀称的那只剪影飞燕。'
      ],
      explanation: {
        summary: '响应式标志只留核心几何曲线，无论手表还是巨幕都锐利。',
        dailyTip: '设计团队徽章或群头像时，优先挑粗细匀称的简洁轮廓图形。',
        deepNote: '跨屏时代要求品牌符号具备强伸缩性：过于细密的装饰线条在移动端和低分辨率屏上极易断线或糊墨；只有依托精准弧线与负空间切割的极简造型，才能跨越尺寸差异持续传递鲜明神韵。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          { id: 'feather_dense_err', visualVariant: 'feather_dense_err', title: '繁密绒羽', isCorrect: false, feedback: '羽毛细节太碎，手表屏直接糊一片。' },
          { id: 'essence_scale_bird', visualVariant: 'essence_scale_bird', title: '弧线飞燕', isCorrect: true, feedback: '一笔定神韵，跨遍所有屏幕都清晰！' },
          { id: 'dot_too_tiny', visualVariant: 'dot_too_tiny', title: '残缺小点', isCorrect: false, feedback: '简化丢掉关键特征，完全不知是啥。' },
          { id: 'broken_crack_bird', visualVariant: 'broken_crack_bird', title: '断裂乱线', isCorrect: false, feedback: '线条杂乱交叉，失去统一视觉重心。' }
        ]
      }
    },
    {
      id: 160,
      phase: 32,
      dimension: 'expression',
      title: '双语数字海报排版',
      bossName: '混排撞字怪',
      bossTaunt: '中英文一样粗一样挤，谁都别想读顺！',
      taskPrompt: '拉开主次阶梯，给双语海报排出呼吸感',
      knowledgeTitle: '虚拟双语排版师',
      badgeName: '双语秩序章',
      hints: [
        '让中文主标题大而稳，英文副标自然缩小作为陪衬。',
        '信息分组排成卡片，只留一个醒目颜色引导视线！'
      ],
      explanation: {
        summary: '双语排版重在分清主次：主语言领读、辅语言降阶、成组留隙。',
        dailyTip: '做双语PPT封面时，把英文副标题字号缩到中文的一半以下。',
        deepNote: '双语信息的常见通病是把两种文字做成等高粗体并列，导致视觉双焦点互相干扰。建立清晰的字号阶梯、遵循邻近性原则分组，并克制强调色用量，就能让国际感与可读性兼得。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'bilingual_scale',
            label: '双语字阶',
            initialOptionId: 'flat_equal_bi',
            options: [
              { id: 'flat_equal_bi', label: '等高挤排', isBest: false, feedback: '中英字一样大，眼睛不知道先读谁。' },
              { id: 'chaotic_fonts_bi', label: '乱混花体', isBest: false, feedback: '字体性格打架，国际感瞬间变廉价。' },
              { id: 'clear_hierarchy_bi', label: '主大副小', isBest: true, feedback: '主次清晰阶梯分明，阅读节奏舒服！' }
            ]
          },
          {
            id: 'bilingual_group',
            label: '板块归类',
            initialOptionId: 'wall_mixed_bi',
            options: [
              { id: 'wall_mixed_bi', label: '密排成墙', isBest: false, feedback: '长短混杂糊成块，扫一眼完全犯晕。' },
              { id: 'scatter_bi_text', label: '斜飞乱落', isBest: false, feedback: '失掉隐形对齐线，信息查找像解谜。' },
              { id: 'grouped_card_bi', label: '对齐成卡', isBest: true, feedback: '中英成组有间隔，清晰度直接起飞！' }
            ]
          },
          {
            id: 'bilingual_accent',
            label: '视觉重点',
            initialOptionId: 'all_red_bi',
            options: [
              { id: 'all_red_bi', label: '全行标红', isBest: false, feedback: '红成一片没轻重，核心日期反看不清。' },
              { id: 'no_contrast_bi', label: '整体浅灰', isBest: false, feedback: '对比太弱，远看像一张没印完的纸。' },
              { id: 'single_focal_bi', label: '单点亮标', isBest: true, feedback: '只点亮核心入口，一眼抓住重点！' }
            ]
          }
        ]
      }
    },

    // ==================== 第九章：公共艺术与城市美学 (161-180, phase 33-36) ====================
    // Phase 33 (161-165): 导视秩序与步行尺度
    {
      id: 161,
      phase: 33,
      dimension: 'color',
      title: '换乘通道三秒辨向',
      bossName: '迷雾站牌怪',
      bossTaunt: '早高峰赶路？看清我这灰牌算你厉害！',
      taskPrompt: '拉开地铁换乘牌的底字明度差',
      knowledgeTitle: '虚拟城市导视官',
      badgeName: '明晰路标章',
      hints: [
        '灯箱底色压暗至 10%～22%，降低通道反光干扰。',
        '文字明度提至 86%～98%，保证奔跑中也能三秒识路！'
      ],
      explanation: {
        summary: '高对比公共导视不是炫技，而是对匆忙路人最体贴的秩序守护。',
        dailyTip: '布置展会指示或小区告示牌时，深底白字最抗反光也最远可见。',
        deepNote: '地下交通枢纽光照复杂且人流移动迅速，低对比牌面会造成犹豫与拥堵。把底色明度牢牢压暗、文字明度大幅抬高，辅以清晰的线路导视色相条，才能让人群在 10 米外瞬间分流。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '牌底明度', min: 8, max: 85, step: 1, initial: 52, unit: '%' },
          { id: 'textLightness', label: '箭头明度', min: 15, max: 98, step: 1, initial: 66, unit: '%' },
          { id: 'guideHue', label: '线路色相', min: 0, max: 360, step: 1, initial: 215, unit: '°' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'bgLightness', min: 10, max: 22, lowFeedback: '再抬一丢丢，保留质感不死黑', highFeedback: '灯箱底偏亮啦，压暗才更聚光' },
            { controlId: 'textLightness', min: 86, max: 98, lowFeedback: '箭头文字不够亮，远看容易模糊', highFeedback: '已达最醒目亮度区间' }
          ],
          minDiff: { higherId: 'textLightness', lowerId: 'bgLightness', minDelta: 65, failFeedback: '换乘牌明度差须拉开 65% 以上！' }
        },
        samplePassValues: { bgLightness: 14, textLightness: 92, guideHue: 152 },
        sampleFailValues: { bgLightness: 44, textLightness: 60, guideHue: 215 }
      }
    },
    {
      id: 162,
      phase: 33,
      dimension: 'composition',
      title: '广场雕塑视觉配重',
      bossName: '偏沉铁块怪',
      bossTaunt: '全堆左边压歪广场，看着才够震撼！',
      taskPrompt: '放置暖色小亭配重，找回广场平衡',
      knowledgeTitle: '虚拟广场构景师',
      badgeName: '城市天平章',
      hints: [
        '左侧大树体量大、视觉重，右边需要轻巧的暖色呼应。',
        '把小亭移到右侧约三分之二处，像跷跷板一样放平！'
      ],
      explanation: {
        summary: '城市广场用非对称配重：体量小但色彩暖的元素能稳托大树。',
        dailyTip: '拍建筑与树木合影时，让人物站在另一侧三分点做视觉平衡。',
        deepNote: '公共空间中若把大型构筑物与高大乔木全挤在一侧，会让人产生倾覆不安感。利用杠杆原理，在较远力臂（约 2/3 处）安放高明度暖色小品，便能以小博大达成生动优雅的动态均衡。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          { id: 'left_crowd_park', label: '树下扎堆', xPercent: 22, yPercent: 64, isCorrect: false, feedback: '全压在大树一侧，广场整张都歪啦。' },
          { id: 'trunk_collision', label: '紧贴树干', xPercent: 46, yPercent: 54, isCorrect: false, feedback: '和主树粘太近，右侧空荡没托住。' },
          { id: 'right_counterweight', label: '右侧压秤', xPercent: 70, yPercent: 58, isCorrect: true, feedback: '暖亭轻托右侧，视觉天平刚好平衡！' },
          { id: 'edge_falling_park', label: '边沿险坠', xPercent: 92, yPercent: 60, isCorrect: false, feedback: '太靠画外边缘，看着像快滑出去了。' }
        ]
      }
    },
    {
      id: 163,
      phase: 33,
      dimension: 'daily',
      title: '便利店门头降温术',
      bossName: '荧光灯箱怪',
      bossTaunt: '红黄蓝大字闪不停，一条街我最吵！',
      taskPrompt: '统一店招、柔化墙色并添街角绿意',
      knowledgeTitle: '虚拟街景更新师',
      badgeName: '清雅门檐章',
      hints: [
        '收掉红黄蓝刺眼拼贴店招，改用克制统一的暖底匾额。',
        '脏灰墙面换成温润米砖，再添木长椅和绿植让人歇脚！'
      ],
      explanation: {
        summary: '好街角不靠吼叫抢眼：统一店招、柔和墙面与绿植座椅更留客。',
        dailyTip: '观察让你忍不住走进去的小店，多半拥有干净克制的招牌留白。',
        deepNote: '城市视觉污染常源于商户间无休止的“色彩军备竞赛”。当每一家店都用最高饱和度争夺视线时，结果是整条街噪音失控。统一招牌底板、回归温润材质与补足步行绿植，能让商业活力与体面共存。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'sign_style_shop',
            label: '招牌秩序',
            initialOptionId: 'loud_chaos_sign',
            options: [
              { id: 'loud_chaos_sign', label: '三色乱拼', isBest: false, feedback: '红黄蓝互相打架，路人看了直捂眼。' },
              { id: 'plain_gray_sign', label: '冷灰平牌', isBest: false, feedback: '安静不少，但缺乏温度与亲和力。' },
              { id: 'unify_warm_sign', label: '暖木统一', isBest: true, feedback: '清爽雅致！不用大吼反而更显品质。' }
            ]
          },
          {
            id: 'wall_tone_shop',
            label: '墙面材质',
            initialOptionId: 'dirty_old_wall',
            options: [
              { id: 'dirty_old_wall', label: '斑驳脏灰', isBest: false, feedback: '显旧发闷，路过让人不想多停留。' },
              { id: 'bright_white_wall', label: '惨白反光', isBest: false, feedback: '晴天刺眼晃目，缺乏街巷亲切感。' },
              { id: 'warm_cream_wall', label: '温润米墙', isBest: true, feedback: '柔和米白映出暖光，自带治愈氛围！' }
            ]
          },
          {
            id: 'green_seat_shop',
            label: '街角休憩',
            initialOptionId: 'none_mess_curb',
            options: [
              { id: 'none_mess_curb', label: '杂箱堆角', isBest: false, feedback: '箱子挡住人行道，毫无社区温度。' },
              { id: 'pot_small_curb', label: '零星小盆', isBest: false, feedback: '多了一点绿，但还是留不住行人。' },
              { id: 'bench_lush_corner', label: '绿植木椅', isBest: true, feedback: '买杯热饮坐一会儿，街角立刻活了！' }
            ]
          }
        ]
      }
    },
    {
      id: 164,
      phase: 33,
      dimension: 'composition',
      title: '地下连廊视线牵引',
      bossName: '盲墙压顶怪',
      bossTaunt: '眼前一堵死墙，走着走着就迷路！',
      taskPrompt: '选出能消除地下压抑感的汇聚透视',
      knowledgeTitle: '虚拟空间引路人',
      badgeName: '光廊透视章',
      hints: [
        '找到两侧墙地面向远处暖光汇聚的那一张图。',
        '透视延长线能拉长视觉空间，有效缓解地下封闭感！'
      ],
      explanation: {
        summary: '透视汇聚线配合尽头亮光，能让封闭连廊变得通透好走。',
        dailyTip: '拍地铁通道或骑楼长廊时，站正中放低镜头，纵深感倍增。',
        deepNote: '无窗地下空间容易让人迷失方向并产生幽闭感。通过灯带、铺装缝隙与护栏形成指向出口的汇聚线，再在灭点处设置温暖高亮视觉锚点，即可潜移默化消除心理压迫、提升疏散效率。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          { id: 'wall_blind_end', visualVariant: 'wall_blind_end', title: '死墙堵路', isCorrect: false, feedback: '视线立刻撞板，地下压抑感拉满。' },
          { id: 'converg_warm_exit', visualVariant: 'converg_warm_exit', title: '汇聚向光', isCorrect: true, feedback: '线条一路引向出口暖光，安心又开阔！' },
          { id: 'tilt_dizzy_hall', visualVariant: 'tilt_dizzy_hall', title: '倾斜错位', isCorrect: false, feedback: '地平线歪斜让人发晕，方向感全乱。' },
          { id: 'pole_cut_hall', visualVariant: 'pole_cut_hall', title: '立柱乱挡', isCorrect: false, feedback: '柱子和杂线横切视线，走起来心慌。' }
        ]
      }
    },
    {
      id: 165,
      phase: 33,
      dimension: 'color',
      title: '历史街区墙面柔灰',
      bossName: '艳漆破坏怪',
      bossTaunt: '老砖墙刷成荧光蓝，拍照才够炫！',
      taskPrompt: '调出融于岁月的低饱和建筑柔灰调',
      knowledgeTitle: '虚拟风貌调色官',
      badgeName: '青砖雾色章',
      hints: [
        '降低饱和度至 14%～38%，让外墙褪去刺眼塑料感。',
        '明度保持 50%～70%，像风吹雨润后的温厚石砖。'
      ],
      explanation: {
        summary: '城市历史街区偏爱低饱和柔灰，既包容新旧又耐四季阳光。',
        dailyTip: '家里刷墙选色卡时，把最中意的那块往更灰、更浅退一档最稳。',
        deepNote: '户外建筑色在大晴天下会因强烈漫反射显得比色卡更艳、更亮。历史街区更新常取“莫兰迪式低饱和灰调”，不仅保护古建肌理的叙事连贯性，还能让行人的衣着与绿植自然成为流动主角。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '立面色相', min: 10, max: 240, step: 1, initial: 185, unit: '°' },
          { id: 'saturation', label: '墙漆纯度', min: 8, max: 95, step: 1, initial: 76, unit: '%' },
          { id: 'lightness', label: '墙漆明度', min: 25, max: 86, step: 1, initial: 42, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 24, max: 190, lowFeedback: '偏太红燥，往温润石青或土赭靠拢', highFeedback: '太冷啦，回一点暖意更有历史感' },
            { controlId: 'saturation', min: 14, max: 38, lowFeedback: '近乎无色，留一点点温润倾向', highFeedback: '漆色太艳抢眼啦，多掺点灰！' },
            { controlId: 'lightness', min: 50, max: 70, lowFeedback: '略暗压抑，提亮加点晴日透气感', highFeedback: '户外偏刺眼，压低一点更耐晒' }
          ]
        },
        samplePassValues: { hue: 162, saturation: 24, lightness: 60 },
        sampleFailValues: { hue: 205, saturation: 82, lightness: 36 }
      }
    },

    // Phase 34 (166-170): 街角更新与材质记忆
    {
      id: 166,
      phase: 34,
      dimension: 'daily',
      title: '老巷转角口袋花园',
      bossName: '违停杂物怪',
      bossTaunt: '灰墙角正好堆破纸箱，谁要坐这里！',
      taskPrompt: '翻新巷角：雅致店招、暖砖墙与绿意长椅',
      knowledgeTitle: '虚拟微更新规划师',
      badgeName: '口袋春意章',
      hints: [
        '招牌克制统一、墙面换成柔暖色调，消除破败冷漠感。',
        '清走杂物并摆上木长椅与浓密绿植，小角落立刻变客厅！'
      ],
      explanation: {
        summary: '微更新不必大拆大建，一面暖墙、一把木椅就能唤醒整条老巷。',
        dailyTip: '改造阳台或玄关角时，先清杂物再添一盆有体量的常绿植物。',
        deepNote: '城市针灸（Urban Acupuncture）理论指出，小尺度、低成本、贴近日常步行的街角节点改造往往产生最持久的社区凝聚力。整洁边界与可坐下来的木质座椅，会邀请邻里自发停留与交流。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'lane_sign',
            label: '导牌统合',
            initialOptionId: 'loud_mess_lane',
            options: [
              { id: 'loud_mess_lane', label: '花哨乱贴', isBest: false, feedback: '满墙小广告与横幅互相撕扯视觉。' },
              { id: 'plain_small_lane', label: '平庸灰牌', isBest: false, feedback: '勉强整齐，但少了几分巷子韵味。' },
              { id: 'clean_warm_lane', label: '雅致统一牌', isBest: true, feedback: '温润克制，老巷气质一下子端庄起来！' }
            ]
          },
          {
            id: 'lane_wall',
            label: '巷墙底色',
            initialOptionId: 'gray_dirty_lane',
            options: [
              { id: 'gray_dirty_lane', label: '污渍灰墙', isBest: false, feedback: '灰暗显冷清，傍晚经过总想快步走。' },
              { id: 'white_glare_lane', label: '刺眼亮白', isBest: false, feedback: '和周边老屋太割裂，显得突兀生硬。' },
              { id: 'warm_brick_lane', label: '温润米砖', isBest: true, feedback: '温柔托住阳光和树影，舒服又耐旧！' }
            ]
          },
          {
            id: 'lane_green',
            label: '角落生机',
            initialOptionId: 'mess_none_lane',
            options: [
              { id: 'mess_none_lane', label: '杂物挡角', isBest: false, feedback: '角落堆满废箱，好空间彻底浪费了。' },
              { id: 'pot_tiny_lane', label: '单盆点缀', isBest: false, feedback: '聊胜于无，仍缺让人喘口气的座位。' },
              { id: 'bench_cafe_lane', label: '绿荫长椅', isBest: true, feedback: '口袋花园上线，邻里终于有了落脚处！' }
            ]
          }
        ]
      }
    },
    {
      id: 167,
      phase: 34,
      dimension: 'expression',
      title: '地铁文创墙克制感',
      bossName: '贴满广告怪',
      bossTaunt: '白墙空着多浪费，塞满促销贴纸！',
      taskPrompt: '选出最有东方呼吸感的文化展面',
      knowledgeTitle: '虚拟公域策展官',
      badgeName: '雅墙留韵章',
      hints: [
        '让素净背景托起简洁主题与一抹山意，行色匆匆也舒心。',
        '拒绝花条横幅、死沉黑框和斜切色块带来的视觉躁动。'
      ],
      explanation: {
        summary: '通勤空间里的文化墙越克制留白，越能安抚赶路人的焦虑。',
        dailyTip: '家里客厅背景墙宁可留白一半，也别挂满大小不一的装饰品。',
        deepNote: '现代人每天都在承受海量信息轰炸。在公共文化展面中主动践行“少即是多”，用大比例安静底面承接精准的主题符号与一枚小小色印，能在喧嚣地铁站里为行人辟出一秒视觉绿洲。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          { id: 'rainbow_promo_wall', visualVariant: 'rainbow_promo_wall', title: '促销填满', isCorrect: false, feedback: '满屏花哨条幅，路人扫过更加烦躁。' },
          { id: 'clean_zen_wall', visualVariant: 'clean_zen_wall', title: '素墙远山', isCorrect: true, feedback: '大片呼吸留白，赶路瞬间也被治愈！' },
          { id: 'gray_box_wall', visualVariant: 'gray_box_wall', title: '重框闭塞', isCorrect: false, feedback: '厚重深灰框压迫感强，空间显闷小。' },
          { id: 'clash_slant_wall', visualVariant: 'clash_slant_wall', title: '斜条割裂', isCorrect: false, feedback: '乱斜色块拉散注意力，看不出主题。' }
        ]
      }
    },
    {
      id: 168,
      phase: 34,
      dimension: 'composition',
      title: '骑楼拱廊框老槐树',
      bossName: '柱挡视线怪',
      bossTaunt: '大柱子挡中间，看你往哪儿拍古树！',
      taskPrompt: '把暖灯焦点放进拱窗框景黄金位',
      knowledgeTitle: '虚拟街巷框景师',
      badgeName: '拱廊借景章',
      hints: [
        '借拱形门框作天然画框，过滤掉两侧杂乱干扰。',
        '把主角稳放拱窗中心偏上，呈现近、中、远三重层次！'
      ],
      explanation: {
        summary: '骑楼拱门是天然取景框，把古树远亭包进去瞬间如诗如画。',
        dailyTip: '逛老街或校园时多回头看门洞与走廊，顺着框景能拍出大片。',
        deepNote: '前景遮挡不是缺陷，合理运用便成“框景”。暗色拱框既在明暗对比上托出窗外明亮景观，又收束游离视线，把原本平淡的日常街景提炼为有起承转合的空间画卷。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          { id: 'blocked_brick_side', label: '暗墙挡景', xPercent: 16, yPercent: 52, isCorrect: false, feedback: '撞在砖墙阴影里，窗外美景全不见。' },
          { id: 'arch_center_poem', label: '拱窗正中', xPercent: 50, yPercent: 46, isCorrect: true, feedback: '近框中竹远山一气呵成，绝美框景！' },
          { id: 'bottom_sill_mess', label: '窗角杂边', xPercent: 84, yPercent: 74, isCorrect: false, feedback: '太偏右下角落，破坏拱门对称呼吸。' },
          { id: 'upper_pillar_hit', label: '柱沿斜切', xPercent: 70, yPercent: 32, isCorrect: false, feedback: '紧贴框缘易被切边，画面显得局促。' }
        ]
      }
    },
    {
      id: 169,
      phase: 34,
      dimension: 'expression',
      title: '儿童公园座椅亲和',
      bossName: '锐角冷铁怪',
      bossTaunt: '到处焊成尖铁角，碰疼算他倒霉！',
      taskPrompt: '选出适合亲子游园的温柔导视轮廓',
      knowledgeTitle: '虚拟友好造物师',
      badgeName: '圆角童趣章',
      hints: [
        '户外公共设施要同时照顾安全感与视觉亲和力。',
        '圆润曲线轮廓不仅防磕碰，也让空间情绪变得软萌。'
      ],
      explanation: {
        summary: '圆润弧线既守护儿童身体安全，又在心理上释放温暖欢迎信号。',
        dailyTip: '家里有小孩或长辈时，茶几与收纳箱优选倒圆角温润设计。',
        deepNote: '形状心理学与工业人体工学在此交汇：尖锐折角不仅在物理上容易造成刮擦磕碰，在视觉上也触发潜意识回避；而圆润有机形态让人本能放松，鼓励亲子停留、触摸与互动。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          { id: 'sharp_iron_park', visualVariant: 'sharp_iron_park', title: '尖刺铁锋', isCorrect: false, feedback: '尖锐折角看着就危险，完全不友好。' },
          { id: 'round_soft_park', visualVariant: 'round_soft_park', title: '圆弧云朵', isCorrect: true, feedback: '柔滑圆角包容又可爱，满满安全感！' },
          { id: 'square_cold_park', visualVariant: 'square_cold_park', title: '方正硬块', isCorrect: false, feedback: '规整却冷漠，像办公大楼里的标牌。' },
          { id: 'triangle_warn_park', visualVariant: 'triangle_warn_park', title: '三角警示', isCorrect: false, feedback: '像施工提醒牌，会吓走玩耍的小朋友。' }
        ]
      }
    },
    {
      id: 170,
      phase: 34,
      dimension: 'daily',
      title: '候车亭材质金配比',
      bossName: '喧闹贴膜怪',
      bossTaunt: '玻璃柱子全贴满，等车不许看风景！',
      taskPrompt: '调出大面积清透、小面积提神的配比',
      knowledgeTitle: '虚拟街具配色官',
      badgeName: '亭廊雅比章',
      hints: [
        '主色玻璃与石墙占 54%～68%，保持视野通透轻盈。',
        '辅色金属架构约 24%～36%，鲜明点缀只留给站牌提示！'
      ],
      explanation: {
        summary: '候车亭以素色通透为主体，只让少量高鲜度点缀承担寻路指引。',
        dailyTip: '布置小户型阳台或玄关时，也可以用 60-30-10 让空间显大。',
        deepNote: '公共街具应当“融入街景而非侵占街景”。大比例素净背景维持城市视线通透，中等比例沉稳架构呼应路面肌理，仅用一成鲜明色彩标识线路信息，实现秩序感与功能效率的平衡。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '通透主色', min: 25, max: 80, step: 1, initial: 36, unit: '%' },
          { id: 'subShare', label: '框架辅色', min: 10, max: 55, step: 1, initial: 44, unit: '%' },
          { id: 'accentVivid', label: '站标鲜度', min: 15, max: 95, step: 1, initial: 28, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'mainShare', min: 54, max: 68, lowFeedback: '通透背景太少，亭子显得压抑沉重', highFeedback: '背景偏大，缺乏稳固的框架衔接' },
            { controlId: 'subShare', min: 24, max: 36, lowFeedback: '框架太单薄，整体缺少视觉依托', highFeedback: '辅色太满抢戏，视野有点被挡住' },
            { controlId: 'accentVivid', min: 60, max: 88, lowFeedback: '站标不够鲜明，公交车快开过啦', highFeedback: '点缀过艳刺眼，稍微收敛更体面' }
          ]
        },
        samplePassValues: { mainShare: 62, subShare: 28, accentVivid: 72 },
        sampleFailValues: { mainShare: 40, subShare: 48, accentVivid: 30 }
      }
    },

    // Phase 35 (171-175): 夜间光景与公园借景
    {
      id: 171,
      phase: 35,
      dimension: 'daily',
      title: '古城夜游温和洗墙',
      bossName: '射灯爆闪怪',
      bossTaunt: '七彩射灯晃古楼，越亮越花才热闹！',
      taskPrompt: '重排三层夜景照明，还原温柔古建韵味',
      knowledgeTitle: '虚拟夜景造境师',
      badgeName: '暮墙暖辉章',
      hints: [
        '摒弃惨白强光与炫紫彩灯，改用温柔低照度暖光打底。',
        '局部功能光保障步行安全，洗墙暖晕衬出飞檐肌理！'
      ],
      explanation: {
        summary: '高级夜景从不靠爆闪堆亮度：暖光洗墙、暗部留白更有古意。',
        dailyTip: '夜晚露台聚会别开刺眼大白灯，串一排柔和暖光灯就很有氛围。',
        deepNote: '优秀的城市夜间照明讲究“见光不见灯”和“保留夜空”。惨白泛光会抹平砖雕的凹凸质感，高饱和彩光则破坏历史真实性。三层暖光各司其职，方能还原含蓄优雅的东方夜色。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'ambient_night',
            label: '整体光幕',
            initialOptionId: 'harsh_cold_night',
            options: [
              { id: 'harsh_cold_night', label: '惨白强照', isBest: false, feedback: '把夜晚照成正午，建筑立体感全没了。' },
              { id: 'off_dark_night', label: '全暗无光', isBest: false, feedback: '伸手不见五指，游览安全没有保障。' },
              { id: 'warm_soft_night', label: '低照暖幕', isBest: true, feedback: '温柔托住建筑轮廓，夜色一下有韵味！' }
            ]
          },
          {
            id: 'task_night',
            label: '步道照明',
            initialOptionId: 'none_path_off',
            options: [
              { id: 'none_path_off', label: '路面漆黑', isBest: false, feedback: '台阶边缘看不清，游客容易踩空绊倒。' },
              { id: 'glare_path_cold', label: '冷白晃眼', isBest: false, feedback: '强光直射眼睛，看古建反而一片黑影。' },
              { id: 'warm_path_lamp', label: '贴地暖灯', isBest: true, feedback: '柔和照亮脚下每级石阶，安全又浪漫！' }
            ]
          },
          {
            id: 'accent_night',
            label: '古建洗墙',
            initialOptionId: 'none_wall_off',
            options: [
              { id: 'none_wall_off', label: '立面死暗', isBest: false, feedback: '飞檐木刻全藏在暗处，白跑一趟夜景。' },
              { id: 'neon_purple_wall', label: '紫红爆闪', isBest: false, feedback: '古建变成赛博迪厅，历史气韵全散架。' },
              { id: 'warm_wash_wall', label: '柔暖洗墙', isBest: true, feedback: '光影轻抚砖纹木构，美得像一幅古画！' }
            ]
          }
        ]
      }
    },
    {
      id: 172,
      phase: 35,
      dimension: 'composition',
      title: '滨江夜色黄金合影',
      bossName: '顶光黑脸怪',
      bossTaunt: '把人硬塞大路边，远桥灯光全挡掉！',
      taskPrompt: '点选最惬意的滨江人物九宫格站位',
      knowledgeTitle: '虚拟夜拍构图师',
      badgeName: '江岸三分章',
      hints: [
        '远离画面正底与死角边缘，给江面倒影留足呼吸区。',
        '人物稳站右上交点，既能露全笑脸又能收尽左侧江景！'
      ],
      explanation: {
        summary: '夜景合影用三分交点错开背景强光，人物与城市灯火双赢。',
        dailyTip: '夜晚拍打卡照打开手机网格，让脸落交点处更显松弛大气。',
        deepNote: '许多人拍风景人像习惯把人居中站死，结果背后标志建筑被遮去大半。将主体偏置在黄金交点（右上 2/3, 1/3），不仅形成自然视觉对话，还能兼顾背景天际线的完整伸展。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          { id: 'river_left_corner', label: '左下死角', xPercent: 14, yPercent: 80, isCorrect: false, feedback: '人物缩在暗角里，差点掉出画面边缘。' },
          { id: 'river_center_low', label: '正中贴底', xPercent: 50, yPercent: 78, isCorrect: false, feedback: '头顶太满脚被切，滨江开阔感尽失。' },
          { id: 'river_right_thirds', label: '右上交点', xPercent: 66, yPercent: 34, isCorrect: true, feedback: '舒展落位黄金交点，远岸灯火全入画！' },
          { id: 'river_edge_right', label: '右侧贴边', xPercent: 90, yPercent: 44, isCorrect: false, feedback: '紧贴边框局促不堪，视线毫无缓冲。' }
        ]
      }
    },
    {
      id: 173,
      phase: 35,
      dimension: 'color',
      title: '冬日市集街灯琥珀',
      bossName: '惨蓝冷街怪',
      bossTaunt: '冷青寒风吹遍街，谁还愿意来逛市集！',
      taskPrompt: '调出温暖治愈但不刺眼的冬夜琥珀灯',
      knowledgeTitle: '虚拟街灯调色师',
      badgeName: '冬灯暖琥章',
      hints: [
        '把冷青色温拉回 18°～46° 暖琥珀区间。',
        '饱和度控制在 46%～74%，亮得温柔像一盏热饮灯。'
      ],
      explanation: {
        summary: '低饱和琥珀街灯能瞬间拉升冬日户外市集的烟火温暖感。',
        dailyTip: '家里餐厅选灯泡时，挑约 2700K～3000K 暖黄光让饭菜更诱人。',
        deepNote: '冷青色光虽显干净却在寒冬放大清冷心理感受。把色温拉向暖橙黄区并控制饱和度避免刺眼橘红，能刺激人眼放松并激发亲近社交欲，是营造夜间消费活力的秘密武器。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '街灯色温', min: 15, max: 220, step: 1, initial: 208, unit: '°' },
          { id: 'saturation', label: '柔暖雅度', min: 15, max: 95, step: 1, initial: 82, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 18, max: 46, lowFeedback: '偏红过燥，往右轻移成琥珀暖灯', highFeedback: '街头太冷清啦，向左拉回暖橙区' },
            { controlId: 'saturation', min: 46, max: 74, lowFeedback: '泛白太淡，加点暖意更有烟火气', highFeedback: '艳得像霓虹啦，收柔和一点更雅' }
          ]
        },
        samplePassValues: { hue: 32, saturation: 60 },
        sampleFailValues: { hue: 24, saturation: 92 }
      }
    },
    {
      id: 174,
      phase: 35,
      dimension: 'daily',
      title: '社区球场地坪三色',
      bossName: '荧光跑道怪',
      bossTaunt: '全涂荧光绿和红，运动完顺便晃晕！',
      taskPrompt: '选出和谐耐久、不过三色的运动配色',
      knowledgeTitle: '虚拟场域配色师',
      badgeName: '活力三色章',
      hints: [
        '优先找浅灰素底、沉稳蓝主区、小面积暖陶点缀。',
        '避开五色大杂烩、死气灰以及大红大绿强撞色！'
      ],
      explanation: {
        summary: '运动空间同样遵守三色法则，清朗克制才让眼睛和身体都畅快。',
        dailyTip: '买瑜伽垫、运动鞋和包袋时，守住三色呼应瞬间变专业穿搭。',
        deepNote: '户外场域面积大、阳光直射强，高饱和荧光拼色长时间注视极易产生残影与眩目。选用中性浅色过渡、雾蓝稳住主视觉，再用小面积陶土暖色点明边线，既鲜活又耐晒耐看。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          { id: 'rainbow_court', visualVariant: 'rainbow_court', title: '五彩乱抹', isCorrect: false, feedback: '色块互抢风头，边界线反而看不清。' },
          { id: 'clean_court_three', visualVariant: 'clean_court_three', title: '清朗三色', isCorrect: true, feedback: '雾蓝米白配暖棕线，舒展又具质感！' },
          { id: 'gray_dull_court', visualVariant: 'gray_dull_court', title: '沉闷全灰', isCorrect: false, feedback: '整片灰扑扑，缺乏运动该有的朝气。' },
          { id: 'clash_neon_court', visualVariant: 'clash_neon_court', title: '荧光强撞', isCorrect: false, feedback: '大红配亮绿，太阳一晒刺眼到流泪。' }
        ]
      }
    },
    {
      id: 175,
      phase: 35,
      dimension: 'expression',
      title: '公园节气铭牌设计',
      bossName: '俗艳花板怪',
      bossTaunt: '大红印章配荧光紫，游客一眼全看呆！',
      taskPrompt: '重塑节气铭牌：清雅秋色、竖排留白、小印压角',
      knowledgeTitle: '虚拟园林文案官',
      badgeName: '节气雅牌章',
      hints: [
        '远离霓虹赛博色和挤满中间的横排大字。',
        '用温润秋赭墨韵、竖排留白呼吸与精致朱印收住重心！'
      ],
      explanation: {
        summary: '公园节气牌讲究与草木共生：素雅底色、竖排留白、小印点睛。',
        dailyTip: '发风景照配一句短诗时，加上一枚小小的朱红角标立刻雅致。',
        deepNote: '户外文化铭牌若套用高饱和商业风，会瞬间撕裂公园的自然诗意。沿用东方宣纸色温与墨韵，配合轻盈竖排字列和四两拨千斤的小朱印，才能让游人在一草一木间会心驻足。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'park_palette',
            label: '铭牌色调',
            initialOptionId: 'cyber_neon_park',
            options: [
              { id: 'cyber_neon_park', label: '赛博荧光', isBest: false, feedback: '荧光紫砸进古树旁，画风剧烈撕裂。' },
              { id: 'muddy_black_park', label: '死黑沉闷', isBest: false, feedback: '黑压压一块像警示牌，少了节气生机。' },
              { id: 'autumn_ochre_park', label: '秋赭墨韵', isBest: true, feedback: '融于草木光影，像长在园里的诗！' }
            ]
          },
          {
            id: 'park_rhythm',
            label: '文字韵律',
            initialOptionId: 'squeezed_park_text',
            options: [
              { id: 'squeezed_park_text', label: '居中塞满', isBest: false, feedback: '文字挤成铁板一块，半点风都吹不进。' },
              { id: 'diagonal_park_text', label: '歪斜乱飘', isBest: false, feedback: '斜飞跳跃太轻浮，东方气韵全散了。' },
              { id: 'airy_flow_park', label: '竖排舒展', isBest: true, feedback: '字列轻落留白宽，读起来心旷神怡！' }
            ]
          },
          {
            id: 'park_seal',
            label: '落款闲印',
            initialOptionId: 'giant_stamp_park',
            options: [
              { id: 'giant_stamp_park', label: '巨型红印', isBest: false, feedback: '红印占半张牌子，笨重得抢光风头。' },
              { id: 'missing_seal_park', label: '空无落款', isBest: false, feedback: '结尾略显飘浮，少了一个视觉锚点。' },
              { id: 'vermilion_seal_park', label: '小朱压角', isBest: true, feedback: '一抹朱红轻轻定音，稳重又灵动！' }
            ]
          }
        ]
      }
    },

    // Phase 36 (176-180): 社区共创与城市温度
    {
      id: 176,
      phase: 36,
      dimension: 'daily',
      title: '社区书屋阅览桌',
      bossName: '积灰报刊怪',
      bossTaunt: '电线书本乱成堆，看谁还有心思读书！',
      taskPrompt: '整理公共书桌：藏线、立书、添绿意留白',
      knowledgeTitle: '虚拟空间秩序师',
      badgeName: '社区静案章',
      hints: [
        '藏起杂乱充电线，让共享杂志书本竖立排成清晰序列。',
        '保留干净桌面托盘配一枝小绿植，营造安心静读角！'
      ],
      explanation: {
        summary: '整洁的公共书桌自带无声礼貌：人人都会舍不得随手乱丢。',
        dailyTip: '家里茶几或书桌留出一只浅托盘，专门收拢遥控器与零碎小物。',
        deepNote: '环境心理学中的“破窗效应”同样适用于美育空间：哪怕桌角堆着一团乱线，也会暗示使用者可以继续随意摊放。建立清晰有序的收纳与留白秩序，能自然激发社区居民的共同爱护。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'lib_cable',
            label: '走线秩序',
            initialOptionId: 'tangle_lib_wire',
            options: [
              { id: 'tangle_lib_wire', label: '电线缠绕', isBest: false, feedback: '黑线满桌打结，极易绊倒还显杂乱。' },
              { id: 'half_lib_clip', label: '露线捆绑', isBest: false, feedback: '好了一点，但视线仍会被粗线分散。' },
              { id: 'hide_lib_tray', label: '暗槽收线', isBest: true, feedback: '台面干净利落，专注力瞬间拉满！' }
            ]
          },
          {
            id: 'lib_book',
            label: '期刊陈列',
            initialOptionId: 'pile_lib_book',
            options: [
              { id: 'pile_lib_book', label: '散落乱倒', isBest: false, feedback: '书本斜堆一起，翻找时特别费劲。' },
              { id: 'flat_lib_stack', label: '叠高平摞', isBest: false, feedback: '压住底本书脊，读完很难放回原处。' },
              { id: 'stand_lib_row', label: '书挡立齐', isBest: true, feedback: '脊背朝外一目了然，拿放顺手优雅！' }
            ]
          },
          {
            id: 'lib_corner',
            label: '桌面呼吸',
            initialOptionId: 'full_lib_mess',
            options: [
              { id: 'full_lib_mess', label: '杂杯堆满', isBest: false, feedback: '零碎物件占满桌角，看着非常局促。' },
              { id: 'move_lib_half', label: '随手挪开', isBest: false, feedback: '空出一点位置，但整体仍缺乏美感。' },
              { id: 'plant_lib_tray', label: '浅盘小植', isBest: true, feedback: '一角留白配青枝，静读氛围刚刚好！' }
            ]
          }
        ]
      }
    },
    {
      id: 177,
      phase: 36,
      dimension: 'composition',
      title: '露天花坛三景三角',
      bossName: '一排僵死怪',
      bossTaunt: '花草全排成笔直队，像站军姿多呆板！',
      taskPrompt: '选出让花坛高低呼应成三角的点位',
      knowledgeTitle: '虚拟造景摆位师',
      badgeName: '花圃三角章',
      hints: [
        '花坛边缘留出一圈干净草边，不要让主花挤出边框。',
        '把第三簇暖红花放在偏上顶点，形成灵动三角形！'
      ],
      explanation: {
        summary: '三簇花木错落成三角并留出边沿，小小花坛也能显出园林气度。',
        dailyTip: '阳台摆多盆植物时，试着用高低花架组成前低后高的三角阵型。',
        deepNote: '直线等距列植容易产生生硬的机械感。以圆盘边缘作天然画框，让三组色彩与体量各异的植物形成不等边三角形，无论从哪一侧走过都能获得富有层次的景深变化。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          { id: 'border_spill_flower', label: '挤出边沿', xPercent: 86, yPercent: 22, isCorrect: false, feedback: '贴边溢出花槽，破坏了外框整洁感。' },
          { id: 'row_stiff_flower', label: '僵直一排', xPercent: 50, yPercent: 72, isCorrect: false, feedback: '排成扁扁一条线，缺少高低起伏韵味。' },
          { id: 'apex_tri_flower', label: '三角高点', xPercent: 50, yPercent: 38, isCorrect: true, feedback: '三色呼应稳成三角，像微缩风景画！' },
          { id: 'heap_mess_flower', label: '左下挤团', xPercent: 24, yPercent: 68, isCorrect: false, feedback: '全挤在同一角，右侧空旷失衡啦。' }
        ]
      }
    },
    {
      id: 178,
      phase: 36,
      dimension: 'expression',
      title: '绿道骑行标识极简',
      bossName: '繁琐图腾怪',
      bossTaunt: '把每片羽毛都刻上去，骑车停下来慢慢看！',
      taskPrompt: '选出飞驰中也能瞬间认出的飞燕标',
      knowledgeTitle: '虚拟绿道符号官',
      badgeName: '风行极简章',
      hints: [
        '骑行速度较快，标识必须依靠一眼读懂的利落剪影。',
        '保留舒展双翼与灵动剪刀尾，砍掉多余碎线装饰！'
      ],
      explanation: {
        summary: '动态场景下的标识越简洁有力，识别速度越快、骑行越安全。',
        dailyTip: '做路标或旅行清单图标时，优先选用轮廓鲜明的单色剪影。',
        deepNote: '绿道骑行者留给路牌的注视时间不足 1 秒。去除了冗余内部纹理的极简飞鸟剪影，依靠强对比负空间切割和流畅动态弧线，能在瞬间完成方向与主题双重传递。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          { id: 'feather_bike_err', visualVariant: 'feather_bike_err', title: '雕花繁鸟', isCorrect: false, feedback: '细节多到眼花，骑车掠过根本看不清。' },
          { id: 'essence_bike_bird', visualVariant: 'essence_bike_bird', title: '剪影飞燕', isCorrect: true, feedback: '干脆利落充满动感，一瞥就记牢！' },
          { id: 'dot_bike_lost', visualVariant: 'dot_bike_lost', title: '光秃小点', isCorrect: false, feedback: '特征全被删丢了，完全不知表达什么。' },
          { id: 'broken_bike_mess', visualVariant: 'broken_bike_mess', title: '散乱断弧', isCorrect: false, feedback: '线条散乱无方向感，视觉显得焦躁。' }
        ]
      }
    },
    {
      id: 179,
      phase: 36,
      dimension: 'daily',
      title: '菜场焕新烟火美学',
      bossName: '湿滑乱牌怪',
      bossTaunt: '大红价牌乱挂一气，菜场干嘛讲究好看！',
      taskPrompt: '统一摊位招牌、暖化墙面并添休憩绿意',
      knowledgeTitle: '虚拟市井美学师',
      badgeName: '暖市烟火章',
      hints: [
        '招牌统一简洁不杂乱，蔬菜水果的鲜嫩本色才是主角！',
        '换成柔米墙面并留出绿意休憩角，买菜也像逛展览。'
      ],
      explanation: {
        summary: '最动人的城市美学藏在菜市场：干净素牌衬托出蔬果的鲜活。',
        dailyTip: '收纳厨房调料瓶时统一标签风格，平凡角落立刻充满生活感。',
        deepNote: '当代优秀社区菜场改造的秘诀是“把色彩还给食物本身”。收起刺眼塑料大红招牌，采用温和素雅的木色与米白墙面作为背景舞台，再配以人性化坐凳与绿植，烟火气与体面美学从此并行不悖。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'market_sign',
            label: '摊位导牌',
            initialOptionId: 'chaos_market_sign',
            options: [
              { id: 'chaos_market_sign', label: '花哨乱挂', isBest: false, feedback: '招牌争着抢镜，连蔬果鲜色都被压暗。' },
              { id: 'plain_market_sign', label: '冰冷灰板', isBest: false, feedback: '清爽了些，但少了市井该有的亲切。' },
              { id: 'unify_market_sign', label: '雅致统一', isBest: true, feedback: '字清牌雅不吵闹，把 C 位还给蔬果！' }
            ]
          },
          {
            id: 'market_wall',
            label: '立面色调',
            initialOptionId: 'dirty_market_wall',
            options: [
              { id: 'dirty_market_wall', label: '潮湿暗灰', isBest: false, feedback: '发闷显脏，让人逛着忍不住想快离开。' },
              { id: 'white_market_wall', label: '刺眼冷白', isBest: false, feedback: '太像化验室，丢了日常生活的温暖。' },
              { id: 'cream_market_wall', label: '柔米暖墙', isBest: true, feedback: '亮堂温和又洁净，满满生活幸福感！' }
            ]
          },
          {
            id: 'market_green',
            label: '歇脚绿角',
            initialOptionId: 'none_market_curb',
            options: [
              { id: 'none_market_curb', label: '筐箱堵路', isBest: false, feedback: '过道狭窄湿滑，老人推车非常不便。' },
              { id: 'pot_market_curb', label: '角落一盆', isBest: false, feedback: '添了点生气，但仍缺少歇脚长凳。' },
              { id: 'bench_market_lush', label: '绿植坐凳', isBest: true, feedback: '邻里歇脚聊家常，菜场秒变温暖客厅！' }
            ]
          }
        ]
      }
    },
    {
      id: 180,
      phase: 36,
      dimension: 'expression',
      title: '城市客厅露天展',
      bossName: '堵路展板怪',
      bossTaunt: '展板横竖乱堆满，游客进来全堵住！',
      taskPrompt: '排匀画距、聚光重点、定下柔和主墙色',
      knowledgeTitle: '虚拟公共策展人',
      badgeName: '城市展厅章',
      hints: [
        '作品按视平线整齐疏朗悬挂，给每位观众留出赏画距离。',
        '柔和莫兰迪展墙配温暖聚焦射灯，让城市变成美术馆！'
      ],
      explanation: {
        summary: '露天展览靠齐整视平线、柔暖聚光与雅致墙底，让人愿意驻足。',
        dailyTip: '布置家庭照片墙时，以中心线对齐且画框间距保持一致最耐看。',
        deepNote: '把展览搬进城市公共空间时，环境噪音远大于室内画廊。通过有秩序的视平线挂画节奏、柔和聚焦的洗墙灯光与低干扰莫兰迪展墙底色，能快速搭建起沉静专注的审美结界。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'city_space',
            label: '挂画节奏',
            initialOptionId: 'crowd_skew_city',
            options: [
              { id: 'crowd_skew_city', label: '歪斜堆满', isBest: false, feedback: '展板挤成迷宫，作品根本喘不上气。' },
              { id: 'tight_flat_city', label: '略密平铺', isBest: false, feedback: '挂齐了些，但彼此间距还是偏紧凑。' },
              { id: 'museum_eye_city', label: '视平疏朗', isBest: true, feedback: '节奏呼吸如博物馆，每件作品都发光！' }
            ]
          },
          {
            id: 'city_light',
            label: '展陈光影',
            initialOptionId: 'harsh_dark_city',
            options: [
              { id: 'harsh_dark_city', label: '昏暗闷光', isBest: false, feedback: '色彩灰扑扑看不真切，少了仪式感。' },
              { id: 'half_plain_city', label: '均匀白照', isBest: false, feedback: '勉强看清，却没法突出展品主角位。' },
              { id: 'warm_spot_city', label: '暖光聚焦', isBest: true, feedback: '光柱温柔落于画心，街景秒变艺术馆！' }
            ]
          },
          {
            id: 'city_wall',
            label: '展墙基调',
            initialOptionId: 'loud_chaos_city',
            options: [
              { id: 'loud_chaos_city', label: '刺眼红墙', isBest: false, feedback: '背景吵到压倒展品，眼睛一会儿就累。' },
              { id: 'cold_raw_city', label: '冷硬灰墙', isBest: false, feedback: '略显疏离高冷，少了城市的亲切感。' },
              { id: 'morandi_warm_city', label: '莫兰迪米', isBest: true, feedback: '素净温润衬托万象，格调一秒拉满！' }
            ]
          }
        ]
      }
    },

    // ==================== 第十章：大师终章与双年总策展 (181-200, phase 37-40) ====================
    // Phase 37 (181-185): 跨媒介色彩与空间协奏
    {
      id: 181,
      phase: 37,
      dimension: 'color',
      title: '灰调交响画册基调',
      bossName: '泥浊调色怪',
      bossTaunt: '纯色死怼或搅成泥，大师感靠瞎蒙！',
      taskPrompt: '调出耐看高级、微带温度的画册灰调',
      knowledgeTitle: '虚拟色彩协奏官',
      badgeName: '灰调乐章章',
      hints: [
        '降低饱和度到 14%～34%，洗去刺眼噪感。',
        '把明度托高至 56%～74%，赋予纸面如空气般的清透度！'
      ],
      explanation: {
        summary: '真正高级的灰不是死气无色，而是带微妙色相与空气感的柔灰。',
        dailyTip: '精选摄影集或做个人作品集封面，低饱和暖灰最显克制沉淀。',
        deepNote: '莫兰迪灰调的精髓在于色相间保持轻微冷暖倾向，同时大幅收敛纯度并维持明度通透。它像交响乐中的弦乐铺底，虽不喧哗抢耳，却托起了整部作品集的厚重与诗意。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '基调色相', min: 10, max: 240, step: 1, initial: 196, unit: '°' },
          { id: 'saturation', label: '灰调纯度', min: 8, max: 95, step: 1, initial: 72, unit: '%' },
          { id: 'lightness', label: '呼吸明度', min: 25, max: 86, step: 1, initial: 38, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 28, max: 205, lowFeedback: '偏太燥烈，收一点进入沉静基调', highFeedback: '太冷峻啦，微微往中间拉回些' },
            { controlId: 'saturation', min: 14, max: 34, lowFeedback: '太素近乎死灰，保留一丝色相温度', highFeedback: '太艳不够高级，继续往左掺灰！' },
            { controlId: 'lightness', min: 56, max: 74, lowFeedback: '像搅浑的泥色，快提亮加空气感', highFeedback: '太白发飘啦，压一点明度更稳重' }
          ]
        },
        samplePassValues: { hue: 142, saturation: 24, lightness: 64 },
        sampleFailValues: { hue: 196, saturation: 80, lightness: 34 }
      }
    },
    {
      id: 182,
      phase: 37,
      dimension: 'color',
      title: '展厅软装黄金配比',
      bossName: '喧宾夺主怪',
      bossTaunt: '沙发地毯比画还艳，谁看墙上的杰作！',
      taskPrompt: '调出静衬杰作的 60-30-10 空间配比',
      knowledgeTitle: '虚拟展陈配色师',
      badgeName: '空间协奏章',
      hints: [
        '素雅墙面占比推至 56%～68%，给作品留下宽阔背景。',
        '家具地毯守在 24%～34%，只让小花瓶抱枕鲜活提神！'
      ],
      explanation: {
        summary: '展厅软装以静衬动：六成素墙、三成过渡、一成灵动点睛。',
        dailyTip: '家里想挂大幅喜欢的画，先把周边软装降成柔和低饱和色。',
        deepNote: '跨媒介策展最忌背景与展品争夺话语权。通过精确的 60-30-10 面积能量控制，墙面退为安静底幕，座椅与地毯建立空间秩序，小面积点缀色则像乐章里的重音符号激活气氛。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '展墙主色', min: 25, max: 80, step: 1, initial: 35, unit: '%' },
          { id: 'subShare', label: '家具辅色', min: 10, max: 55, step: 1, initial: 46, unit: '%' },
          { id: 'accentVivid', label: '点缀鲜度', min: 15, max: 95, step: 1, initial: 20, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'mainShare', min: 56, max: 68, lowFeedback: '墙面底幕太小，空间压得慌', highFeedback: '留白略多，缺少家具过渡节奏' },
            { controlId: 'subShare', min: 24, max: 34, lowFeedback: '家具支撑太弱，显得头重脚轻', highFeedback: '辅色太庞大，反客为主抢画风了' },
            { controlId: 'accentVivid', min: 64, max: 88, lowFeedback: '点缀太闷，空间缺少一抹灵气', highFeedback: '太炸眼啦，微微收一收更耐品' }
          ]
        },
        samplePassValues: { mainShare: 62, subShare: 28, accentVivid: 76 },
        sampleFailValues: { mainShare: 38, subShare: 48, accentVivid: 24 }
      }
    },
    {
      id: 183,
      phase: 37,
      dimension: 'composition',
      title: '巨画与静物配重',
      bossName: '失重塌角怪',
      bossTaunt: '所有分量挤左边，整面展墙往左塌！',
      taskPrompt: '安放右侧暖色器物，平衡大型主景',
      knowledgeTitle: '虚拟均衡大师',
      badgeName: '双极平衡章',
      hints: [
        '大块深绿视觉份量沉，需在另一侧更远处用暖色压秤。',
        '移到右侧约三分之二力臂点，天平即刻稳稳水平！'
      ],
      explanation: {
        summary: '非对称平衡是大师惯用的呼吸法：大深对小暖，稳而不死板。',
        dailyTip: '家里沙发旁摆高大落地植物时，另一侧放盏小暖灯就立刻平衡。',
        deepNote: '完全对称虽显庄重却易生僵化。借力物理力矩思维：在较短力臂放置体量大的低明度元素，在较长力臂呼应一件小而鲜暖的视觉锚点，便能在宁静中蕴藏灵动的张力。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          { id: 'heavy_left_err', label: '左下扎堆', xPercent: 22, yPercent: 64, isCorrect: false, feedback: '重上加重，整面画面向左剧烈倾斜。' },
          { id: 'too_close_trunk', label: '靠主太近', xPercent: 46, yPercent: 54, isCorrect: false, feedback: '没有拉开力臂，右侧依然空荡失衡。' },
          { id: 'golden_balance_r', label: '右侧压秤', xPercent: 70, yPercent: 58, isCorrect: true, feedback: '力臂刚好处在甜点，天平稳稳放平！' },
          { id: 'edge_risk_drop', label: '贴边险坠', xPercent: 92, yPercent: 60, isCorrect: false, feedback: '太靠边角边界，视觉像快掉下画框。' }
        ]
      }
    },
    {
      id: 184,
      phase: 37,
      dimension: 'daily',
      title: '策展人导览着装礼',
      bossName: '抢镜花衣怪',
      bossTaunt: '浑身荧光上台导览，比作品还刺眼！',
      taskPrompt: '选出得体克制、呼应画廊的三色穿搭',
      knowledgeTitle: '虚拟美学礼仪官',
      badgeName: '雅士三色章',
      hints: [
        '在艺术展厅里，得体的着装会衬托作品而不喧宾夺主。',
        '挑选米白、雾蓝与小面积暖棕点缀的三色清爽方案。'
      ],
      explanation: {
        summary: '观展与主持穿搭守住三色内，既得体高级又温柔尊重场域。',
        dailyTip: '重要演讲或看展拍照前，确保全身不过三色且留出柔和浅底。',
        deepNote: '服饰色彩亦是空间叙事的一部分。低饱和中性底与一个主色塑造沉稳专业气度，小面积暖色配件提供记忆点，避免自身变成刺眼色块打断观众对艺术品的凝视。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          { id: 'rainbow_curator', visualVariant: 'rainbow_curator', title: '五彩抢戏', isCorrect: false, feedback: '满身色彩太喧闹，抢走展品的光彩。' },
          { id: 'clean_curator_three', visualVariant: 'clean_curator_three', title: '克制三色', isCorrect: true, feedback: '温润雅致衬托画廊，气质一秒满分！' },
          { id: 'gray_dull_curator', visualVariant: 'gray_dull_curator', title: '沉灰无神', isCorrect: false, feedback: '暗沉缺乏精气神，少了开幕仪式感。' },
          { id: 'clash_bright_curator', visualVariant: 'clash_bright_curator', title: '强撞刺目', isCorrect: false, feedback: '高饱和互掐太张扬，与展厅格格不入。' }
        ]
      }
    },
    {
      id: 185,
      phase: 37,
      dimension: 'color',
      title: '陶艺展柜暖光色温',
      bossName: '死白冷柜怪',
      bossTaunt: '冷白射灯照粗陶，温润泥土全冻硬！',
      taskPrompt: '调出唤醒陶釉温润光泽的柔琥珀光',
      knowledgeTitle: '虚拟器物光色师',
      badgeName: '釉光暖窑章',
      hints: [
        '把冷青色温向左调入 22°～50° 的窑火暖琥珀区间。',
        '控制柔和雅度在 42%～70%，既显温度又不失陶色本真！'
      ],
      explanation: {
        summary: '柔和暖琥珀光能唤醒木器与粗陶的肌理温度，让器物像会呼吸。',
        dailyTip: '拍手作陶瓷、烘焙面包或咖啡时，避开冷白顶灯多用斜射暖光。',
        deepNote: '光源色温会彻底改写材质的心理触感。粗陶、原木与织物含有丰富暖色微量反射，若用高色温冷白光照射会瞬间失去厚重润泽；微带琥珀倾向的柔暖光方能还原匠心温度。'
      },
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '展柜色温', min: 15, max: 220, step: 1, initial: 190, unit: '°' },
          { id: 'saturation', label: '柔和雅度', min: 15, max: 95, step: 1, initial: 88, unit: '%' }
        ],
        targetRule: {
          ranges: [
            { controlId: 'hue', min: 22, max: 50, lowFeedback: '偏红过艳，会把青瓷原本色相带偏', highFeedback: '光线太冷硬，往左拉回窑火暖意区' },
            { controlId: 'saturation', min: 42, max: 70, lowFeedback: '过于惨淡，器物釉光不够温润饱满', highFeedback: '染色太重啦，收柔和一点更显本真' }
          ]
        },
        samplePassValues: { hue: 36, saturation: 56 },
        sampleFailValues: { hue: 34, saturation: 92 }
      }
    },

    // Phase 38 (186-190): 东方意境与极简提纯
    {
      id: 186,
      phase: 38,
      dimension: 'expression',
      title: '冬至水墨主视觉',
      bossName: '堆砌俗红怪',
      bossTaunt: '赛博霓虹加巨印，才够吸睛赚流量！',
      taskPrompt: '净化俗艳卡片，重现清雅东方冬至韵',
      knowledgeTitle: '虚拟水墨气韵师',
      badgeName: '冬至墨印章',
      hints: [
        '远离荧光与死黑，取宣纸赭墨调出静谧冬日清寒。',
        '字列竖排留出天际，最后以一枚小小朱印轻压画面角！'
      ],
      explanation: {
        summary: '东方主视觉贵在“清、疏、点”：温润底色、竖排留白、小印定心。',
        dailyTip: '节日送电子贺卡时，少用闪烁动效，一页素纸短句更有诚意。',
        deepNote: '传统水墨画“计白当黑”的智慧放在当代双年展依然惊艳。大面积浅赭纸底承载克制墨痕，竖排字列引导视线沉静滑落，而一枚极小的朱红闲章恰如定音鼓，收束全幅气韵。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'solstice_pal',
            label: '水墨色调',
            initialOptionId: 'cyber_neon_sol',
            options: [
              { id: 'cyber_neon_sol', label: '赛博霓虹', isBest: false, feedback: '刺眼荧光与冬至静谧意境南辕北辙。' },
              { id: 'muddy_black_sol', label: '沉浊死黑', isBest: false, feedback: '暗闷无透气感，丢失了宣纸的润泽。' },
              { id: 'ochre_ink_sol', label: '赭黄墨韵', isBest: true, feedback: '清雅温厚，冬日画意瞬间跃然纸上！' }
            ]
          },
          {
            id: 'solstice_flow',
            label: '字列呼吸',
            initialOptionId: 'squeezed_sol_txt',
            options: [
              { id: 'squeezed_sol_txt', label: '堵满中央', isBest: false, feedback: '文字全糊中间，一点气韵都透不出。' },
              { id: 'diagonal_sol_txt', label: '斜飞乱排', isBest: false, feedback: '东倒西歪显得焦躁，毫无雅集风范。' },
              { id: 'airy_flow_sol', label: '竖排舒朗', isBest: true, feedback: '疏密得宜如疏枝落墨，百看不厌！' }
            ]
          },
          {
            id: 'solstice_seal',
            label: '朱印定音',
            initialOptionId: 'giant_sol_seal',
            options: [
              { id: 'giant_sol_seal', label: '巨型大印', isBest: false, feedback: '大到淹没正文，喧宾夺主略显笨拙。' },
              { id: 'missing_sol_seal', label: '遗漏落款', isBest: false, feedback: '少一抹收束焦点，构图结尾略显飘。' },
              { id: 'vermilion_sol_seal', label: '巧印压角', isBest: true, feedback: '四两拨千斤！朱砂一点压住全盘！' }
            ]
          }
        ]
      }
    },
    {
      id: 187,
      phase: 38,
      dimension: 'expression',
      title: '典藏画册负空间',
      bossName: '满页金字怪',
      bossTaunt: '封面空白多可惜，印满徽章口号才贵气！',
      taskPrompt: '选出最具馆藏气质的极简留白封面',
      knowledgeTitle: '虚拟装帧鉴赏师',
      badgeName: '素笺藏卷章',
      hints: [
        '真正的典藏感来自敢于留空，只放精准山形与短标题。',
        '避开五彩满铺、粗黑重框和乱切斜条的廉价堆砌。'
      ],
      explanation: {
        summary: '装帧留白赋予书册安静气场，让人未翻页先觉分量。',
        dailyTip: '整理旅行相册或纪念手册封面，只留一张小图配大片留白最耐看。',
        deepNote: '书籍设计大师常言“白纸本身就是最贵的颜料”。敢于保留大面积洁净无字的素纸，反而能强化读者对纸张触感、字形比例与印记位置的敏感度，成就跨越时间的经典感。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          { id: 'rainbow_book_cov', visualVariant: 'rainbow_book_cov', title: '满页花条', isCorrect: false, feedback: '花纹口号塞爆封面，典雅瞬间荡然无存。' },
          { id: 'clean_book_cov', visualVariant: 'clean_book_cov', title: '素纸远山', isCorrect: true, feedback: '留白大气克制，一眼就是传世典藏味！' },
          { id: 'gray_heavy_cov', visualVariant: 'gray_heavy_cov', title: '死黑厚框', isCorrect: false, feedback: '粗边框把封面锁死，压抑没有灵气。' },
          { id: 'clash_slant_cov', visualVariant: 'clash_slant_cov', title: '斜块撕裂', isCorrect: false, feedback: '色块互打乱了重心，完全失掉端庄感。' }
        ]
      }
    },
    {
      id: 188,
      phase: 38,
      dimension: 'composition',
      title: '园林月洞终极借景',
      bossName: '截景碎框怪',
      bossTaunt: '景致乱切边角，哪来的咫尺千里！',
      taskPrompt: '把暖灯视觉锚点安放在拱窗正中',
      knowledgeTitle: '虚拟借景宗师',
      badgeName: '月洞乾坤章',
      hints: [
        '月洞门和花窗是天然画框，让主体落在明亮框心内。',
        '近暗框、中竹枝、远山亭层层嵌套，小景也能望千里！'
      ],
      explanation: {
        summary: '中国园林借景之妙，全在一扇框住近中远三重层次的拱窗。',
        dailyTip: '拍窗边光影或咖啡馆远景，让深色门框自然收边立刻出片。',
        deepNote: '框景并非限制视野，而是用有意识的剪裁把无限自然提炼为可品读的画幅。较暗前景构成边界与心理庇护感，中景枝叶交代尺度，明亮远山则唤起无穷遐想。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          { id: 'moon_wall_block', label: '暗墙盲区', xPercent: 16, yPercent: 52, isCorrect: false, feedback: '被厚实暗墙拦住，根本借不到远山景。' },
          { id: 'moon_frame_center', label: '洞门画心', xPercent: 50, yPercent: 46, isCorrect: true, feedback: '绝佳！近框中竹远亭层层叠入画心！' },
          { id: 'moon_corner_low', label: '角落碎边', xPercent: 84, yPercent: 74, isCorrect: false, feedback: '贴角拥挤杂乱，失了月洞门的端庄。' },
          { id: 'moon_top_edge', label: '顶梁紧逼', xPercent: 70, yPercent: 32, isCorrect: false, feedback: '紧贴框缘显局促，画面喘不上气来。' }
        ]
      }
    },
    {
      id: 189,
      phase: 38,
      dimension: 'expression',
      title: '双年展主徽标之魂',
      bossName: '乱刺徽章怪',
      bossTaunt: '棱角炸开像海胆，谁管双年展的格局！',
      taskPrompt: '选出象征融合包容的双年展主标识',
      knowledgeTitle: '虚拟视觉宗师',
      badgeName: '圆融双年章',
      hints: [
        '双年展倡导对话、开放与跨文化共融，轮廓应温润有呼应。',
        '双圆轻柔交叠的造型最能传递“彼此看见、和而不同”。'
      ],
      explanation: {
        summary: '圆形交叠寓意跨界对话与包容，让大展主标志自带温度与格局。',
        dailyTip: '判断一个标志是否经典，遮住文字看几何轮廓能否传达核心精神。',
        deepNote: '顶级展览标识从不用复杂具象图案强行说教，而是回归纯粹几何语言。圆弧象征完整与连接，叠合区隐喻灵感碰撞，既有现代极简识别度，又含东方“圆融共生”的哲思。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          { id: 'sharp_sea_urchin', visualVariant: 'sharp_sea_urchin', title: '尖刺冲突', isCorrect: false, feedback: '锋利尖角充满戒备，背离了共融主题。' },
          { id: 'round_dialogue_bi', visualVariant: 'round_dialogue_bi', title: '双圆交融', isCorrect: true, feedback: '温润交叠寓意对话，格局与亲和俱佳！' },
          { id: 'square_rigid_bi', visualVariant: 'square_rigid_bi', title: '冷硬方格', isCorrect: false, feedback: '过于刻板封闭，缺少流动的创造气息。' },
          { id: 'triangle_peak_bi', visualVariant: 'triangle_peak_bi', title: '尖峰对立', isCorrect: false, feedback: '单向锐利向上，少了平等包容的温度。' }
        ]
      }
    },
    {
      id: 190,
      phase: 38,
      dimension: 'expression',
      title: '清明雅集折页韵律',
      bossName: '塞满折页怪',
      bossTaunt: '折页每寸印满字，不留一丝空白气！',
      taskPrompt: '重塑导览折页：素雅色温、疏朗字列、小印',
      knowledgeTitle: '虚拟折页韵律师',
      badgeName: '雅集折笺章',
      hints: [
        '告别霓虹与沉闷黑底，选温润宣纸色调与清墨层次。',
        '文字竖排留出呼吸，再用一枚精致朱红闲章压住全局！'
      ],
      explanation: {
        summary: '好折页如展开一幅小卷轴：色韵雅、排版疏、点睛小印稳人心。',
        dailyTip: '做活动邀请函或菜单折页时，把内容留白比例提至四成以上。',
        deepNote: '折页不仅是信息容器，更是观众握在手里的展览序曲。延续宣纸赭墨的触觉温度、顺应古籍韵律的竖排呼吸与压角小朱印，能让纸面印刷品拥有被长久珍藏的情感价值。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'leaflet_pal',
            label: '折页色调',
            initialOptionId: 'cyber_neon_lf',
            options: [
              { id: 'cyber_neon_lf', label: '刺眼荧光', isBest: false, feedback: '荧光乱撞太喧哗，手捧着都觉得累。' },
              { id: 'muddy_black_lf', label: '暗沉泥黑', isBest: false, feedback: '纸面压得发黑，文字可读性大打折扣。' },
              { id: 'ochre_ink_lf', label: '温润墨韵', isBest: true, feedback: '像一张会散发墨香的雅集请柬！' }
            ]
          },
          {
            id: 'leaflet_flow',
            label: '版面韵律',
            initialOptionId: 'squeezed_lf_txt',
            options: [
              { id: 'squeezed_lf_txt', label: '密挤成团', isBest: false, feedback: '字全挤在中段，像一张密密麻麻说明书。' },
              { id: 'diagonal_lf_txt', label: '歪斜乱飞', isBest: false, feedback: '失掉规矩与节奏，阅读动线被打乱。' },
              { id: 'airy_flow_lf', label: '竖排留白', isBest: true, feedback: '随呼吸缓缓展开，优雅从容超耐读！' }
            ]
          },
          {
            id: 'leaflet_seal',
            label: '落款点睛',
            initialOptionId: 'giant_lf_seal',
            options: [
              { id: 'giant_lf_seal', label: '巨章盖满', isBest: false, feedback: '章大得像警示戳，精致度瞬间清零。' },
              { id: 'missing_lf_seal', label: '空缺锚点', isBest: false, feedback: '少了收尾一笔，总觉得像没印完一样。' },
              { id: 'vermilion_lf_seal', label: '小朱压阵', isBest: true, feedback: '轻点一抹朱红，整张折页立刻活起来！' }
            ]
          }
        ]
      }
    },

    // Phase 39 (191-195): 展览叙事与光影动线
    {
      id: 191,
      phase: 39,
      dimension: 'composition',
      title: '序厅轴线一步入戏',
      bossName: '折返迷阵怪',
      bossTaunt: '墙挡着门绕八圈，转晕了才算看展！',
      taskPrompt: '选出一步入戏、直抵焦点的序厅动线',
      knowledgeTitle: '虚拟动线总管',
      badgeName: '序厅长轴章',
      hints: [
        '找两侧透视线条笔直收向尽头亮点的空间构图。',
        '序厅就像电影片头，清晰汇聚线能瞬间唤醒仪式感！'
      ],
      explanation: {
        summary: '序厅用汇聚透视线直引主展品，迈出第一步即进入展览叙事。',
        dailyTip: '布置玄关或长走廊时，在尽头墙放一幅温暖主画最有入户仪式感。',
        deepNote: '大型展览的第一印象决定了观众的沉浸速度。无遮挡的透视长轴不仅天然疏导客流、消除入场迷茫，还借助光影汇聚将心理注意力稳稳聚焦于开篇主装置上。'
      },
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          { id: 'wall_entry_block', visualVariant: 'wall_entry_block', title: '影壁堵门', isCorrect: false, feedback: '刚进门就撞大墙，气势与期待全截断。' },
          { id: 'converg_entry_hall', visualVariant: 'converg_entry_hall', title: '汇聚长轴', isCorrect: true, feedback: '目光一路直奔主展点，仪式感拉满！' },
          { id: 'tilt_entry_chaos', visualVariant: 'tilt_entry_chaos', title: '歪斜失稳', isCorrect: false, feedback: '空间斜倾令人眩晕，完全沉不下心来。' },
          { id: 'pole_entry_split', visualVariant: 'pole_entry_split', title: '乱柱割裂', isCorrect: false, feedback: '杂柱横线挡满视野，序厅显得零碎。' }
        ]
      }
    },
    {
      id: 192,
      phase: 39,
      dimension: 'daily',
      title: '主展厅三层戏剧光',
      bossName: '平光白棚怪',
      bossTaunt: '全厅大白灯一样亮，省事又像仓库！',
      taskPrompt: '重塑展厅三层布光：底光、任务光与洗画',
      knowledgeTitle: '虚拟灯光导演',
      badgeName: '光剧三重章',
      hints: [
        '环境暖底压低存在感，让作品与观展焦点自然发光。',
        '叠加柔和阅读光池与温暖洗墙光，空间瞬间充满戏剧感！'
      ],
      explanation: {
        summary: '展厅照明像舞台导演：微暗暖底托衬重点光，每件作品自有光环。',
        dailyTip: '晚间在家看书或摆盘拍照，关顶灯只留局部暖光质感瞬间升级。',
        deepNote: '均匀白炽的仓库式平光会消除阴影对比、令观众双眼迅速疲惫。专业展馆通过压低基础环境照度、精准投射局部聚焦光与墙面艺术洗光，创造呼吸起伏的“明暗戏剧节奏”。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'hall_ambient',
            label: '环境底光',
            initialOptionId: 'harsh_hall_tube',
            options: [
              { id: 'harsh_hall_tube', label: '惨白平照', isBest: false, feedback: '全厅死白一览无余，毫无观展神秘感。' },
              { id: 'off_hall_black', label: '漆黑闷死', isBest: false, feedback: '光比过狠，走廊移动容易发生磕碰。' },
              { id: 'warm_hall_base', label: '暖柔漫射', isBest: true, feedback: '沉静托底不抢戏，作品自然浮现出来！' }
            ]
          },
          {
            id: 'hall_task',
            label: '导览光池',
            initialOptionId: 'none_hall_read',
            options: [
              { id: 'none_hall_read', label: '无阅读光', isBest: false, feedback: '说明牌暗成一片，观众只能贴近硬看。' },
              { id: 'glare_hall_cold', label: '冷光反眩', isBest: false, feedback: '展签玻璃泛起强反光，晃得睁不开眼。' },
              { id: 'warm_hall_pool', label: '柔暖光池', isBest: true, feedback: '清晰照亮说明与细节，阅读轻松惬意！' }
            ]
          },
          {
            id: 'hall_accent',
            label: '主画洗光',
            initialOptionId: 'none_hall_art',
            options: [
              { id: 'none_hall_art', label: '展画发暗', isBest: false, feedback: '主角没有光环，白白浪费整场布展。' },
              { id: 'neon_hall_disco', label: '炫紫彩灯', isBest: false, feedback: '彩光污染画作原色，简直是视觉灾难。' },
              { id: 'warm_hall_wash', label: '柔暖洗墙', isBest: true, feedback: '光晕温柔托出杰作，戏剧层次满分！' }
            ]
          }
        ]
      }
    },
    {
      id: 193,
      phase: 39,
      dimension: 'expression',
      title: '策展前言一秒读懂',
      bossName: '万字砖墙怪',
      bossTaunt: '把论文全贴前言墙，站半小时再看画！',
      taskPrompt: '精炼前言文案、突出核心图表与素净底',
      knowledgeTitle: '虚拟策展编辑师',
      badgeName: '序言提纯章',
      hints: [
        '站在墙前最多停留半分钟，把长篇大论浓缩成三条要点。',
        '素净背景搭配清晰重点高亮，让观众轻松读懂展览主旨！'
      ],
      explanation: {
        summary: '展厅前言不是学术砖墙：短句要点、重点聚焦与素底最留人。',
        dailyTip: '发长文汇报或做PPT首页时，先给三行核心摘要再展开细节。',
        deepNote: '研究表明展厅观众在单块前言板上的平均停留时间仅约 20 秒。将深厚学术思考翻译为简练短要点、辅以高对比视觉焦点与安静底色，是对观众注意力最高级的尊重。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'preface_copy',
            label: '前言密度',
            initialOptionId: 'wall_essay_pref',
            options: [
              { id: 'wall_essay_pref', label: '万字论文', isBest: false, feedback: '密密麻麻一堵墙，观众绕道直接走人。' },
              { id: 'half_essay_pref', label: '删到一半', isBest: false, feedback: '短了些许，但仍缺抓人的核心句子。' },
              { id: 'short_key_pref', label: '三句要旨', isBest: true, feedback: '凝练有力，扫完瞬间读懂展览灵魂！' }
            ]
          },
          {
            id: 'preface_chart',
            label: '脉络图解',
            initialOptionId: 'rainbow_pref_ch',
            options: [
              { id: 'rainbow_pref_ch', label: '五彩乱画', isBest: false, feedback: '色块吵成一片，时间线根本捋不顺。' },
              { id: 'plain_pref_ch', label: '全灰扁平', isBest: false, feedback: '整洁却无重心，关键节点看不出来。' },
              { id: 'focus_pref_ch', label: '高亮节点', isBest: true, feedback: '只点亮核心转折期，脉络一眼就通！' }
            ]
          },
          {
            id: 'preface_bg',
            label: '展板底调',
            initialOptionId: 'neon_pref_bg',
            options: [
              { id: 'neon_pref_bg', label: '炫光底图', isBest: false, feedback: '背景杂乱刺眼，文字像浮在半空晃动。' },
              { id: 'cold_pref_bg', label: '冷硬灰面', isBest: false, feedback: '勉强能读，但缺乏展览温润气质。' },
              { id: 'clean_pref_bg', label: '温润米底', isBest: true, feedback: '纸感安静稳重，与画厅融为一体！' }
            ]
          }
        ]
      }
    },
    {
      id: 194,
      phase: 39,
      dimension: 'composition',
      title: '雕塑台三器稳三角',
      bossName: '孤立散石怪',
      bossTaunt: '三件器物排直线，像商店清仓货架！',
      taskPrompt: '安放第三件暖色器物，围出优雅三角',
      knowledgeTitle: '虚拟陈列造型师',
      badgeName: '三器韵律章',
      hints: [
        '展台四周留出干净边缘，别让器物滑到边沿显得惊险。',
        '让三件器物围成高低错落的黄金三角形，多角度都耐看！'
      ],
      explanation: {
        summary: '展台陈列三物成三角并留出边白，移步换景都能收获平衡感。',
        dailyTip: '家里玄关柜或餐边柜陈列摆件，试着用“一高一矮一小点缀”。',
        deepNote: '立体雕塑台需要接受 360° 审视，排成一字队列会在侧面显得单薄。三角形布局结合外围留白安全区，不仅赋予器物相互对话的呼应关系，也确保环绕走动时视觉重心始终安定。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          { id: 'plinth_edge_err', label: '边沿险落', xPercent: 85, yPercent: 22, isCorrect: false, feedback: '紧贴台边太危险，看着让人捏把汗。' },
          { id: 'plinth_line_err', label: '排成扁线', xPercent: 50, yPercent: 72, isCorrect: false, feedback: '死板排队无前后纵深，像超市货架。' },
          { id: 'plinth_tri_apex', label: '三角高点', xPercent: 50, yPercent: 38, isCorrect: true, feedback: '三器呼应成绝佳三角，移步皆是景！' },
          { id: 'plinth_pile_err', label: '左下堆挤', xPercent: 24, yPercent: 68, isCorrect: false, feedback: '全挤在一起遮挡彼此轮廓与肌理。' }
        ]
      }
    },
    {
      id: 195,
      phase: 39,
      dimension: 'expression',
      title: '主展厅动线彩排',
      bossName: '堵塞流线怪',
      bossTaunt: '作品挂得像仓库，看看观众往哪儿挤！',
      taskPrompt: '校准主厅挂画节奏、聚焦灯与素墙色',
      knowledgeTitle: '虚拟动线彩排师',
      badgeName: '主厅彩排章',
      hints: [
        '保证每件展品以视平线疏朗悬挂，给驻足留出呼吸距。',
        '用暖聚焦灯配温润莫兰迪墙，让整个主厅稳稳沉静下来！'
      ],
      explanation: {
        summary: '开幕前最后彩排，靠疏朗挂距、暖光聚焦与素墙色稳住气场。',
        dailyTip: '家里开聚会或做大展示前，站在门口退后三步检查整体留白。',
        deepNote: '大型双年展彩排往往是做“减法”的过程：撤掉拥挤的次要挂画、拉平起伏不齐的视平线、校准单点洗墙暖光，用安静克制的展陈秩序迎接每一位观众的目光。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'reh_space',
            label: '挂画间距',
            initialOptionId: 'crowd_reh_hang',
            options: [
              { id: 'crowd_reh_hang', label: '歪斜拥挤', isBest: false, feedback: '画框相互挤占打架，气场一下子塌掉。' },
              { id: 'tight_reh_hang', label: '偏密齐排', isBest: false, feedback: '虽然对齐了，但观众站前依然略局促。' },
              { id: 'museum_reh_hang', label: '视平疏朗', isBest: true, feedback: '留白恰到好处，每幅画都能好好呼吸！' }
            ]
          },
          {
            id: 'reh_light',
            label: '焦点射灯',
            initialOptionId: 'harsh_reh_lgt',
            options: [
              { id: 'harsh_reh_lgt', label: '闷暗发灰', isBest: false, feedback: '整体昏暗无神，画面细节全沉在灰里。' },
              { id: 'half_reh_lgt', label: '均匀白照', isBest: false, feedback: '明亮却缺层次，展品跳不出背景墙。' },
              { id: 'warm_reh_spot', label: '暖光聚焦', isBest: true, feedback: '聚光温柔托出画心，质感瞬间升华！' }
            ]
          },
          {
            id: 'reh_wall',
            label: '主墙色调',
            initialOptionId: 'loud_reh_wall',
            options: [
              { id: 'loud_reh_wall', label: '刺目艳墙', isBest: false, feedback: '艳丽底墙抢走所有目光，画作变陪衬。' },
              { id: 'cold_reh_wall', label: '冰冷灰墙', isBest: false, feedback: '理性克制却少了一丝艺术迎宾温度。' },
              { id: 'morandi_reh_wall', label: '雅致莫兰迪', isBest: true, feedback: '素雅温润托衬万象，大气磅礴！' }
            ]
          }
        ]
      }
    },

    // Phase 40 (196-200): 双年终章与总策展加冕
    {
      id: 196,
      phase: 40,
      dimension: 'daily',
      title: '典藏阅览角定格',
      bossName: '乱摊画册怪',
      bossTaunt: '收尾区没人看？画册线团全丢桌上！',
      taskPrompt: '整理尾厅阅览角：收线、立册、留绿意',
      knowledgeTitle: '虚拟尾厅收束师',
      badgeName: '尾声静角章',
      hints: [
        '藏起尾厅设备杂线，把典藏画册竖立排成整洁队列。',
        '保留干净托盘与一枝青绿，给观众最舒心的余韵句点！'
      ],
      explanation: {
        summary: '展厅尾声也要讲究秩序与呼吸，让感动在安静阅览中延续。',
        dailyTip: '每日工作结束花两分钟收桌，明天推开房门就会被秩序治愈。',
        deepNote: '优秀的观展体验讲究“豹尾收束”。哪怕到了离开前的最后一处图书角，依然保持藏线整洁、书脊对齐与一抹微绿留白，观众才会带着完整而温柔的美育余韵踏出展馆。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'end_cable',
            label: '设备走线',
            initialOptionId: 'tangle_end_wire',
            options: [
              { id: 'tangle_end_wire', label: '电线散落', isBest: false, feedback: '收尾区露出一团乱线，印象瞬间破功。' },
              { id: 'half_end_clip', label: '简单扎起', isBest: false, feedback: '规整了一点，但仍略显粗糙不够精致。' },
              { id: 'hide_end_neat', label: '隐藏理线', isBest: true, feedback: '干干净净无冗余，细节处处见用心！' }
            ]
          },
          {
            id: 'end_book',
            label: '画册归位',
            initialOptionId: 'pile_end_book',
            options: [
              { id: 'pile_end_book', label: '翻乱堆倒', isBest: false, feedback: '画册东倒西歪，很难提起翻阅欲望。' },
              { id: 'flat_end_stack', label: '厚叠一摞', isBest: false, feedback: '叠太高压损精装书封，拿取也不方便。' },
              { id: 'stand_end_row', label: '齐整立陈', isBest: true, feedback: '书脊齐列优雅大方，翻阅体验满分！' }
            ]
          },
          {
            id: 'end_corner',
            label: '余韵角落',
            initialOptionId: 'full_end_mess',
            options: [
              { id: 'full_end_mess', label: '杂物满塞', isBest: false, feedback: '传单纸杯堆满角，温柔气氛瞬间归零。' },
              { id: 'move_end_half', label: '暂挪一旁', isBest: false, feedback: '勉强腾空半角，仍缺精致收尾点缀。' },
              { id: 'tray_end_plant', label: '托盘绿意', isBest: true, feedback: '一角素盘配绿枝，余韵悠长超治愈！' }
            ]
          }
        ]
      }
    },
    {
      id: 197,
      phase: 40,
      dimension: 'composition',
      title: '开幕合影黄金位',
      bossName: '挤边合影怪',
      bossTaunt: '大家全挤左下角，展厅大片全浪费！',
      taskPrompt: '点选最舒展大气的开幕人像取景点',
      knowledgeTitle: '虚拟盛典取景师',
      badgeName: '开幕九宫章',
      hints: [
        '远离角落和底边裁切线，为展厅背景留足呼吸画幅。',
        '站上右上三分交点，人景彼此呼应成就经典合影！'
      ],
      explanation: {
        summary: '盛典纪念照稳站三分交点，人物神采与宏大背景相得益彰。',
        dailyTip: '重要场合合影打开九宫格，把主角眼睛轻对齐上方交点处。',
        deepNote: '走完 197 关后再回看最经典的三分法，你会发现大道至简：不需要复杂炫技，只要稳稳站在黄金交点、给画面两侧预留充足喘息，每一张日常记录都能定格成艺术作品。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          { id: 'gala_corner_low', label: '左下死角', xPercent: 14, yPercent: 80, isCorrect: false, feedback: '缩在死角太局促，像临时闯进画面。' },
          { id: 'gala_center_low', label: '正中贴底', xPercent: 50, yPercent: 78, isCorrect: false, feedback: '头顶空旷脚贴底，构图失掉了重心。' },
          { id: 'gala_right_thirds', label: '右上交点', xPercent: 66, yPercent: 34, isCorrect: true, feedback: '舒展落位黄金点，人景呼应超大气！' },
          { id: 'gala_edge_right', label: '右侧贴边', xPercent: 90, yPercent: 44, isCorrect: false, feedback: '紧靠右框边，随时有被裁出画的风险。' }
        ]
      }
    },
    {
      id: 198,
      phase: 40,
      dimension: 'composition',
      title: '终厅装置留白对峙',
      bossName: '压顶巨兽怪',
      bossTaunt: '把装置砸在左边缘，整座终厅都倾塌！',
      taskPrompt: '放置暖色配重小景，完成终厅均衡',
      knowledgeTitle: '虚拟均衡宗师',
      badgeName: '终厅天平章',
      hints: [
        '左侧宏大装置分量极重，需要右侧远端一抹温暖呼应。',
        '落在右侧约三分之二平衡点，终厅气场瞬间稳如磐石！'
      ],
      explanation: {
        summary: '终厅以静制重：大块深沉与小块温暖隔空对峙，成就宏大平衡。',
        dailyTip: '布置重要空间时先找最重的主景，再在斜对面放一件小亮点呼应。',
        deepNote: '大师级构图往往只靠两处元素隔空对话。让厚重体量盘踞左侧，让一枚高明度暖色锚点安守右侧黄金力臂，其间的巨大留白便不再空虚，而是充盈着令人屏息的空间张力。'
      },
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          { id: 'finale_left_heavy', label: '左侧压垮', xPercent: 22, yPercent: 64, isCorrect: false, feedback: '全压左边沉甸甸，终厅天平彻底翻啦。' },
          { id: 'finale_center_stick', label: '黏附太近', xPercent: 46, yPercent: 54, isCorrect: false, feedback: '没有拉开呼吸跨度，右边空虚无托举。' },
          { id: 'finale_right_poise', label: '右侧稳秤', xPercent: 70, yPercent: 58, isCorrect: true, feedback: '隔空呼应稳如磐石，留白都带着张力！' },
          { id: 'finale_edge_slip', label: '贴边险滑', xPercent: 92, yPercent: 60, isCorrect: false, feedback: '偏出视觉安全区，平衡感一下就断了。' }
        ]
      }
    },
    {
      id: 199,
      phase: 40,
      dimension: 'expression',
      title: '双年主海报终定稿',
      bossName: '标题失踪怪',
      bossTaunt: '所有字一般大挤满屏，谁找得到展名！',
      taskPrompt: '排出主次阶梯、分组留隙与单一焦点',
      knowledgeTitle: '虚拟海报终审官',
      badgeName: '双年海报章',
      hints: [
        '大展主海报要让路人在马路对面三秒读懂展名与日期。',
        '用清晰字阶、成组卡片和唯一亮标，干脆利落压住场面！'
      ],
      explanation: {
        summary: '主次字阶、成组留隙与唯一高亮，是一切好海报告别喧哗的铁律。',
        dailyTip: '无论做生日请柬还是活动传单，定稿前把非重点缩回一半试试。',
        deepNote: '这正是双年展临门一脚的终审原则：所有视觉手法最终都服务于“清晰而温柔地传递”。删繁就简、拉开主次、留出呼吸，一张不吼不叫的海报反而拥有最持久的号召力。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'final_poster_scale',
            label: '标题阶梯',
            initialOptionId: 'flat_final_p',
            options: [
              { id: 'flat_final_p', label: '平庸同号', isBest: false, feedback: '主展名淹没在正文里，路过根本没看见。' },
              { id: 'chaotic_final_p', label: '杂字体乱排', isBest: false, feedback: '风格东拼西凑，白白拉低双年展格调。' },
              { id: 'clear_final_p', label: '主次阶梯', isBest: true, feedback: '大展名铿锵有力，副标优雅承接视线！' }
            ]
          },
          {
            id: 'final_poster_group',
            label: '展讯成组',
            initialOptionId: 'wall_final_p',
            options: [
              { id: 'wall_final_p', label: '文字堵墙', isBest: false, feedback: '展期地址挤作一团，扫一眼直接放弃。' },
              { id: 'scatter_final_p', label: '散落飘移', isBest: false, feedback: '没对齐的展讯显得慌乱，毫无权威感。' },
              { id: 'grouped_final_p', label: '分组留隙', isBest: true, feedback: '时间地点清晰成卡，一秒记全要点！' }
            ]
          },
          {
            id: 'final_poster_accent',
            label: '核心焦点',
            initialOptionId: 'all_red_final_p',
            options: [
              { id: 'all_red_final_p', label: '全版标红', isBest: false, feedback: '全红喧嚣失控，重点反被自己淹没。' },
              { id: 'no_contrast_final_p', label: '浅灰隐形', isBest: false, feedback: '太弱缺乏记忆锚点，远看几乎一片白。' },
              { id: 'single_focal_final_p', label: '单点亮标', isBest: true, feedback: '只亮出关键预约日期，高级又醒目！' }
            ]
          }
        ]
      }
    },
    {
      id: 200,
      phase: 40,
      dimension: 'daily',
      secondaryDimension: 'color',
      title: '双年总策展终极加冕',
      bossName: '审美混沌王',
      bossTaunt: '两百关终极混沌来袭！看你如何统领全局！',
      taskPrompt: '统筹挂距、戏剧布光与素墙，加冕总策展',
      knowledgeTitle: '虚拟双年总策展',
      badgeName: '紫荆双年总章',
      hints: [
        '博物馆级视平疏朗挂距，让每件作品都拥有尊严与呼吸。',
        '暖光聚焦配温润莫兰迪展墙，把最高审美敬意献给观众！'
      ],
      explanation: {
        summary: '200关融会贯通：以克制秩序、温暖光影与宽容留白拥抱日常之美。',
        dailyTip: '恭喜圆满通关！从今天起把衣橱、书桌与相册都当作你的生活展厅。',
        deepNote: '从第 1 关暖茶破冰到第 200 关双年总策展，你走过了色彩、构图、层级、无障碍、数字界面与城市更新的完整美育星河。真正的大师从不炫耀繁复技巧，而是怀着对生活的善意，用秩序与留白点亮平凡日常。'
      },
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'biennale_space',
            label: '终厅秩序',
            initialOptionId: 'crowd_biennale_hang',
            options: [
              { id: 'crowd_biennale_hang', label: '歪斜堆塞', isBest: false, feedback: '作品挤成杂货仓库，辜负了两百关修行。' },
              { id: 'tight_biennale_hang', label: '齐排过密', isBest: false, feedback: '整齐有余但呼吸不足，缺了一分大气。' },
              { id: 'museum_eye_biennale', label: '视平留白', isBest: true, feedback: '舒朗恢宏如殿堂，每件作品熠熠生辉！' }
            ]
          },
          {
            id: 'biennale_light',
            label: '三层光幕',
            initialOptionId: 'harsh_dark_biennale',
            options: [
              { id: 'harsh_dark_biennale', label: '昏暗平闷', isBest: false, feedback: '光影塌陷失掉仪式感，终厅缺少灵魂。' },
              { id: 'half_plain_biennale', label: '均匀白照', isBest: false, feedback: '虽看得清，却托不起总展的戏剧张力。' },
              { id: 'warm_spot_biennale', label: '暖光聚心', isBest: true, feedback: '三道暖光如星河落台，全场屏息凝神！' }
            ]
          },
          {
            id: 'biennale_wall',
            label: '展厅基调',
            initialOptionId: 'loud_chaos_biennale',
            options: [
              { id: 'loud_chaos_biennale', label: '喧嚣艳墙', isBest: false, feedback: '刺眼红墙淹没所有作品，终章瞬间失衡。' },
              { id: 'cold_raw_biennale', label: '冷漠灰面', isBest: false, feedback: '略显疏离高冷，少了艺术回归生活的暖。' },
              { id: 'morandi_calm_biennale', label: '莫兰迪雅墙', isBest: true, feedback: '温润克制托举万象，双年总展圆满加冕！' }
            ]
          }
        ]
      }
    }
  ];

  ArtQuestRPG.registerLevels(LEVELS_141_200);
})(typeof globalThis !== 'undefined' ? globalThis : window);

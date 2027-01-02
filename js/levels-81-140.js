(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG;
  if (!ArtQuestRPG || typeof ArtQuestRPG.registerLevels !== 'function') {
    throw new Error('levels-81-140.js 需在 core-contract.js 之后加载');
  }

  const LEVELS_81_140 = [
    // =========================================================================
    // 第五章（81–100，第17–20期）：家居软装与空间氛围
    // =========================================================================
    {
      id: 81,
      phase: 17,
      dimension: 'color',
      title: '显大十平的墙面灰',
      bossName: '闷黑逼墙怪',
      bossTaunt: '墙漆刷成暗猪肝，客厅秒变储藏间！',
      taskPrompt: '调节墙漆三项滑块，调出显大又温润的暖米灰',
      knowledgeTitle: '虚拟空间设色师',
      badgeName: '奶油灰墙色卡章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '墙漆色相', min: 10, max: 240, step: 1, initial: 215, unit: '°' },
          { id: 'saturation', label: '墙漆鲜度', min: 4, max: 85, step: 1, initial: 66, unit: '%' },
          { id: 'lightness', label: '墙漆明度', min: 28, max: 92, step: 1, initial: 40, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 28,
              max: 56,
              lowFeedback: '偏橙发红显燥热，往右微调到暖米黄区',
              highFeedback: '偏冷发绿像地下室，往左拉回暖米调'
            },
            {
              controlId: 'saturation',
              min: 8,
              max: 24,
              lowFeedback: '过于死白缺温度，加一点点暖灰肌理',
              highFeedback: '颜色太艳显拥挤，往左降低饱和度'
            },
            {
              controlId: 'lightness',
              min: 66,
              max: 86,
              lowFeedback: '墙色太暗压层高，往上提亮放宽视线',
              highFeedback: '亮到反光刺眼啦，略收一点柔光感'
            }
          ]
        },
        samplePassValues: { hue: 42, saturation: 16, lightness: 76 },
        sampleFailValues: { hue: 42, saturation: 68, lightness: 76 }
      },
      hints: [
        '显大的墙色遵循“暖调、低饱和、高明度”三原则。',
        '色相留在30°～55°暖米区，饱和度压低到24%以内。'
      ],
      explanation: {
        summary: '高明度低饱和暖米灰能漫反射光线，视觉拉宽小户型。',
        dailyTip: '刷墙先买试色卡刷在白纸上，早晚阳光和灯光下各看一次。',
        deepNote:
          '大面积墙面占室内视觉约六成。高明度（66%～86%）增强光线反射使边界退后；将饱和度克制在8%～24%可避开“发黄显土”陷阱，即使面积再大也耐看舒展。'
      }
    },
    {
      id: 82,
      phase: 17,
      dimension: 'daily',
      title: '北欧客厅的60比30比10',
      bossName: '满屋花毯怪',
      bossTaunt: '墙面沙发全铺满大碎花，越花越喜庆！',
      taskPrompt: '拨动三条滑块，让客厅回归稳重又灵动的配比',
      knowledgeTitle: '虚拟客厅配比师',
      badgeName: '原木客厅比例章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '浅墙基底', min: 25, max: 80, step: 1, initial: 32, unit: '%' },
          { id: 'subShare', label: '木色家具', min: 10, max: 55, step: 1, initial: 48, unit: '%' },
          { id: 'accentVivid', label: '跳色抱枕', min: 15, max: 95, step: 1, initial: 20, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'mainShare',
              min: 54,
              max: 66,
              lowFeedback: '浅底太少空间发闷，拉高墙地留白占比',
              highFeedback: '全屋太空泛寡淡，给家具留出呼吸权重'
            },
            {
              controlId: 'subShare',
              min: 25,
              max: 35,
              lowFeedback: '主体家具偏弱，客厅显得轻飘没根基',
              highFeedback: '重色家具占太满，视线没有透气出口'
            },
            {
              controlId: 'accentVivid',
              min: 62,
              max: 88,
              lowFeedback: '抱枕太暗淡，像忘了加灵魂的一句标点',
              highFeedback: '点缀太炸眼啦，往回收一收更显质感'
            }
          ]
        },
        samplePassValues: { mainShare: 60, subShare: 30, accentVivid: 75 },
        sampleFailValues: { mainShare: 78, subShare: 14, accentVivid: 22 }
      },
      hints: [
        '墙顶地算作背景大块，先把浅墙基底推到六成附近。',
        '沙发原木控制在三成，再给小抱枕留出鲜活跳色。'
      ],
      explanation: {
        summary: '硬装占60%守住底色，大件占30%稳重心，小物10%提神。',
        dailyTip: '换季不想大动干戈，只换抱枕套和盖毯就能刷新整间客厅。',
        deepNote:
          '软装翻车多半源自大件家具配色过多。把60%留给墙顶地素色、30%交给沙发窗帘地毯建立材质秩序，最后用10%低成本软装跳色，既省钱又方便随季节迭代。'
      }
    },
    {
      id: 83,
      phase: 17,
      dimension: 'composition',
      title: '玄关一进门看什么',
      bossName: '挡道鞋柜怪',
      bossTaunt: '门一推开正撞黑墙，谁也别想舒心进屋！',
      taskPrompt: '选出最有纵深与迎宾感的入户廊道视角',
      knowledgeTitle: '虚拟动线引景师',
      badgeName: '迎宾长廊引导章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          {
            id: 'entry_wall_block',
            visualVariant: 'wall_block',
            title: '一堵死墙',
            isCorrect: false,
            feedback: '开门就被墙面顶住视线，压抑又显局促。'
          },
          {
            id: 'entry_tilt_mess',
            visualVariant: 'tilt_dizzy',
            title: '歪斜动线',
            isCorrect: false,
            feedback: '柜体与地砖方向斜打架，进门先晕三分。'
          },
          {
            id: 'entry_converg_light',
            visualVariant: 'converg_path',
            title: '光影引路',
            isCorrect: true,
            feedback: '透视线顺着柔光收向端景，回家仪式感满分！'
          },
          {
            id: 'entry_pole_clutter',
            visualVariant: 'pole_chaotic',
            title: '立柱遮挡',
            isCorrect: false,
            feedback: '竖杆杂物切碎视线，显得零乱且绊脚。'
          }
        ]
      },
      hints: [
        '入户玄关像序言，最好把视线自然引向室内最亮的端景。',
        '找那张两边线条收拢、尽头透着柔和光线的画面。'
      ],
      explanation: {
        summary: '玄关用汇聚线条搭配亮端景，开门瞬间拉长空间景深。',
        dailyTip: '过道尽头挂一幅亮画或摆一盏暖壁灯，狭长户型立马变通透。',
        deepNote:
          '室内设计中的“对景”手法借助地板拼缝、踢脚线和顶灯形成的汇聚引导线，将视线顺滑牵引至端景焦点，从而弱化走廊压迫感并强化归家情绪缓冲。'
      }
    },
    {
      id: 84,
      phase: 17,
      dimension: 'daily',
      title: '告别惨白客厅吸顶灯',
      bossName: '诊所惨白怪',
      bossTaunt: '6500K大白灯一开，沙发像牙科候诊室！',
      taskPrompt: '重配客厅三层照明，找回电影感柔暖晚间光',
      knowledgeTitle: '虚拟灯光氛围师',
      badgeName: '三层柔光灯影章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'ambient_base',
            label: '环境底光',
            initialOptionId: 'harsh_cold_top',
            options: [
              {
                id: 'harsh_cold_top',
                label: '惨白顶灯',
                isBest: false,
                feedback: '冷白大平光抹平阴影，全屋显得冷硬扁平。'
              },
              {
                id: 'dim_off_top',
                label: '全黑摸黑',
                isBest: false,
                feedback: '完全不开底光对比过猛，起夜走动易磕碰。'
              },
              {
                id: 'warm_soft_base',
                label: '柔暖漫射',
                isBest: true,
                feedback: '低亮度暖色底光温柔兜底，空间一下松弛！'
              }
            ]
          },
          {
            id: 'task_reading',
            label: '功能阅光',
            initialOptionId: 'none_task',
            options: [
              {
                id: 'none_task',
                label: '无阅读灯',
                isBest: false,
                feedback: '看书刷手机全靠猜，时间久了眼睛发酸。'
              },
              {
                id: 'glare_cold_lamp',
                label: '刺冷射灯',
                isBest: false,
                feedback: '冷光直射瞳孔太刺眼，破坏温馨晚间情绪。'
              },
              {
                id: 'warm_floor_lamp',
                label: '暖光落地',
                isBest: true,
                feedback: '沙发旁暖灯划出阅读岛，安心又治愈！'
              }
            ]
          },
          {
            id: 'accent_wall',
            label: '氛围洗墙',
            initialOptionId: 'none_accent',
            options: [
              {
                id: 'none_accent',
                label: '墙面死黑',
                isBest: false,
                feedback: '没有重点光影层次，挂画和墙面闷成一块。'
              },
              {
                id: 'neon_purple_wall',
                label: '霓虹紫彩',
                isBest: false,
                feedback: 'KTV紫光太跳戏，回家很难彻底放松下来。'
              },
              {
                id: 'warm_wash_art',
                label: '柔暖洗画',
                isBest: true,
                feedback: '轻柔暖弧抚亮挂画，客厅立刻有了呼吸！'
              }
            ]
          }
        ]
      },
      hints: [
        '好灯光不靠一盏大灯硬照，而靠基础光、功能光与氛围光叠合。',
        '色温统一偏暖黄，让视线自然落在沙发与装饰画上。'
      ],
      explanation: {
        summary: '环境光兜底、功能光照明、氛围光勾层次，家才有了温度。',
        dailyTip: '晚间客厅关掉主灯，只开落地灯和洗墙灯，幸福感立刻翻倍。',
        deepNote:
          '单一高色温吸顶灯会产生“无影平光”，削弱家具的立体质感。采用3000K左右暖色温并建立“高—中—低”三层光源，能让暗部柔退、亮部聚拢，营造安宁包裹感。'
      }
    },
    {
      id: 85,
      phase: 17,
      dimension: 'composition',
      title: '茶几摆件的三角稳阵',
      bossName: '排排坐扁怪',
      bossTaunt: '香薰茶杯纸巾全排一字长蛇阵，整齐死板！',
      taskPrompt: '点选摆件落点，帮圆茶几组成高低错落三角',
      knowledgeTitle: '虚拟台面陈列官',
      badgeName: '圆几三角香氛章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          {
            id: 'edge_spill_drop',
            label: '桌沿险坠',
            xPercent: 85,
            yPercent: 20,
            isCorrect: false,
            feedback: '快滑出桌面边缘啦，路过衣袖一蹭就会摔。'
          },
          {
            id: 'flat_line_row',
            label: '一字排开',
            xPercent: 50,
            yPercent: 72,
            isCorrect: false,
            feedback: '排成扁直一行像队列检查，缺乏柔和层次。'
          },
          {
            id: 'tri_top_anchor',
            label: '三角顶点',
            xPercent: 50,
            yPercent: 39,
            isCorrect: true,
            feedback: '稳落中心偏上交点，三件器物呼应超耐看！'
          },
          {
            id: 'bottom_left_pile',
            label: '挤在左下',
            xPercent: 25,
            yPercent: 68,
            isCorrect: false,
            feedback: '全都挤成一团，拿杯子都怕碰倒花瓶。'
          }
        ]
      },
      hints: [
        '桌面外沿留出两指以上空白，器物才不会显得摇摇欲坠。',
        '让三组器物在盘心围成三角形，既稳重又留出操作空位。'
      ],
      explanation: {
        summary: '茶几用“外圈留白+内圈三角”摆法，随手放都像样板间。',
        dailyTip: '先放一个浅托盘框住零碎小物，再配高枝花与矮香薰成三角。',
        deepNote:
          '视觉收纳的核心是“集散控制”。借托盘制造边界留白，再以三点不等边三角形安排高（花器）、中（杯盏）、低（香薰或书册），视线流转饱满而不拥挤。'
      }
    },
    {
      id: 86,
      phase: 18,
      dimension: 'color',
      title: '壁炉旁的冬日茶角',
      bossName: '冰窖蓝灯怪',
      bossTaunt: '大冬天还要开冷蓝氛围灯，抖着喝茶吧！',
      taskPrompt: '向左调暖色温，再收柔和度营造壁炉旁暖角',
      knowledgeTitle: '虚拟暖光调酒师',
      badgeName: '壁炉琥珀茶盏章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '角灯色温', min: 15, max: 220, step: 1, initial: 198, unit: '°' },
          { id: 'saturation', label: '光色柔和', min: 15, max: 95, step: 1, initial: 86, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 22,
              max: 48,
              lowFeedback: '太红像烧烤炭火，往右微移到温和琥珀',
              highFeedback: '还是偏冷发青，继续往左拉向暖橙区'
            },
            {
              controlId: 'saturation',
              min: 44,
              max: 72,
              lowFeedback: '光色太淡像没通电，再添一点琥珀暖意',
              highFeedback: '饱和太高显闷燥，往左收柔和才舒心'
            }
          ]
        },
        samplePassValues: { hue: 34, saturation: 58 },
        sampleFailValues: { hue: 32, saturation: 92 }
      },
      hints: [
        '想让人待着不想走，色相需要落在22°～48°的琥珀暖段。',
        '别忘了收住饱和度，过艳的橘光久看反而躁热发累。'
      ],
      explanation: {
        summary: '低饱和琥珀色光线最能模拟壁炉余温，让人卸下防备。',
        dailyTip: '冬日书角换一只2700K～3000K低瓦数磨砂灯泡，暖意立现。',
        deepNote:
          '人体昼夜节律对蓝光敏感。傍晚降低色温并控制色纯度，可减少视觉刺激，触发大脑对“篝火安全感”的本能联想，显著提升居家放松度。'
      }
    },
    {
      id: 87,
      phase: 18,
      dimension: 'daily',
      title: '助眠卧室低彩公式',
      bossName: '荧光床品怪',
      bossTaunt: '大红大紫荧光床单铺起来，失眠算我输！',
      taskPrompt: '调整床品主题三项滑块，调出助眠的雾灰蓝调',
      knowledgeTitle: '虚拟眠境配色师',
      badgeName: '雾蓝棉麻枕套章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '织物色相', min: 150, max: 320, step: 1, initial: 292, unit: '°' },
          { id: 'saturation', label: '染色鲜度', min: 5, max: 85, step: 1, initial: 72, unit: '%' },
          { id: 'lightness', label: '织物明度', min: 25, max: 90, step: 1, initial: 34, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 188,
              max: 222,
              lowFeedback: '偏青绿显得微凉，往右挪到宁静雾蓝区',
              highFeedback: '偏紫粉太活泼刺激，往左拉回清透蓝灰'
            },
            {
              controlId: 'saturation',
              min: 10,
              max: 28,
              lowFeedback: '近乎死灰没生机，加一点棉麻蓝调透气',
              highFeedback: '染色太艳刺激神经，往左收成柔和灰蓝'
            },
            {
              controlId: 'lightness',
              min: 52,
              max: 76,
              lowFeedback: '床品过暗显压抑，适度提亮更觉干爽',
              highFeedback: '太亮太白易刺眼，稍微压暗助于入眠'
            }
          ]
        },
        samplePassValues: { hue: 204, saturation: 18, lightness: 64 },
        sampleFailValues: { hue: 204, saturation: 70, lightness: 64 }
      },
      hints: [
        '静谧卧室宜选蓝灰冷调，色相落在188°～222°之间最沉静。',
        '把饱和度降到28%以下、明度稳在中等偏亮，像云雾一样轻。'
      ],
      explanation: {
        summary: '低饱和雾蓝配适中明度，能悄然放慢视觉心跳帮助入睡。',
        dailyTip: '卧室窗帘与四件套尽量选水洗棉麻雾感色，避开亮面化纤艳色。',
        deepNote:
          '颜色的心理唤醒度主要由饱和度决定。卧室不必强求纯白，掺入灰调的蓝绿系（饱和度10%～28%）既保留清洁空气感，又降低了视网膜接收的高对比刺激。'
      }
    },
    {
      id: 88,
      phase: 18,
      dimension: 'composition',
      title: '大沙发与边几配重',
      bossName: '偏沉塌边怪',
      bossTaunt: '巨型大沙发全怼左边，右边空荡荡吹冷风！',
      taskPrompt: '点选暖色边几落点，稳稳托住左侧大沙发重量',
      knowledgeTitle: '虚拟平衡软装官',
      badgeName: '沙发落地灯天平',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          {
            id: 'sofa_left_jam',
            label: '左侧扎堆',
            xPercent: 20,
            yPercent: 62,
            isCorrect: false,
            feedback: '全堆在左侧重物旁，客厅像往左倾倒啦。'
          },
          {
            id: 'sofa_close_stick',
            label: '贴紧扶手',
            xPercent: 45,
            yPercent: 52,
            isCorrect: false,
            feedback: '紧贴主位没拉出力臂，右侧依旧空得慌。'
          },
          {
            id: 'sofa_right_balance',
            label: '右远配重',
            xPercent: 72,
            yPercent: 58,
            isCorrect: true,
            feedback: '暖色小边几远端压秤，整面墙稳如天平！'
          },
          {
            id: 'sofa_wall_edge',
            label: '紧贴边角',
            xPercent: 92,
            yPercent: 60,
            isCorrect: false,
            feedback: '缩到门框死角里，起不到呼应承托作用。'
          }
        ]
      },
      hints: [
        '深色大沙发像左边的大树，需要右侧暖亮小物远距离压秤。',
        '试着点选右侧约三分之二处的落点，让空间重心居中。'
      ],
      explanation: {
        summary: '重物不必对称复制，右侧小而亮的暖色家具就能托平画面。',
        dailyTip: '深色三人位沙发旁配一盏轻巧钓鱼灯或陶土圆几，立刻灵动。',
        deepNote:
          '视觉力学遵循杠杆原理：深色大体积家具力矩大；在对侧更远处放置高明度暖色小单品，凭借较长“力臂”和色彩吸引力即可抵消倾斜感，避免呆板对称。'
      }
    },
    {
      id: 89,
      phase: 18,
      dimension: 'expression',
      title: '圆润家具的温柔暗示',
      bossName: '尖角磕碰怪',
      bossTaunt: '家里全是锋利尖刺金属架，走路提心吊胆！',
      taskPrompt: '选出最有松弛包裹感的客厅家居符号原型',
      knowledgeTitle: '虚拟触感造型师',
      badgeName: '圆弧云朵沙发章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          {
            id: 'furn_sharp_metal',
            visualVariant: 'sharp_spike',
            title: '锋利尖角',
            isCorrect: false,
            feedback: '锐角造型带来警惕心理，看着累也易磕碰。'
          },
          {
            id: 'furn_round_cloud',
            visualVariant: 'round_soft',
            title: '圆弧包裹',
            isCorrect: true,
            feedback: '柔润圆弧传递拥抱与安全，回家只想瘫进去！'
          },
          {
            id: 'furn_rigid_box',
            visualVariant: 'square_rigid',
            title: '生硬铁箱',
            isCorrect: false,
            feedback: '横平竖直过于办公化，少了居家的柔软呼吸。'
          },
          {
            id: 'furn_arrow_peak',
            visualVariant: 'triangle_arrow',
            title: '冲顶三角',
            isCorrect: false,
            feedback: '方向感太冲像在催促赶路，不利于放松休息。'
          }
        ]
      },
      hints: [
        '闭上眼想哪种线条最像云朵和拥抱，没有棱角攻击性。',
        '柔和的圆形与弧线天然带有亲和、治愈与安全心理暗示。'
      ],
      explanation: {
        summary: '圆弧轮廓软化冷硬空间，让客厅自带放松包裹的情绪场。',
        dailyTip: '方正户型里混搭圆茶几、拱门或弧形落地镜，生硬感立减。',
        deepNote:
          '形状心理学指出，人类大脑潜意识将锐角联系到荆棘与危险，而将曲线与圆弧联系到鹅卵石、花朵与拥抱。适度引入圆润软装能显著降低空间紧张度。'
      }
    },
    {
      id: 90,
      phase: 18,
      dimension: 'daily',
      title: '床头柜清零计划',
      bossName: '电线蜘蛛怪',
      bossTaunt: '充电线绕满床头堆成山，睡前看一眼心烦！',
      taskPrompt: '整理三项角落设定，找回舒心清净的睡前桌角',
      knowledgeTitle: '虚拟整洁收纳官',
      badgeName: '无尘床头灯影章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'night_cable',
            label: '充电线缆',
            initialOptionId: 'tangle_wires',
            options: [
              {
                id: 'tangle_wires',
                label: '乱缠打结',
                isBest: false,
                feedback: '线头垂满桌面落灰显乱，摸手机总缠手。'
              },
              {
                id: 'half_clip_wire',
                label: '半露捆绑',
                isBest: false,
                feedback: '勉强捆住但线团露在外面，视觉仍显拖沓。'
              },
              {
                id: 'hide_tray_neat',
                label: '线槽隐藏',
                isBest: true,
                feedback: '顺进暗槽只留接口，桌面瞬间清爽利落！'
              }
            ]
          },
          {
            id: 'night_book',
            label: '睡前书册',
            initialOptionId: 'pile_mess_book',
            options: [
              {
                id: 'pile_mess_book',
                label: '东倒西歪',
                isBest: false,
                feedback: '翻开盖着摞得像小山，占地方也伤书脊。'
              },
              {
                id: 'flat_stack_book',
                label: '平叠两本',
                isBest: false,
                feedback: '虽能凑合，抽底下的书总容易哗啦塌掉。'
              },
              {
                id: 'stand_row_book',
                label: '书挡立齐',
                isBest: true,
                feedback: '垂直立放书脊齐整，随抽随放超优雅！'
              }
            ]
          },
          {
            id: 'night_item',
            label: '桌面杂物',
            initialOptionId: 'full_mess_items',
            options: [
              {
                id: 'full_mess_items',
                label: '杂物堆满',
                isBest: false,
                feedback: '水杯发圈护手霜挤满台面，关灯易碰翻。'
              },
              {
                id: 'move_half_items',
                label: '挪走一半',
                isBest: false,
                feedback: '空出一角但零碎物仍在散落，耐看度不够。'
              },
              {
                id: 'clear_plant_tray',
                label: '托盘绿植',
                isBest: true,
                feedback: '小物归入托盘配一枝绿意，睡前一眼治愈！'
              }
            ]
          }
        ]
      },
      hints: [
        '先治“视觉噪点之王”：把垂在外面乱窜的充电线藏进线槽。',
        '书本垂直立齐，零碎小物用小托盘收束并留出大块台面。'
      ],
      explanation: {
        summary: '隐线、立书、收托盘三步走，凌乱床头瞬间化作静心角。',
        dailyTip: '卧室床头只保留灯、书和水杯，手机充电线从柜后走暗线。',
        deepNote:
          '杂乱感大多源于“高对比细碎线条”（如散乱电线和花色小包装）。将线缆隐藏于视觉盲区，利用几何托盘合并零散物件，能把认知噪音降到最低。'
      }
    },
    {
      id: 91,
      phase: 19,
      dimension: 'composition',
      title: '给客厅窗景加画框',
      bossName: '平淡白窗怪',
      bossTaunt: '帘子拉一半光秃秃，窗外绿树全被切断啦！',
      taskPrompt: '点选暖灯焦点落点，借拱窗把远山竹影框成画',
      knowledgeTitle: '虚拟借景画框师',
      badgeName: '拱窗借景灯笼章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          {
            id: 'frame_wall_blocked',
            label: '窗框暗角',
            xPercent: 14,
            yPercent: 22,
            isCorrect: false,
            feedback: '躲进深色窗框边缘，光晕全被遮挡看不见。'
          },
          {
            id: 'frame_dead_mid',
            label: '正中挡山',
            xPercent: 50,
            yPercent: 52,
            isCorrect: false,
            feedback: '刚好糊在远山正中央，景深层次被压扁了。'
          },
          {
            id: 'frame_thirds_glow',
            label: '右下三分',
            xPercent: 64,
            yPercent: 38,
            isCorrect: true,
            feedback: '轻点右上方景深交点，近竹远山层层呼应！'
          },
          {
            id: 'frame_bottom_hide',
            label: '贴近窗台',
            xPercent: 52,
            yPercent: 84,
            isCorrect: false,
            feedback: '落得太低贴死底边，没法和竹枝远山对话。'
          }
        ]
      },
      hints: [
        '拱形深色窗框是天然画框，点缀物不要挡住正中远山。',
        '试着落在框内右上方黄金区，形成近竹—中灯—远山三层。'
      ],
      explanation: {
        summary: '利用门窗轮廓作前景画框，让窗外风景成为家里的动态挂画。',
        dailyTip: '窗帘别遮住玻璃边缘，尽量挂满墙到顶，既拉层高又框住蓝天。',
        deepNote:
          '框景是中式园林与现代住宅共用的纵深利器：前景深色窗框界定边界并压暗周边干扰，中景绿植与点缀光过渡，远景山水拉开呼吸距离，瞬间产生三维立体感。'
      }
    },
    {
      id: 92,
      phase: 19,
      dimension: 'daily',
      title: '抱枕配色的降噪术',
      bossName: '糖果炸枕怪',
      bossTaunt: '红橙黄绿紫十个抱枕堆沙发，客人没处坐！',
      taskPrompt: '选出颜色不超过三种、耐看又舒服的织物配色',
      knowledgeTitle: '虚拟软装织物官',
      badgeName: '棉麻三色抱枕章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          {
            id: 'pillow_rainbow',
            visualVariant: 'rainbow_pile',
            title: '五彩糖果',
            isCorrect: false,
            feedback: '色相太多彼此打架，沙发瞬间变成游乐场。'
          },
          {
            id: 'pillow_gray_dull',
            visualVariant: 'gray_dull',
            title: '死灰一片',
            isCorrect: false,
            feedback: '全是低对比暗灰，客厅像刚下完雨没放晴。'
          },
          {
            id: 'pillow_clean_three',
            visualVariant: 'clean_three',
            title: '三色呼应',
            isCorrect: true,
            feedback: '米白雾蓝配陶土棕，温润干净又有记忆点！'
          },
          {
            id: 'pillow_clash_neon',
            visualVariant: 'clash_neon',
            title: '艳色硬撞',
            isCorrect: false,
            feedback: '高纯红绿正面硬碰，看久了视觉容易紧张。'
          }
        ]
      },
      hints: [
        '软装织物同样讲究克制：主色+中性打底+一抹暖色点睛。',
        '选那套既有米白呼吸感，又有陶土暖色呼应的三色组合。'
      ],
      explanation: {
        summary: '抱枕与盖毯控制在三色内，再用素面配暗纹增加细腻度。',
        dailyTip: '想选稳妥抱枕：两个纯色大枕+一个细条纹或陶土小腰枕。',
        deepNote:
          '织物面积虽小但位于客厅视线正中央。通过“三色呼应法”并辅以不同织法（棉麻、羊羔绒、灯芯绒）制造肌理差，远比盲目叠加彩色更显高级质感。'
      }
    },
    {
      id: 93,
      phase: 19,
      dimension: 'expression',
      title: '家政标签的清晰美学',
      bossName: '迷雾浅字怪',
      bossTaunt: '白盒印浅灰小字，找个调料罐全靠闻味道！',
      taskPrompt: '拉开底色与文字明度差，让收纳标签远看秒认',
      knowledgeTitle: '虚拟清晰标识师',
      badgeName: '明暗反差标牌章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '标牌底亮', min: 8, max: 96, step: 1, initial: 52, unit: '%' },
          { id: 'textLightness', label: '文字明亮', min: 8, max: 96, step: 1, initial: 66, unit: '%' },
          { id: 'guideHue', label: '分类色带', min: 0, max: 355, step: 1, initial: 162, unit: '°' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'bgLightness',
              min: 10,
              max: 26,
              lowFeedback: '底色过暗糊成黑块，略微提亮保留层次',
              highFeedback: '底色不够深沉，浅色字浮在上面容易糊'
            },
            {
              controlId: 'textLightness',
              min: 84,
              max: 96,
              lowFeedback: '文字还不够亮，夜晚弱光下容易看岔',
              highFeedback: '太亮略溢出边框，微调回柔和乳白区'
            },
            {
              controlId: 'guideHue',
              min: 135,
              max: 175,
              lowFeedback: '偏黄绿显得杂乱，往右调到清爽青绿区',
              highFeedback: '偏青蓝冷硬了些，往左拉回温润鼠尾草'
            }
          ],
          minDiff: {
            higherId: 'textLightness',
            lowerId: 'bgLightness',
            minDiff: 62,
            failFeedback: '字和底明度差不够62%，远看还是糊成一片！'
          }
        },
        samplePassValues: { bgLightness: 18, textLightness: 92, guideHue: 155 },
        sampleFailValues: { bgLightness: 48, textLightness: 68, guideHue: 155 }
      },
      hints: [
        '高对比的核心是“压深底色、提亮文字”，明度差至少拉到62%。',
        '分类条选温和的鼠尾草青绿，既清爽又不会抢走文字焦点。'
      ],
      explanation: {
        summary: '文字与底色明度差越大越好读，分类色条只做辅助引导。',
        dailyTip: '家里药盒和调料罐贴标签，优先深底白字或纯白底深墨字。',
        deepNote:
          '无障碍设计标准（WCAG）以相对亮度比衡量可读性。在厨房、玄关等低光角落，将背景明度压低至10%～26%、文字提亮至84%～96%，老人孩子都能一眼辨清。'
      }
    },
    {
      id: 94,
      phase: 19,
      dimension: 'expression',
      title: '装饰画墙别塞满',
      bossName: '满墙贴画怪',
      bossTaunt: '白墙留一丝空就浪费，海报贴纸铺满天花板！',
      taskPrompt: '选出最有美术馆呼吸感的沙发背景墙装裱方案',
      knowledgeTitle: '虚拟挂画留白师',
      badgeName: '画框留白山影章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          {
            id: 'wall_crowded_ads',
            visualVariant: 'crowded_loud',
            title: '贴满花哨',
            isCorrect: false,
            feedback: '满墙色块相互争抢，走进客厅脑袋嗡嗡响。'
          },
          {
            id: 'wall_poetic_clean',
            visualVariant: 'clean_poetic',
            title: '素底留白',
            isCorrect: true,
            feedback: '大面积米白衬出山水印记，安静得像画廊！'
          },
          {
            id: 'wall_heavy_dark',
            visualVariant: 'gray_heavy',
            title: '粗框压抑',
            isCorrect: false,
            feedback: '黑重厚框把画面堵死，压低了整间屋层高。'
          },
          {
            id: 'wall_skew_messy',
            visualVariant: 'skew_clash',
            title: '斜切杂拼',
            isCorrect: false,
            feedback: '几何切块到处乱飘，视觉重心散成几瓣。'
          }
        ]
      },
      hints: [
        '好挂画靠四周白卡纸和空白墙面托住气场，不靠画得多满。',
        '挑选留白舒展、视觉重心安静雅致的那一款。'
      ],
      explanation: {
        summary: '画幅占沙发宽约三分之二并保留宽白边，高级感立竿见影。',
        dailyTip: '装裱小画别挑紧卡边框，换大一号画框加宽卡纸立刻变精致。',
        deepNote:
          '卡纸留白（Matting）充当作品与墙面间的视觉缓冲区，阻隔杂乱环境干扰，让视线柔和沉入画面核心，同时赋予平价海报以画廊级仪式感。'
      }
    },
    {
      id: 95,
      phase: 19,
      dimension: 'daily',
      title: '老旧阳台微更新',
      bossName: '灰扑晾衣怪',
      bossTaunt: '灰墙杂物堆阳台，晒个太阳都提不起劲！',
      taskPrompt: '翻新三项阳台要素，把它改成周末喝茶小角落',
      knowledgeTitle: '虚拟阳台焕新师',
      badgeName: '阳光绿植木椅章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'balcony_sign',
            label: '遮阳雨棚',
            initialOptionId: 'loud_chaos_awning',
            options: [
              {
                id: 'loud_chaos_awning',
                label: '花哨彩条',
                isBest: false,
                feedback: '大红大黄花条刺眼杂乱，阳光照下来全偏色。'
              },
              {
                id: 'plain_gray_awning',
                label: '生硬灰棚',
                isBest: false,
                feedback: '灰蒙蒙缺乏温润气息，晴天也显得冷清。'
              },
              {
                id: 'unify_warm_awning',
                label: '统一雅棚',
                isBest: true,
                feedback: '低饱和墨绿棚布配简框，阳台立刻成咖啡角！'
              }
            ]
          },
          {
            id: 'balcony_wall',
            label: '阳台墙面',
            initialOptionId: 'dirty_gray_wall',
            options: [
              {
                id: 'dirty_gray_wall',
                label: '发灰斑驳',
                isBest: false,
                feedback: '墙面陈旧暗沉，哪怕摆新椅子也显局促。'
              },
              {
                id: 'bright_white_wall',
                label: '惨白反光',
                isBest: false,
                feedback: '正午阳光反射刺眼，待一会儿就要眯着眼。'
              },
              {
                id: 'warm_cream_wall',
                label: '暖米柔墙',
                isBest: true,
                feedback: '柔和奶油米色接住日光，温暖又干净！'
              }
            ]
          },
          {
            id: 'balcony_green',
            label: '绿植座椅',
            initialOptionId: 'none_mess_corner',
            options: [
              {
                id: 'none_mess_corner',
                label: '无椅堆杂',
                isBest: false,
                feedback: '只有纸箱和水桶堆角落，浪费了整片好阳光。'
              },
              {
                id: 'pot_small_plant',
                label: '单盆小草',
                isBest: false,
                feedback: '孤零零一盆太单薄，还缺一个落座歇脚处。'
              },
              {
                id: 'bench_lush_green',
                label: '木椅茂植',
                isBest: true,
                feedback: '原木长椅配丰盈绿植，周末吹风太惬意！'
              }
            ]
          }
        ]
      },
      hints: [
        '户外小角怕刺眼与杂乱，先换上低饱和雨棚和暖米柔墙。',
        '用原木长椅加上高低绿植，就把功能阳台变成生活客厅。'
      ],
      explanation: {
        summary: '雅致顶棚、柔暖墙色与木椅绿植，低预算盘活闲置阳台。',
        dailyTip: '阳台铺一块防腐木拼接地板，加把折叠帆布椅就拥有晨咖角。',
        deepNote:
          '微更新强调“少拆多换”。先统一大面积顶墙色块降低视觉混乱，再通过自然材质（木、藤、陶）与植物呼吸感建立与室内的软过渡，即可显著提升停留欲。'
      }
    },
    {
      id: 96,
      phase: 20,
      dimension: 'composition',
      title: '给家人拍出大片感',
      bossName: '贴边剪头怪',
      bossTaunt: '拍人非要把头顶顶天花板，沙发靠背贴后脑！',
      taskPrompt: '点选九宫格交点，帮室内人像找回舒展视线',
      knowledgeTitle: '虚拟人像构图官',
      badgeName: '暖居九宫人像章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          {
            id: 'home_corner_tight',
            label: '左下缩角',
            xPercent: 16,
            yPercent: 78,
            isCorrect: false,
            feedback: '人物缩进底角快被画框压住，显得很憋屈。'
          },
          {
            id: 'home_mid_flat',
            label: '正中贴底',
            xPercent: 50,
            yPercent: 78,
            isCorrect: false,
            feedback: '脑袋顶出大块空墙，构图呆板像证件照。'
          },
          {
            id: 'home_thirds_open',
            label: '右上交点',
            xPercent: 66,
            yPercent: 34,
            isCorrect: true,
            feedback: '落位右上交点，人和左侧红砖窗景相映成趣！'
          },
          {
            id: 'home_edge_crop',
            label: '右缘切肩',
            xPercent: 89,
            yPercent: 46,
            isCorrect: false,
            feedback: '肩膀快切出画面外了，没有留出呼吸余地。'
          }
        ]
      },
      hints: [
        '室内合影同样忌讳“大头贴中心”和“紧贴画面边缘”。',
        '把眼睛对齐右上三分交点，左侧建筑背景正好丰富故事感。'
      ],
      explanation: {
        summary: '室内拍人善用三分交点并避开紧贴边框，故事感自然流淌。',
        dailyTip: '家里拍生活照打开九宫格，留出窗景或门框作为背景呼应。',
        deepNote:
          '视觉留白不仅发生在平面纸上，也发生在人物朝向的前方（视线空间）。把主体移向交点并让身侧留出宽裕背景，可使日常记录照跃升为杂志封面质感。'
      }
    },
    {
      id: 97,
      phase: 20,
      dimension: 'expression',
      title: '家规备忘录更好读',
      bossName: '糊字通告怪',
      bossTaunt: '所有提醒密密麻麻全标红，谁看谁头疼！',
      taskPrompt: '重排三项海报层级，把冰箱贴备忘变成清爽看板',
      knowledgeTitle: '虚拟信息排布官',
      badgeName: '清爽备忘层级章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'memo_scale',
            label: '标题层级',
            initialOptionId: 'flat_same_memo',
            options: [
              {
                id: 'flat_same_memo',
                label: '字号全平',
                isBest: false,
                feedback: '每行一样大，急事琐事搅成一锅粥。'
              },
              {
                id: 'chaotic_font_memo',
                label: '花哨混搭',
                isBest: false,
                feedback: '字形跳脱歪斜，匆忙出门根本看不清。'
              },
              {
                id: 'clear_hierarchy_memo',
                label: '主次分明',
                isBest: true,
                feedback: '大标题立纲目，细节副标顺着读超省心！'
              }
            ]
          },
          {
            id: 'memo_group',
            label: '信息分组',
            initialOptionId: 'wall_text_memo',
            options: [
              {
                id: 'wall_text_memo',
                label: '挤成一坨',
                isBest: false,
                feedback: '连成一整堵字墙，找浇水日期得翻半天。'
              },
              {
                id: 'random_scatter_memo',
                label: '四处飘散',
                isBest: false,
                feedback: '到处乱贴没有规律，漏看重要待办。'
              },
              {
                id: 'grouped_card_memo',
                label: '分区卡片',
                isBest: true,
                feedback: '清单分成清晰小块，出门前一眼扫完！'
              }
            ]
          },
          {
            id: 'memo_accent',
            label: '醒目标记',
            initialOptionId: 'all_red_memo',
            options: [
              {
                id: 'all_red_memo',
                label: '全篇标红',
                isBest: false,
                feedback: '全员红字警报，反而麻痹视线分不出轻重。'
              },
              {
                id: 'no_contrast_memo',
                label: '浅灰低反',
                isBest: false,
                feedback: '对比太弱，站远两步就像没写字一样。'
              },
              {
                id: 'single_focal_memo',
                label: '单点提亮',
                isBest: true,
                feedback: '只亮出本周关键待办，家人一眼全记牢！'
              }
            ]
          }
        ]
      },
      hints: [
        '冰箱贴不是作文纸，按“大标题+分组卡片”结构最快抓重点。',
        '红笔或亮色标签整页只用一处，留给最不能忘记的事。'
      ],
      explanation: {
        summary: '字号阶梯、分区成卡、单点高亮，连冰箱备忘也能美且高效。',
        dailyTip: '家里留言板按“今日急事/购物/缴费”分三格，沟通少一半遗漏。',
        deepNote:
          '日常生活同样需要信息架构。运用格式塔相似性与接近性原理分组，辅以极克制的强调色，能把“读十秒”的杂乱文字压缩成“扫一眼”的瞬时记忆。'
      }
    },
    {
      id: 98,
      phase: 20,
      dimension: 'expression',
      title: '给客厅装份电子画册',
      bossName: '炫光背景怪',
      bossTaunt: '电视墙投屏用荧光彩虹底，客人都戴墨镜了！',
      taskPrompt: '优化三项页面设定，把投屏汇报变成静谧画册',
      knowledgeTitle: '虚拟画册排版官',
      badgeName: '清爽投屏网格章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'album_text',
            label: '文字密度',
            initialOptionId: 'wall_dense_album',
            options: [
              {
                id: 'wall_dense_album',
                label: '长段铺满',
                isBest: false,
                feedback: '满屏密密麻麻，远看电视屏幕只剩蚂蚁字。'
              },
              {
                id: 'half_some_album',
                label: '删减一半',
                isBest: false,
                feedback: '清爽了些，但仍缺乏清晰的核心短句。'
              },
              {
                id: 'short_key_album',
                label: '提炼短句',
                isBest: true,
                feedback: '三条要点直击核心，坐沙发后排也一眼清！'
              }
            ]
          },
          {
            id: 'album_chart',
            label: '数据图示',
            initialOptionId: 'mess_rainbow_chart',
            options: [
              {
                id: 'mess_rainbow_chart',
                label: '花哨彩柱',
                isBest: false,
                feedback: '五颜六色互抢风头，看不出哪项最关键。'
              },
              {
                id: 'plain_raw_chart',
                label: '全灰无重',
                isBest: false,
                feedback: '整齐但平淡，结论埋在一堆相同灰条里。'
              },
              {
                id: 'focus_clean_chart',
                label: '突出主柱',
                isBest: true,
                feedback: '灰衬次要数据、只亮主柱，结论一秒跳出！'
              }
            ]
          },
          {
            id: 'album_bg',
            label: '底色版面',
            initialOptionId: 'busy_neon_bg',
            options: [
              {
                id: 'busy_neon_bg',
                label: '暗紫花底',
                isBest: false,
                feedback: '眩光花纹吞没文字，家庭聚会看着真累眼。'
              },
              {
                id: 'plain_cold_bg',
                label: '生冷灰底',
                isBest: false,
                feedback: '虽干净却偏冷硬，少了居家相册的温情。'
              },
              {
                id: 'clean_warm_bg',
                label: '洁净暖白',
                isBest: true,
                feedback: '柔和暖白底配齐整网格，像翻开精装画册！'
              }
            ]
          }
        ]
      },
      hints: [
        '大屏投放讲究“删减降噪”，文字留短句，图表只亮一根主柱。',
        '把眩光暗紫换成温润暖白素底，客厅氛围立刻安宁高级。'
      ],
      explanation: {
        summary: '短句提炼、单色聚焦图表与暖白素底，让家庭投屏也像画展。',
        dailyTip: '做家庭年度相册或工作PPT时，每页只高亮一个最想让人记住的数。',
        deepNote:
          '大屏幕观看距离远，视觉容错率更低。通过中性灰弱化次要序列、用莫兰迪主色提亮核心值，可避免色光干扰并引导观众视线在两秒内锁定核心结论。'
      }
    },
    {
      id: 99,
      phase: 20,
      dimension: 'expression',
      title: '给爱猫做张极简门牌',
      bossName: '繁毛画蛇怪',
      bossTaunt: '门牌画上八百根胡须和鳞片，远看像一团毛球！',
      taskPrompt: '选出轮廓干脆、缩到指甲盖也能认出的剪影标',
      knowledgeTitle: '虚拟符号提炼官',
      badgeName: '灵动燕影徽标章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          {
            id: 'pet_feather_detail',
            visualVariant: 'feather_detailed',
            title: '繁复细毛',
            isCorrect: false,
            feedback: '线条过密一缩小就糊成黑饼，失去灵气。'
          },
          {
            id: 'pet_essence_mark',
            visualVariant: 'essence_clean',
            title: '极简神韵',
            isCorrect: true,
            feedback: '几笔弧线抓牢灵动体态，远近一眼都认得！'
          },
          {
            id: 'pet_dot_block',
            visualVariant: 'dot_rigid',
            title: '呆板方块',
            isCorrect: false,
            feedback: '太生硬几何化，丢失了生灵的轻盈姿态。'
          },
          {
            id: 'pet_broken_mess',
            visualVariant: 'broken_lines',
            title: '碎线散乱',
            isCorrect: false,
            feedback: '线条断断续续东拉西扯，看不出完整轮廓。'
          }
        ]
      },
      hints: [
        '好图形标志像剪纸，只留最具辨识度的流线剪影。',
        '眯着眼看哪一张在远距离依然干净、舒展又生机勃勃。'
      ],
      explanation: {
        summary: '图形提炼贵在“去繁存神”，少画十笔反而更清晰耐看。',
        dailyTip: '手绘收纳图标或门牌时，只画外轮廓剪影，省掉细碎纹理。',
        deepNote:
          '标志设计的“缩略图法则”要求图形在16px大小下仍清晰可读。舍弃羽毛鳞片等局部噪点、用流畅正负形曲线概括动态，是跨尺寸辨识度的关键。'
      }
    },
    {
      id: 100,
      phase: 20,
      dimension: 'daily',
      title: '私宅微展厅总策展',
      bossName: '百货堆叠怪',
      bossTaunt: '纪念品全塞进墙角，家就该像杂货批发铺！',
      taskPrompt: '统合第五章所学，策展你的居家专属回忆角',
      knowledgeTitle: '虚拟私宅策展人',
      badgeName: '光影回忆展厅章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'home_ex_space',
            label: '挂画间距',
            initialOptionId: 'crowd_skew_hang',
            options: [
              {
                id: 'crowd_skew_hang',
                label: '歪斜挤撞',
                isBest: false,
                feedback: '画框高低乱撞挤一块，看着像仓库盘点。'
              },
              {
                id: 'tight_flat_hang',
                label: '排得偏密',
                isBest: false,
                feedback: '虽拉齐了，但留白太少作品喘不过气。'
              },
              {
                id: 'museum_even_eye',
                label: '齐平匀距',
                isBest: true,
                feedback: '中心对齐视平线且间距均匀，家秒变画廊！'
              }
            ]
          },
          {
            id: 'home_ex_light',
            label: '重点投光',
            initialOptionId: 'dark_flat_light',
            options: [
              {
                id: 'dark_flat_light',
                label: '昏暗平光',
                isBest: false,
                feedback: '展墙晦暗模糊，珍藏记忆失去光彩焦点。'
              },
              {
                id: 'half_plain_light',
                label: '泛白普照',
                isBest: false,
                feedback: '亮了却没有重点光锥，展品缺少情绪起伏。'
              },
              {
                id: 'spot_focus_warm',
                label: '柔暖聚光',
                isBest: true,
                feedback: '三束暖光轻托展品，归家像逛个人艺术展！'
              }
            ]
          },
          {
            id: 'home_ex_wall',
            label: '背景墙调',
            initialOptionId: 'loud_chaos_wall',
            options: [
              {
                id: 'loud_chaos_wall',
                label: '艳红抢戏',
                isBest: false,
                feedback: '高饱和底色把画作压没了，眼睛看久发酸。'
              },
              {
                id: 'cold_raw_wall',
                label: '生冷青灰',
                isBest: false,
                feedback: '略显冰冷疏离，少了家的温柔故事感。'
              },
              {
                id: 'morandi_warm_wall',
                label: '暖雅素墙',
                isBest: true,
                feedback: '低饱和暖灰衬托光影，第五章完美收官！'
              }
            ]
          }
        ]
      },
      hints: [
        '把珍藏照片与画作“齐平视平线+均匀留隙”，秩序立刻出来。',
        '用暖雅素墙托底，再用柔暖聚光灯为回忆赋予舞台感。'
      ],
      explanation: {
        summary: '视平线匀距、柔暖聚光与雅致素墙，把家打造成专属美术馆。',
        dailyTip: '家里挂画中心高度离地约1.45～1.55米，站坐观看都最舒服。',
        deepNote:
          '从色彩配比、三层灯光到负空间留白，居家美学的终极目标不是昂贵堆砌，而是策展思维——精选少而有感情的物件，以光线、间距与背景色为其加冕。'
      }
    },
    // =========================================================================
    // 第六章（101–120，第21–24期）：东方意境与器物美学
    // =========================================================================
    {
      id: 101,
      phase: 21,
      dimension: 'color',
      title: '雨过天青调釉色',
      bossName: '艳青染缸怪',
      bossTaunt: '瓷器非要刷成荧光孔雀蓝，亮到睁不开眼！',
      taskPrompt: '调低饱和度与色相偏暖，找回宋瓷温润天青釉',
      knowledgeTitle: '虚拟汝窑调釉师',
      badgeName: '天青开片瓷盏章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '釉色色相', min: 120, max: 260, step: 1, initial: 242, unit: '°' },
          { id: 'saturation', label: '釉彩鲜度', min: 6, max: 88, step: 1, initial: 76, unit: '%' },
          { id: 'lightness', label: '釉面明度', min: 28, max: 90, step: 1, initial: 36, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 172,
              max: 204,
              lowFeedback: '偏黄绿像青苔，往右挪到雨后青灰区',
              highFeedback: '偏蓝紫过于冷艳，往左拉回天青玉色'
            },
            {
              controlId: 'saturation',
              min: 14,
              max: 32,
              lowFeedback: '几乎全灰失去玉光，添一点青翠灵韵',
              highFeedback: '太艳像现代塑胶，往左收成含蓄汝窑灰'
            },
            {
              controlId: 'lightness',
              min: 54,
              max: 74,
              lowFeedback: '釉色太暗显沉闷，提亮如雨后云开',
              highFeedback: '过亮像白瓷胎，略压回温润如玉的中间调'
            }
          ]
        },
        samplePassValues: { hue: 188, saturation: 22, lightness: 64 },
        sampleFailValues: { hue: 188, saturation: 74, lightness: 64 }
      },
      hints: [
        '宋瓷之美不在刺眼鲜艳，而在“雨过天青云破处”的含蓄灰调。',
        '色相落在172°～204°青灰区，饱和度压进14%～32%就温润啦。'
      ],
      explanation: {
        summary: '低饱和中明度青灰釉色，还原“似玉非玉”的宋代东方雅韵。',
        dailyTip: '买餐具茶杯选带灰度的青瓷或豆青釉，盛浅汤素菜最显清雅。',
        deepNote:
          '宋代汝窑以玛瑙入釉，铁离子在还原焰中呈现出微妙灰青。从现代色彩学看，其饱和度仅两成上下、明度居于中高段，恰与莫兰迪雅色原理跨时空相通。'
      }
    },
    {
      id: 102,
      phase: 21,
      dimension: 'expression',
      title: '计白当黑的茶礼盒',
      bossName: '满福堆金怪',
      bossTaunt: '礼盒缝隙全印金元宝和促销字，越挤越贵气！',
      taskPrompt: '选出深谙“计白当黑”意境的东方茶礼包装',
      knowledgeTitle: '虚拟茶席留白师',
      badgeName: '素宣远山茶函章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          {
            id: 'song_tea_crowded',
            visualVariant: 'crowded_gold',
            title: '满金堆砌',
            isCorrect: false,
            feedback: '金红条幅挤满盒面，热闹却淹没了茶香意境。'
          },
          {
            id: 'song_tea_clean',
            visualVariant: 'clean_zen',
            title: '素纸留白',
            isCorrect: true,
            feedback: '留白化作云烟远山，一方朱印点醒东方诗意！'
          },
          {
            id: 'song_tea_gray',
            visualVariant: 'gray_heavy',
            title: '厚黑死框',
            isCorrect: false,
            feedback: '黑边厚重压抑，像铁盒般透不出半点茶气。'
          },
          {
            id: 'song_tea_clash',
            visualVariant: 'clash_split',
            title: '斜线割裂',
            isCorrect: false,
            feedback: '斜块把版面切碎，丢掉了端庄静雅的气度。'
          }
        ]
      },
      hints: [
        '东方美学里“空白”就是云雾、水面与空气，不是没印完。',
        '找那款大面积留素、只以远山细线与小红印点睛的盒子。'
      ],
      explanation: {
        summary: '宣纸留白化无形为有形，一抹朱红小印便能镇住全场气韵。',
        dailyTip: '送礼包扎用素牛皮纸配一根麻绳和小卡，比亮花纸更有品位。',
        deepNote:
          '清代邓石如提出“计白当黑”，指出留白与墨迹同等参与构图。在现代包装中，留白赋予消费者想象余地，反而比喧闹卖点更能传递稀缺与信任感。'
      }
    },
    {
      id: 103,
      phase: 21,
      dimension: 'expression',
      title: '立秋海报东方气韵',
      bossName: '赛博乱节怪',
      bossTaunt: '立秋海报配荧光紫和巨型红章，炫酷震全场！',
      taskPrompt: '重调三项海报气质，还原东方二十四节气韵味',
      knowledgeTitle: '虚拟节气造境官',
      badgeName: '秋分赭墨竖版章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'term_palette',
            label: '节气色盘',
            initialOptionId: 'cyber_neon_mood',
            options: [
              {
                id: 'cyber_neon_mood',
                label: '荧光霓虹',
                isBest: false,
                feedback: '刺眼紫绿脱离自然物候，读不出半分秋意。'
              },
              {
                id: 'muddy_black_mood',
                label: '浑浊闷黑',
                isBest: false,
                feedback: '过于暗沉发闷，像寒夜乌云少了清朗秋光。'
              },
              {
                id: 'autumn_ochre_ink',
                label: '赭墨秋韵',
                isBest: true,
                feedback: '宣纸暖米配远山墨青，一眼嗅到清凉秋风！'
              }
            ]
          },
          {
            id: 'term_rhythm',
            label: '文字韵律',
            initialOptionId: 'squeezed_center_txt',
            options: [
              {
                id: 'squeezed_center_txt',
                label: '居中堆挤',
                isBest: false,
                feedback: '重复粗字糊在正中，压住了山水留白。'
              },
              {
                id: 'diagonal_random_txt',
                label: '歪斜乱飞',
                isBest: false,
                feedback: '倾斜排版躁动不安，破坏静穆节气感。'
              },
              {
                id: 'airy_vertical_flow',
                label: '竖排舒展',
                isBest: true,
                feedback: '竖排疏朗错落如题跋，图文呼吸自然贯通！'
              }
            ]
          },
          {
            id: 'term_seal',
            label: '朱印点睛',
            initialOptionId: 'giant_big_seal',
            options: [
              {
                id: 'giant_big_seal',
                label: '巨型红章',
                isBest: false,
                feedback: '印章大到像盖锅盖，把整幅意境全挡死啦。'
              },
              {
                id: 'missing_no_seal',
                label: '毫无落款',
                isBest: false,
                feedback: '缺了那一点暖红呼应，画面略显寡淡轻飘。'
              },
              {
                id: 'vermilion_small_seal',
                label: '小巧朱印',
                isBest: true,
                feedback: '方寸朱砂收束视线，古今融合恰到好处！'
              }
            ]
          }
        ]
      },
      hints: [
        '先驱散霓虹紫绿，换上宣纸赭墨的自然节气色调。',
        '文字改为竖排题跋感，再用一枚小巧朱印轻轻压角。'
      ],
      explanation: {
        summary: '宣纸赭墨定调、竖排留气口、小巧朱印收尾，韵味自生。',
        dailyTip: '发秋游朋友圈配图，可加两字竖排小标和极小暖红方点作印。',
        deepNote:
          '传统书画题跋讲究“诗书画印”四位一体。竖向文字引导视线顺滑下移，朱砂印泥面积虽不足画幅2%，却以暖色高纯点睛稳住全图冷灰重心。'
      }
    },
    {
      id: 104,
      phase: 21,
      dimension: 'composition',
      title: '月洞门里的借景术',
      bossName: '挡门愣石怪',
      bossTaunt: '灯笼偏偏挂门洞正心，远山亭子全遮严实！',
      taskPrompt: '点选暖灯落点，让园林拱窗借出远近三层景深',
      knowledgeTitle: '虚拟造园借景师',
      badgeName: '月洞竹亭框景章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          {
            id: 'moon_dark_corner',
            label: '暗框遮蔽',
            xPercent: 14,
            yPercent: 24,
            isCorrect: false,
            feedback: '藏在深墙边缘被遮住大半，不起呼应作用。'
          },
          {
            id: 'moon_mid_block',
            label: '死堵远亭',
            xPercent: 50,
            yPercent: 54,
            isCorrect: false,
            feedback: '正好遮挡远景山峦中心，画面立体感全丢。'
          },
          {
            id: 'moon_upper_right',
            label: '错落右景',
            xPercent: 64,
            yPercent: 38,
            isCorrect: true,
            feedback: '与左侧青竹斜向对话，框里藏出一幅山水！'
          },
          {
            id: 'moon_low_rim',
            label: '沉底贴边',
            xPercent: 52,
            yPercent: 84,
            isCorrect: false,
            feedback: '贴死窗台底部，显得头轻脚重缺乏生气。'
          }
        ]
      },
      hints: [
        '中式园林最忌“一览无余”，也忌“正中堵死”。',
        '让小灯笼与左竹斜向呼应，把远山留白完整让出来。'
      ],
      explanation: {
        summary: '框景重在虚实相生，焦点避开正中才能显出山外有山。',
        dailyTip: '旅游拍古建时，透过门洞、拱桥或树杈取景，层次秒翻倍。',
        deepNote:
          '明代计成《园冶》盛赞“巧于因借，精在体宜”。圆窗与拱门不仅限定画幅边界，更制造明暗反差，使窗外风景犹如一幅会呼吸的天然挂轴。'
      }
    },
    {
      id: 105,
      phase: 21,
      dimension: 'daily',
      title: '文人书案清供秩序',
      bossName: '墨渍堆纸怪',
      bossTaunt: '宣纸毛笔砚台乱扔一桌，写个福字没地方下肘！',
      taskPrompt: '整理三项书案布局，找回清雅宁静的笔墨天地',
      knowledgeTitle: '虚拟案头清供官',
      badgeName: '清雅松竹书案章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'study_cable',
            label: '案头引线',
            initialOptionId: 'tangle_rope_mess',
            options: [
              {
                id: 'tangle_rope_mess',
                label: '杂线缠绕',
                isBest: false,
                feedback: '现代黑线缠满古朴桌案，一秒破功太出戏。'
              },
              {
                id: 'half_clip_rope',
                label: '粗暴捆绑',
                isBest: false,
                feedback: '绑成一束仍横躺台面，不够洁净从容。'
              },
              {
                id: 'hide_neat_tray',
                label: '隐入暗槽',
                isBest: true,
                feedback: '收尽杂线还书案素净，落笔心境立刻静了！'
              }
            ]
          },
          {
            id: 'study_book',
            label: '线装画册',
            initialOptionId: 'pile_mess_scroll',
            options: [
              {
                id: 'pile_mess_scroll',
                label: '乱堆倾倒',
                isBest: false,
                feedback: '画册东倒西歪折了书角，取用也手忙脚乱。'
              },
              {
                id: 'flat_stack_scroll',
                label: '平叠压桌',
                isBest: false,
                feedback: '占去大片留白，写字总得胳膊绕着走。'
              },
              {
                id: 'stand_row_scroll',
                label: '立齐书列',
                isBest: true,
                feedback: '册页依高低立齐，如远山般自带韵律！'
              }
            ]
          },
          {
            id: 'study_clutter',
            label: '清供摆件',
            initialOptionId: 'full_mess_desk',
            options: [
              {
                id: 'full_mess_desk',
                label: '满案杂器',
                isBest: false,
                feedback: '瓶罐碎物铺得满满当当，连呼吸都觉得挤。'
              },
              {
                id: 'move_half_desk',
                label: '略腾一角',
                isBest: false,
                feedback: '勉强腾出空位，还是少了一份清雅主次。'
              },
              {
                id: 'plant_tray_clear',
                label: '清托一枝',
                isBest: true,
                feedback: '浅盘承器配斜逸绿枝，书房立刻生出禅意！'
              }
            ]
          }
        ]
      },
      hints: [
        '古今混搭书桌，先把现代杂线隐藏起来保护纯粹界面。',
        '书册立齐，右侧只留一盘一枝，给书写留出宽绰空地。'
      ],
      explanation: {
        summary: '隐线、立册、清供一枝，现代书桌也能养出文人静气。',
        dailyTip: '电脑旁摆一支小瓶单枝尤加利或南天竹，工作烦躁时瞄一眼。',
        deepNote:
          '“清供”贵在少而精，借自然一枝一石引四季入室。在有限桌面保留大块素面空间，正符合中国画“疏可走马，密不透风”的疏密调度智慧。'
      }
    },
    {
      id: 106,
      phase: 22,
      dimension: 'composition',
      title: '枯山水石阵平衡术',
      bossName: '堆石倾覆怪',
      bossTaunt: '所有巨石全垒在院子左边，右边空着跑野猫！',
      taskPrompt: '点选配重落点，用一块小石托平左侧苍松古树',
      knowledgeTitle: '虚拟枯山布石师',
      badgeName: '枯山白砂天平章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          {
            id: 'zen_left_crowd',
            label: '贴树堆叠',
            xPercent: 22,
            yPercent: 64,
            isCorrect: false,
            feedback: '全堆左侧重石旁，整幅庭院失重往左歪。'
          },
          {
            id: 'zen_mid_stick',
            label: '紧挨树干',
            xPercent: 45,
            yPercent: 55,
            isCorrect: false,
            feedback: '距离主树太近粘成一块，右侧白砂显荒凉。'
          },
          {
            id: 'zen_right_weight',
            label: '远端对望',
            xPercent: 71,
            yPercent: 58,
            isCorrect: true,
            feedback: '小石在右三分处遥相呼应，静寂而稳如泰山！'
          },
          {
            id: 'zen_far_edge',
            label: '贴死院墙',
            xPercent: 92,
            yPercent: 60,
            isCorrect: false,
            feedback: '快贴出画外边缘，失去彼此呼应的气脉。'
          }
        ]
      },
      hints: [
        '东方审美偏爱“不对称均衡”，忌左右一模一样死板复制。',
        '小石落在右侧较远的三分位置，刚好与大树隔空平衡。'
      ],
      explanation: {
        summary: '大树重、小石远，借空白距离制造隔空对话的非对称稳定。',
        dailyTip: '玄关长柜左侧放高花瓶，右侧稍远摆矮香炉，别全挤中间。',
        deepNote:
          '枯山水与宋代山水构图一脉相承：通过“主宾呼应”拉动视线穿梭于留白（白砂/云烟）之间，让静物产生呼吸感与幽远张力。'
      }
    },
    {
      id: 107,
      phase: 22,
      dimension: 'color',
      title: '水墨浓淡分五色',
      bossName: '灰汤糊墨怪',
      bossTaunt: '水墨画调成一片浅灰汤，山和字全都分不清！',
      taskPrompt: '拉开背景宣纸与焦墨明度差，恢复清晰墨韵',
      knowledgeTitle: '虚拟墨分五色师',
      badgeName: '焦浓重淡清墨章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '宣纸明度', min: 10, max: 96, step: 1, initial: 58, unit: '%' },
          { id: 'textLightness', label: '焦墨明度', min: 4, max: 90, step: 1, initial: 42, unit: '%' },
          { id: 'guideHue', label: '题签印色', min: 0, max: 355, step: 1, initial: 210, unit: '°' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'bgLightness',
              min: 82,
              max: 96,
              lowFeedback: '纸面偏灰像没晾干，往右提亮成温润宣纸',
              highFeedback: '略过白刺眼，保留一丁点宣纸柔润质感'
            },
            {
              controlId: 'textLightness',
              min: 6,
              max: 24,
              lowFeedback: '死黑略闷，微提一点留出徽墨松烟润感',
              highFeedback: '墨色太淡像宿墨水，压低到沉稳焦墨区'
            },
            {
              controlId: 'guideHue',
              min: 4,
              max: 28,
              lowFeedback: '偏紫红不似朱砂，往右移一点入古印红',
              highFeedback: '偏橘黄不够沉着，往左拉回端庄朱印色'
            }
          ],
          minDiff: {
            higherId: 'bgLightness',
            lowerId: 'textLightness',
            minDiff: 62,
            failFeedback: '纸与墨明度差不够62%，画面糊成一片灰雾！'
          }
        },
        samplePassValues: { bgLightness: 90, textLightness: 14, guideHue: 14 },
        sampleFailValues: { bgLightness: 60, textLightness: 38, guideHue: 14 }
      },
      hints: [
        '白纸黑字法则：宣纸提亮到82%以上，焦墨压到24%以内。',
        '别忘了把题签色带拉回朱砂印红（4°～28°），东方味立马足。'
      ],
      explanation: {
        summary: '宣纸亮如云、焦墨沉如松，拉开明度层级才叫墨分五色。',
        dailyTip: '拍黑白照片时拉大亮暗反差，去掉颜色反而更能凸显质感。',
        deepNote:
          '“墨分五色”（焦、浓、重、淡、清）本质上是单色相的明度阶梯控制。当高明度纸底与低明度焦墨拉开足够反差，中间过渡层才能清朗可读。'
      }
    },
    {
      id: 108,
      phase: 22,
      dimension: 'expression',
      title: '一枚燕印见春秋',
      bossName: '雕花糊印怪',
      bossTaunt: '印章刻上一百根羽毛纹路，盖出来全是红疙瘩！',
      taskPrompt: '选出轮廓利落、盖在纸上神韵毕现的燕影印章',
      knowledgeTitle: '虚拟篆刻提炼官',
      badgeName: '青灰飞燕篆印章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          {
            id: 'seal_feather_busy',
            visualVariant: 'feather_busy',
            title: '满刻繁羽',
            isCorrect: false,
            feedback: '细线太密一蘸印泥就糊边，丢失了飞燕轻盈。'
          },
          {
            id: 'seal_dot_box',
            visualVariant: 'dot_box',
            title: '方钝像砖',
            isCorrect: false,
            feedback: '棱角太僵硬，看不出双翼剪风的灵动气势。'
          },
          {
            id: 'seal_essence_fly',
            visualVariant: 'essence_fly',
            title: '简笔神飞',
            isCorrect: true,
            feedback: '大块正负形切出剪尾弧度，一印立见风神！'
          },
          {
            id: 'seal_broken_crack',
            visualVariant: 'broken_crack',
            title: '碎线断羽',
            isCorrect: false,
            feedback: '线条碎散不连贯，聚不起一枚印章的气场。'
          }
        ]
      },
      hints: [
        '想一想齐白石写意虾鸟：绝不数清每根羽毛，只抓动态神韵。',
        '选轮廓整块流畅、留白切口干脆利落的那一枚。'
      ],
      explanation: {
        summary: '写意与极简殊途同归：用最少弧线留住生命最传神的姿态。',
        dailyTip: '做个人签名或书签图标，只保留一个特征剪影最有记忆点。',
        deepNote:
          '中国画“妙在似与不似之间”与现代图形设计高度契合。舍弃摄影式细碎描绘、转而提炼典型外轮廓，能让视觉符号经得起任意尺寸缩放与时间考验。'
      }
    },
    {
      id: 109,
      phase: 22,
      dimension: 'composition',
      title: '茶席三器定气场',
      bossName: '满桌堆盏怪',
      bossTaunt: '紫砂壶茶海闻香杯挤盘边，泡茶都洒一桌子！',
      taskPrompt: '点选茶点落点，帮茶盘三器组成安稳三角形',
      knowledgeTitle: '虚拟茶席布阵官',
      badgeName: '素瓷茶席三角章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          {
            id: 'tea_rim_out',
            label: '盘沿滑落',
            xPercent: 86,
            yPercent: 22,
            isCorrect: false,
            feedback: '茶点快滚出盘沿啦，既局促也不便于取用。'
          },
          {
            id: 'tea_flat_queue',
            label: '拉成直线',
            xPercent: 50,
            yPercent: 72,
            isCorrect: false,
            feedback: '一字排开像阅兵队列，少了围坐茶席的温情。'
          },
          {
            id: 'tea_tri_apex',
            label: '三角成势',
            xPercent: 50,
            yPercent: 38,
            isCorrect: true,
            feedback: '主壶配盏与茶点稳成三角，雅致又顺手！'
          },
          {
            id: 'tea_left_stack',
            label: '全堆一角',
            xPercent: 24,
            yPercent: 68,
            isCorrect: false,
            feedback: '挤在左下角遮挡视线，倒茶肘部施展不开。'
          }
        ]
      },
      hints: [
        '圆盘外缘留一圈素白，才能衬出茶器的轮廓与釉光。',
        '把茶点移至盘心偏上形成三角形，主宾关系立刻清晰。'
      ],
      explanation: {
        summary: '茶席讲究“主次三角+外圈留空”，观感安定且动线顺畅。',
        dailyTip: '家里待客端果盘，留出三成空白盘面比堆得冒尖更体面。',
        deepNote:
          '日本茶道与宋代点茶均强调“间”（Ma）的间距美学。器物之间恰当的三角形留白既避免视觉拥堵，又自然提示了注水、奉茶的手势动线。'
      }
    },
    {
      id: 110,
      phase: 22,
      dimension: 'composition',
      title: '游廊步移景异线',
      bossName: '迷路横柱怪',
      bossTaunt: '游廊里歪斜拍满大柱子，谁看得清尽头在哪！',
      taskPrompt: '选出能把视线一路引向庭院深处的游廊镜头',
      knowledgeTitle: '虚拟园林运镜师',
      badgeName: '曲廊透景引导章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          {
            id: 'garden_wall_stop',
            visualVariant: 'wall_stop',
            title: '堵墙平拍',
            isCorrect: false,
            feedback: '画面撞在闷墙上止步，游廊的深远感全无。'
          },
          {
            id: 'garden_converg_view',
            visualVariant: 'converg_view',
            title: '廊线引幽',
            isCorrect: true,
            feedback: '地砖梁柱汇聚于远方暖窗，意境层层打开！'
          },
          {
            id: 'garden_tilt_frame',
            visualVariant: 'tilt_frame',
            title: '地平斜歪',
            isCorrect: false,
            feedback: '歪斜透视令人眩晕，破坏了古典建筑的端稳。'
          },
          {
            id: 'garden_pole_cut',
            visualVariant: 'pole_cut',
            title: '杂柱截断',
            isCorrect: false,
            feedback: '横七竖八的柱影切断空间，眼神无处安放。'
          }
        ]
      },
      hints: [
        '站在游廊中轴线微蹲平视，两侧梁柱自然指向远处亮门。',
        '选透视端正、光线引导方向最明确的那张构图。'
      ],
      explanation: {
        summary: '水平基准端正加上纵深汇聚线，把观众一步步“请”入画中。',
        dailyTip: '拍古镇长廊、书架过道或林荫道，手机放低居中拍纵深最强。',
        deepNote:
          '古典园林擅长借“一点透视”引导步移景异。保持水平线平直稳固，可防止视觉失衡，让观众沉浸于“庭院深深深几许”的空间纵深里。'
      }
    },
    {
      id: 111,
      phase: 23,
      dimension: 'color',
      title: '琥珀乌龙暖汤色',
      bossName: '冰青凉茶怪',
      bossTaunt: '热乌龙汤色冷得像冰蓝汽水，谁敢喝一口！',
      taskPrompt: '向左调出温润琥珀茶汤，收住艳度留住茶气',
      knowledgeTitle: '虚拟茶汤识色师',
      badgeName: '岩茶琥珀金汤章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '茶汤色相', min: 15, max: 220, step: 1, initial: 202, unit: '°' },
          { id: 'saturation', label: '汤色醇度', min: 15, max: 95, step: 1, initial: 88, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 20,
              max: 44,
              lowFeedback: '太偏暗红像药汤，往右轻移到透亮琥珀金',
              highFeedback: '还是太冷发青，往左拉回温润岩茶橙'
            },
            {
              controlId: 'saturation',
              min: 48,
              max: 74,
              lowFeedback: '茶色太淡像白水，加点温厚焙火醇意',
              highFeedback: '太艳像色素糖浆，往左收成通透自然茶汤'
            }
          ]
        },
        samplePassValues: { hue: 32, saturation: 60 },
        sampleFailValues: { hue: 30, saturation: 92 }
      },
      hints: [
        '好茶汤澄明透亮，色相落在20°～44°的琥珀橙黄区间。',
        '醇度（饱和度）稳在中间段，避开刺眼色素感才耐品。'
      ],
      explanation: {
        summary: '透亮琥珀橙搭配适中醇度，隔着屏幕都能闻到焙火茶香。',
        dailyTip: '拍美食茶饮时稍微降点饱和度、偏暖微调，食欲感翻倍。',
        deepNote:
          '颜色在味觉联想中扮演关键角色：偏冷蓝紫天然抑制食欲，而中饱和琥珀金（20°～44°）唤起焦糖、蜂蜜与烘焙的温润感，让人倍感舒缓。'
      }
    },
    {
      id: 112,
      phase: 23,
      dimension: 'expression',
      title: '玉璧圆融的礼器感',
      bossName: '尖棘冷器怪',
      bossTaunt: '礼器全打造成锯齿铁刺，接过手就扎心！',
      taskPrompt: '选出象征团圆包容与温润君子气的器物原型',
      knowledgeTitle: '虚拟器型解读官',
      badgeName: '古玉圆融礼器章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          {
            id: 'jade_round_calm',
            visualVariant: 'round_warm',
            title: '圆融温润',
            isCorrect: true,
            feedback: '圆润无锋如古玉璧，传递包容和谐与长久福气！'
          },
          {
            id: 'jade_sharp_blade',
            visualVariant: 'sharp_spike',
            title: '锐利锋芒',
            isCorrect: false,
            feedback: '尖刺轮廓充满防备攻击性，不符礼器本心。'
          },
          {
            id: 'jade_square_lock',
            visualVariant: 'square_rigid',
            title: '生硬铁方',
            isCorrect: false,
            feedback: '呆板僵冷偏于工具感，少了玉石般温润呼吸。'
          },
          {
            id: 'jade_triangle_pierce',
            visualVariant: 'triangle_peak',
            title: '锐角箭锋',
            isCorrect: false,
            feedback: '冲势太强像箭头突进，缺乏中庸从容气质。'
          }
        ]
      },
      hints: [
        '古人佩玉讲究“温润而泽”，器型多取圆满曲线而非利刺。',
        '选那枚没有棱角、最像双环拥抱的温润图形。'
      ],
      explanation: {
        summary: '圆融轮廓是东方礼器最高频母题，暗含圆满包容之道。',
        dailyTip: '送长辈乔迁或婚庆礼，优先选圆盘、弧腹花瓶等柔和器型。',
        deepNote:
          '从良渚玉璧到宋代莲瓣碗，中国传统器物偏好连续流动的弧面以接纳手温与柔和反射光，这与现代工业设计追求的人体工学亲和性异曲同工。'
      }
    },
    {
      id: 113,
      phase: 23,
      dimension: 'daily',
      title: '宋风茶室夜间布光',
      bossName: '强光曝墙怪',
      bossTaunt: '白亮日光灯照满整间茶室，像深夜便利店！',
      taskPrompt: '重设三层茶室光影，点亮一盏温润的夜间纸灯',
      knowledgeTitle: '虚拟灯影造境师',
      badgeName: '宣纸暖光夜灯章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'teahouse_ambient',
            label: '屋顶环境',
            initialOptionId: 'cold_harsh_top',
            options: [
              {
                id: 'cold_harsh_top',
                label: '惨冷白顶',
                isBest: false,
                feedback: '大白平光照碎了木构温润，像仓库盘点现场。'
              },
              {
                id: 'dim_off_top',
                label: '全暗闭灯',
                isBest: false,
                feedback: '黑压压一片，客人入座容易踩空或碰翻茶具。'
              },
              {
                id: 'warm_soft_top',
                label: '柔暖微光',
                isBest: true,
                feedback: '轻柔暖底如月华落梁，空间立刻沉静入画！'
              }
            ]
          },
          {
            id: 'teahouse_task',
            label: '席面盏灯',
            initialOptionId: 'none_off_task',
            options: [
              {
                id: 'none_off_task',
                label: '无席面灯',
                isBest: false,
                feedback: '看不清茶汤色泽变化，泡茶少了一半乐趣。'
              },
              {
                id: 'glare_cold_task',
                label: '冷刺直射',
                isBest: false,
                feedback: '冰冷强光砸向桌面，茶叶嫩绿都发惨白了。'
              },
              {
                id: 'warm_lamp_task',
                label: '纸灯暖照',
                isBest: true,
                feedback: '暖黄光晕轻笼茶杯，仿佛时间都慢了下来！'
              }
            ]
          },
          {
            id: 'teahouse_accent',
            label: '字画洗光',
            initialOptionId: 'none_off_accent',
            options: [
              {
                id: 'none_off_accent',
                label: '画幅隐暗',
                isBest: false,
                feedback: '墙上挂轴隐没在暗处，空间失去了视线终点。'
              },
              {
                id: 'neon_purple_accent',
                label: '艳紫蹦迪',
                isBest: false,
                feedback: '炫彩紫光和东方茶室严重撞车，瞬间出戏。'
              },
              {
                id: 'warm_wash_accent',
                label: '柔光洗画',
                isBest: true,
                feedback: '暖弧轻轻托亮挂画，满室生出古画般层次！'
              }
            ]
          }
        ]
      },
      hints: [
        '夜间茶室的秘诀是“暗退背景、暖亮茶席、柔托挂画”。',
        '把三层灯光全部切至温润暖调，杜绝冷白与紫光干扰。'
      ],
      explanation: {
        summary: '微暖顶光、纸灯席光与柔弧洗画，还原烛光般的东方夜韵。',
        dailyTip: '夜晚泡茶关掉吸顶灯，只留一盏小纸灯，瞬间进入松弛状态。',
        deepNote:
          '谷崎润一郎在《阴翳礼赞》中强调东方美隐于微暗与柔光交界处。三层暖调照明形成柔和明暗梯度，使木纹、茶釉与墨痕在微光中愈发温厚。'
      }
    },
    {
      id: 114,
      phase: 23,
      dimension: 'expression',
      title: '雅集请柬排主次',
      bossName: '满纸狂书怪',
      bossTaunt: '请柬所有字一样大还全标红，宾客看晕找不到路！',
      taskPrompt: '重排三项请柬版式，让茶会邀约既雅致又清晰',
      knowledgeTitle: '虚拟请柬排版师',
      badgeName: '雅集请柬序章章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'invite_scale',
            label: '题名层级',
            initialOptionId: 'flat_same_inv',
            options: [
              {
                id: 'flat_same_inv',
                label: '平齐一般',
                isBest: false,
                feedback: '主题和备注一样大，扫一眼不知所邀何事。'
              },
              {
                id: 'chaotic_font_inv',
                label: '花哨乱跳',
                isBest: false,
                feedback: '字形大小无章法，失去端庄雅集的礼数。'
              },
              {
                id: 'clear_hierarchy_inv',
                label: '主次阶梯',
                isBest: true,
                feedback: '主题醒目副标舒缓，阅读节奏像行云流水！'
              }
            ]
          },
          {
            id: 'invite_group',
            label: '时地排布',
            initialOptionId: 'wall_text_inv',
            options: [
              {
                id: 'wall_text_inv',
                label: '密字堆墙',
                isBest: false,
                feedback: '时间地点挤在长段里，宾客出门前翻不到。'
              },
              {
                id: 'random_scatter_inv',
                label: '零散乱飘',
                isBest: false,
                feedback: '信息飘在四个角落，读起来像拼图游戏。'
              },
              {
                id: 'grouped_card_inv',
                label: '成组留隙',
                isBest: true,
                feedback: '时地流程分组清晰，一眼记住不迟到！'
              }
            ]
          },
          {
            id: 'invite_accent',
            label: '落款提亮',
            initialOptionId: 'all_red_inv',
            options: [
              {
                id: 'all_red_inv',
                label: '通篇全红',
                isBest: false,
                feedback: '满纸刺红显得急躁，反而压低了雅致格调。'
              },
              {
                id: 'no_contrast_inv',
                label: '浅灰隐没',
                isBest: false,
                feedback: '字色太淡看不清楚，长辈阅读尤其吃力。'
              },
              {
                id: 'single_focal_inv',
                label: '单点朱印',
                isBest: true,
                feedback: '克制提亮关键日期按钮，庄重又不失现代感！'
              }
            ]
          }
        ]
      },
      hints: [
        '雅集请柬既要美感也要实用：题目放大、时地分组留隙。',
        '全页只亮出一处关键日期标签，如同宣纸落款一点朱红。'
      ],
      explanation: {
        summary: '字阶有序、时地成块、单点朱红，兼顾礼数美感与清晰效率。',
        dailyTip: '发聚会或活动群通知，把时间地点单独分段加粗，回复率飙升。',
        deepNote:
          '传统中式信笺通过抬头、空行与落款天然划分信息层级；将其转化为现代卡片分组与单一强调色，既延续克制礼仪也契合手机端快读习惯。'
      }
    },
    {
      id: 115,
      phase: 23,
      dimension: 'daily',
      title: '老字号街铺焕新',
      bossName: '刺眼塑料怪',
      bossTaunt: '百年茶铺挂红黄蓝三块亮灯牌，老街格调全没啦！',
      taskPrompt: '翻新三项老铺门面，找回温厚雅致的街角气象',
      knowledgeTitle: '虚拟街铺美学官',
      badgeName: '青砖木匾茶肆章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'shop_sign',
            label: '门店匾额',
            initialOptionId: 'loud_chaos_sign',
            options: [
              {
                id: 'loud_chaos_sign',
                label: '花哨大牌',
                isBest: false,
                feedback: '高饱和三色招牌互撞，老铺风韵瞬间消失。'
              },
              {
                id: 'plain_small_sign',
                label: '灰暗素牌',
                isBest: false,
                feedback: '平淡无精神，路人匆匆走过很难注意到。'
              },
              {
                id: 'unify_warm_sign',
                label: '统一雅匾',
                isBest: true,
                feedback: '深木底配暖金简字，端庄稳重一眼认出老字号！'
              }
            ]
          },
          {
            id: 'shop_wall',
            label: '立面墙色',
            initialOptionId: 'dirty_old_wall',
            options: [
              {
                id: 'dirty_old_wall',
                label: '破旧脏灰',
                isBest: false,
                feedback: '斑驳发灰显沧桑过头，少了迎客的整洁感。'
              },
              {
                id: 'bright_white_wall',
                label: '惨白瓷砖',
                isBest: false,
                feedback: '冷白硬光反光刺眼，破坏了老街历史温度。'
              },
              {
                id: 'warm_brick_wall',
                label: '暖米柔墙',
                isBest: true,
                feedback: '温润米灰接住日光与灯笼影，越看越耐品！'
              }
            ]
          },
          {
            id: 'shop_green',
            label: '门前休憩',
            initialOptionId: 'none_mess_front',
            options: [
              {
                id: 'none_mess_front',
                label: '堆杂无座',
                isBest: false,
                feedback: '空箱杂物挡在门口，客人连驻足都没地方。'
              },
              {
                id: 'pot_small_front',
                label: '孤盆小绿',
                isBest: false,
                feedback: '只有一小盆绿植，街角互动气氛还不够暖。'
              },
              {
                id: 'bench_lush_front',
                label: '木椅茂绿',
                isBest: true,
                feedback: '长椅茶客与翠绿竹影相伴，老街立刻活了！'
              }
            ]
          }
        ]
      },
      hints: [
        '老字号焕新怕“用力过猛”，先用统一雅匾换下杂乱灯箱。',
        '配柔和暖米墙色与门前木椅绿意，让过客愿意停下来喝茶。'
      ],
      explanation: {
        summary: '克制雅匾、温润立面与木椅绿荫，让百年老铺重新融入街景。',
        dailyTip: '观察一条街好不好逛，先看招牌高度色彩是否克制统一。',
        deepNote:
          '城市老街微更新讲究“修旧如新、留住烟火”。降噪招牌色块、恢复暖灰砖石肌理并增设友好外摆座椅，就能把路过通道变成社区会客厅。'
      }
    },
    {
      id: 116,
      phase: 24,
      dimension: 'color',
      title: '敦煌赭石低彩配',
      bossName: '辣眼橘红怪',
      bossTaunt: '壁画颜色就该涂成荧光大橘，亮到闪瞎眼！',
      taskPrompt: '调和色相明度饱和，还原敦煌壁画的赭石古调',
      knowledgeTitle: '虚拟壁画复色师',
      badgeName: '敦煌赭石飞天章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '矿彩色相', min: 0, max: 120, step: 1, initial: 92, unit: '°' },
          { id: 'saturation', label: '风化柔和', min: 8, max: 90, step: 1, initial: 82, unit: '%' },
          { id: 'lightness', label: '砂岩明度', min: 25, max: 85, step: 1, initial: 34, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 18,
              max: 38,
              lowFeedback: '偏暗红太躁烈，往右微移到陶土赭石区',
              highFeedback: '偏黄绿脱离大漠气息，往左拉回温厚赭黄'
            },
            {
              controlId: 'saturation',
              min: 22,
              max: 44,
              lowFeedback: '灰得发白失去暖意，加一点天然矿彩质感',
              highFeedback: '太艳像塑料玩具，往左收成千年风化雅调'
            },
            {
              controlId: 'lightness',
              min: 48,
              max: 68,
              lowFeedback: '壁画过于乌黑，提亮些许露出砂岩光影',
              highFeedback: '泛白太轻飘，往左压回厚重泥土底色'
            }
          ]
        },
        samplePassValues: { hue: 28, saturation: 34, lightness: 58 },
        sampleFailValues: { hue: 26, saturation: 80, lightness: 58 }
      },
      hints: [
        '敦煌赭石色位于18°～38°暖陶土区，带一点千年风化感。',
        '把饱和度降到44%以下、明度稳在中等偏亮，温厚又不艳。'
      ],
      explanation: {
        summary: '风化后的矿彩赭石低饱和中明度，沉着温厚自带时间包浆。',
        dailyTip: '家里配陶罐、亚麻帘或大地色系穿搭，用赭石点缀最显质感。',
        deepNote:
          '莫高窟天然矿物颜料历经千年氧化与泥壁砂粒交融，形成了独特的“微灰高质感大地色系”。控制饱和度在22%～44%最易再现这种沧桑高级感。'
      }
    },
    {
      id: 117,
      phase: 24,
      dimension: 'daily',
      title: '素衣配古玉三色法',
      bossName: '满身珠翠怪',
      bossTaunt: '红绸绿缎紫披肩全裹身上，逛茶会像移动彩旗！',
      taskPrompt: '选出契合茶会雅集气质、清爽不喧闹的三色穿搭',
      knowledgeTitle: '虚拟雅集衣橱官',
      badgeName: '素衫青裤茶履章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          {
            id: 'tea_outfit_clean',
            visualVariant: 'clean_three',
            title: '素色三韵',
            isCorrect: true,
            feedback: '米白罩衫配烟蓝长裤与褐履，人融于茶席画中！'
          },
          {
            id: 'tea_outfit_rainbow',
            visualVariant: 'rainbow_mix',
            title: '五彩喧宾',
            isCorrect: false,
            feedback: '色块太碎抢尽茶席风头，显得躁动不安。'
          },
          {
            id: 'tea_outfit_gray',
            visualVariant: 'gray_dull',
            title: '死灰沉闷',
            isCorrect: false,
            feedback: '从头灰到脚缺乏明暗起伏，少了温润生机。'
          },
          {
            id: 'tea_outfit_clash',
            visualVariant: 'clash_hard',
            title: '大红撞绿',
            isCorrect: false,
            feedback: '高纯互补色紧挨太刺眼，破坏了雅集静气。'
          }
        ]
      },
      hints: [
        '去茶会或美术馆，穿得安静素雅才与环境相互成就。',
        '选那套大面积米白托底、雾蓝承接、陶土点缀的搭配。'
      ],
      explanation: {
        summary: '素色打底配低饱和冷主色与一抹大地棕，自带东方书卷气。',
        dailyTip: '逛展或喝茶穿米白、雾蓝加一只棕皮包，拍照怎么拍都干净。',
        deepNote:
          '东方雅集崇尚“人与境合”。衣着颜色控制在三色且饱和度偏低，既避免抢夺空间与器物焦点，又通过米白与雾蓝的冷暖微差显出清朗气质。'
      }
    },
    {
      id: 118,
      phase: 24,
      dimension: 'composition',
      title: '给竹影拍出黄金点',
      bossName: '切头憋屈怪',
      bossTaunt: '游园拍照非要把人塞门框边角，背景全砍掉！',
      taskPrompt: '点选九宫格交点，让人与红砖拱门留出诗意呼应',
      knowledgeTitle: '虚拟游园摄影官',
      badgeName: '拱门疏影九宫章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          {
            id: 'park_corner_low',
            label: '左下死角',
            xPercent: 14,
            yPercent: 80,
            isCorrect: false,
            feedback: '缩在画底边角显得憋屈，也切断了背景拱门。'
          },
          {
            id: 'park_mid_bottom',
            label: '贴底呆站',
            xPercent: 50,
            yPercent: 78,
            isCorrect: false,
            feedback: '正中贴底头顶空一大截，缺少灵动流动感。'
          },
          {
            id: 'park_thirds_right',
            label: '右上交点',
            xPercent: 66,
            yPercent: 34,
            isCorrect: true,
            feedback: '人物稳落交点，左侧拱廊留出呼吸与诗意！'
          },
          {
            id: 'park_edge_cut',
            label: '右缘切身',
            xPercent: 90,
            yPercent: 44,
            isCorrect: false,
            feedback: '贴边太紧像是被裁掉半边，呼吸感消失。'
          }
        ]
      },
      hints: [
        '古建庭院人像讲究“景大于人、人点景睛”，别塞死角。',
        '站到右上三分交点上，左侧门廊就能完整讲故事。'
      ],
      explanation: {
        summary: '三分交点安放人物，把大片空间让给红砖拱门与光影呼吸。',
        dailyTip: '拍园林汉服或日常游园，人在三分线上留出三分之二景致更出片。',
        deepNote:
          '中国山水画论讲究“丈山尺树，寸马豆人”。摄影中虽不必把人缩极小，但将人物置入三分线交点并保留宽绰环境留白，便能营造游园叙事意境。'
      }
    },
    {
      id: 119,
      phase: 24,
      dimension: 'expression',
      title: '器物图录极简页',
      bossName: '文字瀑布怪',
      bossTaunt: '器物介绍全堆成八百字小论文，展厅没人读得完！',
      taskPrompt: '精修三项图录版面，把冗长说明改为博物馆卡片',
      knowledgeTitle: '虚拟图录编辑官',
      badgeName: '博物馆简报页章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'cat_text',
            label: '解说字量',
            initialOptionId: 'wall_full_cat',
            options: [
              {
                id: 'wall_full_cat',
                label: '长段铺墙',
                isBest: false,
                feedback: '大段考据塞满版面，观众站展柜前看两行就走。'
              },
              {
                id: 'half_some_cat',
                label: '删掉一半',
                isBest: false,
                feedback: '有所好转，但缺了抓人的核心短句与留白。'
              },
              {
                id: 'short_key_cat',
                label: '精炼三句',
                isBest: true,
                feedback: '年代材质神韵各一句，观众三秒看懂器物美！'
              }
            ]
          },
          {
            id: 'cat_chart',
            label: '器型图示',
            initialOptionId: 'mess_3d_cat',
            options: [
              {
                id: 'mess_3d_cat',
                label: '彩图乱堆',
                isBest: false,
                feedback: '五颜六色互抢视线，反而冲淡了古器本真色彩。'
              },
              {
                id: 'plain_raw_cat',
                label: '死灰无重',
                isBest: false,
                feedback: '虽然克制却没重点，看不出关键比例亮点。'
              },
              {
                id: 'focus_clean_cat',
                label: '突出核心',
                isBest: true,
                feedback: '用灰底衬托核心数据柱，釉彩与信息双清晰！'
              }
            ]
          },
          {
            id: 'cat_bg',
            label: '纸面底色',
            initialOptionId: 'loud_busy_cat',
            options: [
              {
                id: 'loud_busy_cat',
                label: '暗紫花纹',
                isBest: false,
                feedback: '眩光花纹压过淡雅青瓷，古朴韵味瞬间跑光。'
              },
              {
                id: 'plain_cold_cat',
                label: '冷灰无温',
                isBest: false,
                feedback: '略显冰冷疏离，缺了宣纸般的柔和承托力。'
              },
              {
                id: 'clean_warm_cat',
                label: '留白暖纸',
                isBest: true,
                feedback: '温润暖白底与齐整网格，像博物馆珍藏图录！'
              }
            ]
          }
        ]
      },
      hints: [
        '博物馆图录讲究“多留白、少废话”，文字压成三条精炼短句。',
        '用温润暖白作底色，让青瓷与器物成为唯一视觉主角。'
      ],
      explanation: {
        summary: '三条要点、聚焦图示与宣纸暖白底，成就典雅清晰图录页。',
        dailyTip: '整理读书或旅行笔记时，每页只留三句结论与大片页边距。',
        deepNote:
          '高水准展签与图录遵循“3秒—30秒—3分钟”分层阅读设计。提炼短句并留出宽阔中性底色，能大幅降低站姿阅读疲劳，把注意力还给器物本身。'
      }
    },
    {
      id: 120,
      phase: 24,
      dimension: 'expression',
      title: '东方器物特展策展',
      bossName: '堆宝拥挤怪',
      bossTaunt: '一百件古董全挤在一张桌上，越满越像藏宝洞！',
      taskPrompt: '统合第六章东方美学，策展一间清朗器物特展厅',
      knowledgeTitle: '虚拟器物策展人',
      badgeName: '东方雅集特展章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'orient_space',
            label: '展陈疏密',
            initialOptionId: 'crowd_mess_ori',
            options: [
              {
                id: 'crowd_mess_ori',
                label: '堆挤歪斜',
                isBest: false,
                feedback: '器物挤成一片没有间隙，看久了审美疲劳。'
              },
              {
                id: 'tight_flat_ori',
                label: '齐但偏密',
                isBest: false,
                feedback: '排齐了却留白太少，少了宋韵呼吸与沉静。'
              },
              {
                id: 'museum_even_ori',
                label: '疏朗匀距',
                isBest: true,
                feedback: '视平线匀距舒展，每件器物都有独自呼吸舞台！'
              }
            ]
          },
          {
            id: 'orient_light',
            label: '展厅打光',
            initialOptionId: 'dark_flat_ori',
            options: [
              {
                id: 'dark_flat_ori',
                label: '昏暗平照',
                isBest: false,
                feedback: '光线太弱釉面发死，看不清细腻开片肌理。'
              },
              {
                id: 'half_plain_ori',
                label: '普通漫射',
                isBest: false,
                feedback: '亮了却没有聚光焦点，缺少屏息凝神的仪式感。'
              },
              {
                id: 'spot_focus_ori',
                label: '暖束聚光',
                isBest: true,
                feedback: '三束柔和暖光抚过釉色，器物仿佛在低声诉说！'
              }
            ]
          },
          {
            id: 'orient_wall',
            label: '展墙基调',
            initialOptionId: 'loud_chaos_ori',
            options: [
              {
                id: 'loud_chaos_ori',
                label: '大红大艳',
                isBest: false,
                feedback: '浓艳红墙压制素雅瓷器，喧宾夺主太浮躁。'
              },
              {
                id: 'cold_raw_ori',
                label: '生冷灰墙',
                isBest: false,
                feedback: '色调偏冷，少了东方纸本与土石的温厚。'
              },
              {
                id: 'morandi_warm_ori',
                label: '温润雅墙',
                isBest: true,
                feedback: '莫兰迪暖灰托起青瓷与墨韵，第六章圆满！'
              }
            ]
          }
        ]
      },
      hints: [
        '越是珍贵的器物，越需要大块留白和暖雅素墙来安放。',
        '用三束柔和暖聚光轻托展品，营造博物馆级的静谧沉浸。'
      ],
      explanation: {
        summary: '疏朗匀距、暖束聚光与温润素墙，让东方意境在当代重焕光彩。',
        dailyTip: '家里收藏摆件实行“轮展制”，每次只摆最爱的两三件，常看常新。',
        deepNote:
          '从汝窑天青到枯山留白，东方器物美学的精髓始终是“克制即丰盈”。以策展思维拉开器物间距、控制光照与背景色度，能让日常空间生出静水深流的气韵。'
      }
    },
    // =========================================================================
    // 第七章（121–140，第25–28期）：穿搭造型与色彩诊断
    // =========================================================================
    {
      id: 121,
      phase: 25,
      dimension: 'color',
      title: '暖皮提亮奶茶色',
      bossName: '冷青显黄怪',
      bossTaunt: '黄皮偏穿荧光冰蓝衫，照镜子脸泛灰青色！',
      taskPrompt: '向左调至暖琥珀奶茶调，再收柔度显白又高级',
      knowledgeTitle: '虚拟肤色诊断师',
      badgeName: '暖杏奶茶丝巾章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'tea_vs_ice',
        controls: [
          { id: 'hue', label: '上衣色温', min: 15, max: 220, step: 1, initial: 208, unit: '°' },
          { id: 'saturation', label: '色彩艳度', min: 15, max: 95, step: 1, initial: 90, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 20,
              max: 48,
              lowFeedback: '太红显面色涨热，往右移一点到暖杏奶茶',
              highFeedback: '偏冷蓝易衬得肤色发暗，往左拉向暖调区'
            },
            {
              controlId: 'saturation',
              min: 42,
              max: 72,
              lowFeedback: '太灰接近肤色显没气色，添一点暖润提亮',
              highFeedback: '荧光橘把脸都压暗啦，往左收柔和更显白'
            }
          ]
        },
        samplePassValues: { hue: 34, saturation: 56 },
        sampleFailValues: { hue: 32, saturation: 92 }
      },
      hints: [
        '暖黄皮的本命上衣在暖橙琥珀区，忌冷刺冰蓝直贴下巴。',
        '降低荧光感，把饱和度收在42%～72%的柔润奶茶段。'
      ],
      explanation: {
        summary: '暖调肤色搭配低中饱和暖杏奶茶色，能柔化暗沉提亮气色。',
        dailyTip: '买外套不确定显不显白，把它举到下巴处看眼下阴影是否变浅。',
        deepNote:
          '四季色彩诊断核心在于“肤色冷暖与衣物色温呼应”。当高饱和冷蓝靠近暖黄肌肤时会诱发补色对比加重发黄；柔和暖调则形成漫反射提亮效果。'
      }
    },
    {
      id: 122,
      phase: 25,
      dimension: 'daily',
      title: '职场三色满分穿搭',
      bossName: '彩虹西装怪',
      bossTaunt: '紫衬衫配绿领带红裤子，开会像移动调色盘！',
      taskPrompt: '选出一套配色克制、干练又有亲和力的通勤装',
      knowledgeTitle: '虚拟职场穿搭师',
      badgeName: '通勤三色西装章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'outfit_three_colors',
        cards: [
          {
            id: 'work_outfit_rainbow',
            visualVariant: 'rainbow_busy',
            title: '五彩乱撞',
            isCorrect: false,
            feedback: '颜色太多分散注意力，开会时难建立专业信任。'
          },
          {
            id: 'work_outfit_clean',
            visualVariant: 'clean_three',
            title: '三色干练',
            isCorrect: true,
            feedback: '米白内搭雾蓝下装配棕包，干练又显好气色！'
          },
          {
            id: 'work_outfit_gray',
            visualVariant: 'gray_dull',
            title: '沉闷全灰',
            isCorrect: false,
            feedback: '上下同灰没有精神提亮，容易显得疲惫没力气。'
          },
          {
            id: 'work_outfit_clash',
            visualVariant: 'clash_neon',
            title: '红绿硬碰',
            isCorrect: false,
            feedback: '强烈撞色极具压迫感，日常通勤显得用力过猛。'
          }
        ]
      },
      hints: [
        '职场穿搭要让人聚焦你的表达，而不是被满身花色抢走视线。',
        '中性色打底加雾蓝主色，再用棕色鞋包呼应收束最稳妥。'
      ],
      explanation: {
        summary: '通勤装严守“全身三色+鞋包同色”，干练精致不费脑。',
        dailyTip: '早上赶时间，就挑“米白上衣+藏青裤+棕皮带鞋”万能公式。',
        deepNote:
          '颜色心理学中，雾蓝与米白兼顾冷静理性与开放亲和；而小面积棕色皮革在底部呼应腰带与手包，能将散落的色彩上下串联成一个完整整体。'
      }
    },
    {
      id: 123,
      phase: 25,
      dimension: 'color',
      title: '秋季柔灰显高级',
      bossName: '饱和炸眼怪',
      bossTaunt: '大地色就得穿成亮橙黄，走在街上闪爆路人眼！',
      taskPrompt: '调配柔和莫兰迪灰调，搭出耐看的初秋氛围感',
      knowledgeTitle: '虚拟低彩造型师',
      badgeName: '燕麦灰绿风衣章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'morandi_poster',
        controls: [
          { id: 'hue', label: '织物色相', min: 10, max: 180, step: 1, initial: 128, unit: '°' },
          { id: 'saturation', label: '灰调柔和', min: 6, max: 85, step: 1, initial: 76, unit: '%' },
          { id: 'lightness', label: '面料明度', min: 25, max: 88, step: 1, initial: 32, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'hue',
              min: 30,
              max: 58,
              lowFeedback: '偏橙棕过于浓郁，往右微移到清雅燕麦卡其',
              highFeedback: '偏青绿像工装军绿，往左拉回柔暖燕麦区'
            },
            {
              controlId: 'saturation',
              min: 12,
              max: 30,
              lowFeedback: '太灰接近白水，添一点点卡其麦浪温度',
              highFeedback: '颜色太艳显廉价，往左掺入高级灰调降噪'
            },
            {
              controlId: 'lightness',
              min: 52,
              max: 74,
              lowFeedback: '偏深显老气，提亮一些让秋日轮廓更轻盈',
              highFeedback: '过亮像纯白衬衣，略压回温柔燕麦质感'
            }
          ]
        },
        samplePassValues: { hue: 44, saturation: 20, lightness: 62 },
        sampleFailValues: { hue: 44, saturation: 74, lightness: 62 }
      },
      hints: [
        '质感风衣的秘密是“燕麦色相+低饱和度+适中偏亮明度”。',
        '把饱和度压低到30%以下，面料质感立刻翻倍。'
      ],
      explanation: {
        summary: '低饱和燕麦大地色自带柔焦滤镜，不挑场合越穿越耐看。',
        dailyTip: '买大衣风衣等贵价单品，优先选掺了灰调的燕麦、驼灰或雾蓝。',
        deepNote:
          '高饱和面料在日常光线下容易暴露化纤反光与缝线瑕疵；低饱和莫兰迪色弱化视觉锐度，将观众注意力引向剪裁轮廓与毛呢棉麻的天然肌理。'
      }
    },
    {
      id: 124,
      phase: 25,
      dimension: 'daily',
      title: '衣帽间整洁配角法',
      bossName: '椅背堆衣怪',
      bossTaunt: '衣服全堆床头椅子上，出门找件白衬衫翻半小时！',
      taskPrompt: '整理三项穿搭台设定，让晨间选衣角井井有条',
      knowledgeTitle: '虚拟衣橱整理官',
      badgeName: '清爽挂衣秩序章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'desk_corner_order',
        aspects: [
          {
            id: 'closet_wire',
            label: '挂烫线缆',
            initialOptionId: 'tangle_steam_wire',
            options: [
              {
                id: 'tangle_steam_wire',
                label: '电线乱缠',
                isBest: false,
                feedback: '熨斗线垂落地面，每次挑衣服都容易被绊脚。'
              },
              {
                id: 'half_clip_steam',
                label: '半挂凑合',
                isBest: false,
                feedback: '还是晃在视线中央，衣帽角显得拖沓零碎。'
              },
              {
                id: 'hide_tray_steam',
                label: '线槽藏好',
                isBest: true,
                feedback: '电线乖乖隐身，换衣空间一下清爽通透！'
              }
            ]
          },
          {
            id: 'closet_stack',
            label: '针织画册',
            initialOptionId: 'pile_mess_knit',
            options: [
              {
                id: 'pile_mess_knit',
                label: '乱堆倒塌',
                isBest: false,
                feedback: '叠得歪歪扭扭一抽就塌，找配色浪费时间。'
              },
              {
                id: 'flat_stack_knit',
                label: '平叠摞高',
                isBest: false,
                feedback: '压在底层的色系看不见，永远只穿上面两件。'
              },
              {
                id: 'stand_row_knit',
                label: '竖列排齐',
                isBest: true,
                feedback: '按色相竖列排齐，每天晨间三秒配好全套！'
              }
            ]
          },
          {
            id: 'closet_tray',
            label: '首饰台面',
            initialOptionId: 'full_mess_acc',
            options: [
              {
                id: 'full_mess_acc',
                label: '满桌散放',
                isBest: false,
                feedback: '耳钉手表发圈铺满台面，出门总丢一只耳环。'
              },
              {
                id: 'move_half_acc',
                label: '推到角落',
                isBest: false,
                feedback: '聚成一堆仍不好拿取，视觉上还是发闷。'
              },
              {
                id: 'tray_clear_acc',
                label: '托盘留净',
                isBest: true,
                feedback: '配饰归入浅托盘旁点绿意，换装充满仪式感！'
              }
            ]
          }
        ]
      },
      hints: [
        '想每天穿得好看，先让所有衣物配色和配饰一目了然。',
        '隐好杂线、竖列排齐色系、配饰收进浅托盘就能省一半时间。'
      ],
      explanation: {
        summary: '隐线、竖列色块与配饰托盘，打造高效又治愈的晨间衣角。',
        dailyTip: '衣柜挂衣按“浅→深”和“短→长”排列，搭配效率立刻翻倍。',
        deepNote:
          '“视觉可见度”决定衣物穿着率。竖向排列替代盲目平叠，使每件单品的领口色系清晰可见，搭配时仿佛直接浏览一张实体色卡。'
      }
    },
    {
      id: 125,
      phase: 25,
      dimension: 'composition',
      title: '配饰点睛黄金三角',
      bossName: '堆金挂脖怪',
      bossTaunt: '大金链大耳环大发卡全挤下巴旁，晃得头重脚轻！',
      taskPrompt: '点选胸针配饰落点，与耳饰丝巾构成平衡三角',
      knowledgeTitle: '虚拟配饰点睛师',
      badgeName: '丝巾胸针三角章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'dish_triangle_plating',
        spots: [
          {
            id: 'acc_rim_drop',
            label: '肩沿外掉',
            xPercent: 86,
            yPercent: 22,
            isCorrect: false,
            feedback: '快滑到袖口外缘啦，视觉重心散出轮廓之外。'
          },
          {
            id: 'acc_flat_line',
            label: '水平挤齐',
            xPercent: 50,
            yPercent: 72,
            isCorrect: false,
            feedback: '排成一横排太呆板，缺少修饰脸型的起伏感。'
          },
          {
            id: 'acc_tri_focal',
            label: '锁骨高点',
            xPercent: 50,
            yPercent: 38,
            isCorrect: true,
            feedback: '胸针与耳饰腰带稳成三角，视线自然上移显高！'
          },
          {
            id: 'acc_low_pile',
            label: '左下扎堆',
            xPercent: 24,
            yPercent: 68,
            isCorrect: false,
            feedback: '配饰全挤在一边，整体比例显得歪斜局促。'
          }
        ]
      },
      hints: [
        '全身配饰不要排成一排，而要靠三角形把视线引向面部。',
        '选偏上的视觉顶点，轻松形成显高又灵动的三角呼应。'
      ],
      explanation: {
        summary: '耳饰、胸针与包扣构成三角呼应，显高显精神且不显堆砌。',
        dailyTip: '穿素色黑裙或白T时，锁骨上方别一枚小巧胸针立刻有亮点。',
        deepNote:
          '高视觉重心法则指出：将全套最亮或最有金属光泽的小配饰置于肩胸三角区，可引导对方视线停留在面庞附近，自然优化身高比例观感。'
      }
    },
    {
      id: 126,
      phase: 26,
      dimension: 'composition',
      title: '显高十公分比例律',
      bossName: '五五分桶怪',
      bossTaunt: '长衣盖胯配矮裤腰，把自己穿成上下五五分！',
      taskPrompt: '调动三条滑块，用60-30-10法则拉出修长好比例',
      knowledgeTitle: '虚拟比例塑形师',
      badgeName: '高腰黄金比例章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'living_room_60_30_10',
        controls: [
          { id: 'mainShare', label: '下装占比', min: 25, max: 80, step: 1, initial: 38, unit: '%' },
          { id: 'subShare', label: '上装占比', min: 10, max: 55, step: 1, initial: 46, unit: '%' },
          { id: 'accentVivid', label: '腰带亮点', min: 15, max: 95, step: 1, initial: 20, unit: '%' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'mainShare',
              min: 55,
              max: 68,
              lowFeedback: '下半身色块偏短显矮，把高腰下装比例拉高',
              highFeedback: '拉得太极端失了平衡，略微收一点更自然'
            },
            {
              controlId: 'subShare',
              min: 24,
              max: 34,
              lowFeedback: '上装太短略显局促，留出舒服肩胸呼吸感',
              highFeedback: '上身太长压腿长啦，塞进腰线收至三成左右'
            },
            {
              controlId: 'accentVivid',
              min: 60,
              max: 88,
              lowFeedback: '腰线分割不够清晰，给皮带丝巾加点存在感',
              highFeedback: '腰间过于抢眼切段身体，稍收柔和更协调'
            }
          ]
        },
        samplePassValues: { mainShare: 62, subShare: 28, accentVivid: 74 },
        sampleFailValues: { mainShare: 40, subShare: 48, accentVivid: 22 }
      },
      hints: [
        '告别五五分的秘诀是“上短下长”：下装拉到60%左右。',
        '用一条鲜明适度的细腰带（亮点60%～88%）点明黄金分割线。'
      ],
      explanation: {
        summary: '下装占六成、上装占三成、腰线点睛一成，轻松穿出大长腿。',
        dailyTip: 'T恤或衬衫下摆塞进高腰裤一角，再系细皮带，比例立现。',
        deepNote:
          '将室内60-30-10法则迁移至人体比例：通过提高视觉分割线近似黄金比（约38%:62%），并用对比色腰带锁住视线锚点，比盲目穿高跟鞋更自然。'
      }
    },
    {
      id: 127,
      phase: 26,
      dimension: 'composition',
      title: '上繁下简的穿搭秤',
      bossName: '满身印花怪',
      bossTaunt: '碎花衬衫配豹纹长裙，整个人在画面里蹦迪！',
      taskPrompt: '点选鞋包配重点，稳住上身花纹带来的视觉重量',
      knowledgeTitle: '虚拟繁简平衡师',
      badgeName: '繁简视觉天平章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'tree_balance_scale',
        spots: [
          {
            id: 'style_left_heavy',
            label: '同侧叠加',
            xPercent: 22,
            yPercent: 64,
            isCorrect: false,
            feedback: '亮点和花纹挤在一处，整套造型彻底失衡啦。'
          },
          {
            id: 'style_near_clash',
            label: '紧贴主块',
            xPercent: 46,
            yPercent: 54,
            isCorrect: false,
            feedback: '靠主视觉太近挤成一坨，没有拉出呼应节奏。'
          },
          {
            id: 'style_right_anchor',
            label: '远端压脚',
            xPercent: 70,
            yPercent: 58,
            isCorrect: true,
            feedback: '用同色小包鞋履在远端压秤，上下呼应超稳！'
          },
          {
            id: 'style_edge_out',
            label: '贴边飘离',
            xPercent: 92,
            yPercent: 60,
            isCorrect: false,
            feedback: '跳脱出整体轮廓之外，像临时借来的一件。'
          }
        ]
      },
      hints: [
        '穿了抢眼印花外套或大面积深色时，别再叠第二块大印花。',
        '用简洁小物落在对侧三分处远距离呼应，像天平稳稳落平。'
      ],
      explanation: {
        summary: '上繁必配下简、重色须用亮小物呼应，繁简交错才有呼吸感。',
        dailyTip: '穿格子西装或碎花裙时，内搭与裤鞋全部切回纯色基础款。',
        deepNote:
          '视觉权重不仅来自面积，还来自纹理复杂度。印花单品信息密度高，搭配大面积素色低密度区块并辅以同色系小配饰压秤，才能达成动静平衡。'
      }
    },
    {
      id: 128,
      phase: 26,
      dimension: 'expression',
      title: '鞋包同色首尾呼应',
      bossName: '断层鞋履怪',
      bossTaunt: '白衣黑裤配双荧光黄球鞋，视线全被脚底截断！',
      taskPrompt: '拉开衣面与细节标牌明度差，让品牌刺绣清晰利落',
      knowledgeTitle: '虚拟细节对比官',
      badgeName: '清晰徽记领标章',
      mechanicType: 'color_tuner',
      mechanicConfig: {
        scenePreset: 'subway_sign_contrast',
        controls: [
          { id: 'bgLightness', label: '衣面明度', min: 10, max: 96, step: 1, initial: 46, unit: '%' },
          { id: 'textLightness', label: '刺绣明度', min: 6, max: 96, step: 1, initial: 60, unit: '%' },
          { id: 'guideHue', label: '滚边色相', min: 0, max: 355, step: 1, initial: 205, unit: '°' }
        ],
        targetRule: {
          ranges: [
            {
              controlId: 'bgLightness',
              min: 12,
              max: 28,
              lowFeedback: '太死黑失去织纹，微提一点保留深藏青高级感',
              highFeedback: '衣底不够深沉，浅色滚边和绣字难以跳脱'
            },
            {
              controlId: 'textLightness',
              min: 82,
              max: 96,
              lowFeedback: '绣字太暗发灰，提亮至洁净米白更显精致',
              highFeedback: '略微刺眼，收回柔润珍珠白区间'
            },
            {
              controlId: 'guideHue',
              min: 202,
              max: 232,
              lowFeedback: '偏青绿像运动服，往右拉回经典学院藏青蓝',
              highFeedback: '偏紫红太花哨，往左稳住沉静海军蓝调'
            }
          ],
          minDiff: {
            higherId: 'textLightness',
            lowerId: 'bgLightness',
            minDiff: 58,
            failFeedback: '衣面与刺绣明度差不够58%，远看糊成一块！'
          }
        },
        samplePassValues: { bgLightness: 20, textLightness: 90, guideHue: 218 },
        sampleFailValues: { bgLightness: 46, textLightness: 62, guideHue: 218 }
      },
      hints: [
        '海军蓝针织衫的经典秘籍：衣面压深、刺绣提亮，差值≥58%。',
        '色相留在202°～232°经典学院蓝区间，清爽又百搭。'
      ],
      explanation: {
        summary: '深海军蓝底配柔白细线滚边，明度反差赋予衣服精致轮廓。',
        dailyTip: '买深色毛衣或外套，挑领口袖口有米白滚边的款式更显瘦提神。',
        deepNote:
          '深浅明度对比不仅是文字可读性法则，也是服装“提精气神”的利器。深藏青与柔白的58%+明度差能自然勾勒肩颈线，比纯黑更显轻盈知性。'
      }
    },
    {
      id: 129,
      phase: 26,
      dimension: 'expression',
      title: '圆领方领的气质密码',
      bossName: '硬朗错配怪',
      bossTaunt: '圆脸非穿紧绷尖三角领配硬壳肩，怎么看都别扭！',
      taskPrompt: '选出传递温柔亲和力、修饰棱角的领型轮廓原型',
      knowledgeTitle: '虚拟领型美学家',
      badgeName: '温柔圆弧领口章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'shape_psychology_logos',
        cards: [
          {
            id: 'collar_round_soft',
            visualVariant: 'round_soft',
            title: '柔弧圆领',
            isCorrect: true,
            feedback: '温柔弧线自带松弛亲和，修饰下颌棱角超好穿！'
          },
          {
            id: 'collar_sharp_spike',
            visualVariant: 'sharp_spike',
            title: '锋利锯齿',
            isCorrect: false,
            feedback: '尖锐锯齿显得紧张攻击，日常穿着缺乏亲近感。'
          },
          {
            id: 'collar_square_rigid',
            visualVariant: 'square_rigid',
            title: '死硬方框',
            isCorrect: false,
            feedback: '横平竖直略显严肃刚硬，更适合强气场场合。'
          },
          {
            id: 'collar_triangle_arrow',
            visualVariant: 'triangle_arrow',
            title: '锐利尖峰',
            isCorrect: false,
            feedback: '凌厉锋角拉紧面部神态，柔和度略微欠缺。'
          }
        ]
      },
      hints: [
        '记住互补法则：想传递温柔松弛感，首选流动圆润的弧线。',
        '观察哪枚图形像柔软领口般没有尖刺、自带微笑弧度。'
      ],
      explanation: {
        summary: '圆弧领型弱化冷硬传递亲和力，直线方领则强化利落气场。',
        dailyTip: '面型偏方或下颌线清晰时，穿圆领、荡领或针织软领最显温柔。',
        deepNote:
          '服装剪裁直接调用形状心理学：曲线引导视线柔和滑动并释放善意信号；硬直线与锐角则建立边界感与权威感。按场合选择曲线率即可精准控场。'
      }
    },
    {
      id: 130,
      phase: 26,
      dimension: 'expression',
      title: '一页搞定穿搭清单',
      bossName: '文字乱飞怪',
      bossTaunt: '出门行李表写满三百行，机场翻到登机还没找到！',
      taskPrompt: '重构三项清单排版，把杂乱笔记变为清晰胶囊页',
      knowledgeTitle: '虚拟清单排版官',
      badgeName: '胶囊衣橱清单章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'community_poster_hierarchy',
        aspects: [
          {
            id: 'list_scale',
            label: '分类字号',
            initialOptionId: 'flat_same_list',
            options: [
              {
                id: 'flat_same_list',
                label: '通篇平齐',
                isBest: false,
                feedback: '大衣和袜子写得一般大，整理行李总漏掉外套。'
              },
              {
                id: 'chaotic_font_list',
                label: '花哨混排',
                isBest: false,
                feedback: '字体歪斜大小乱跳，看着头晕难以核对。'
              },
              {
                id: 'clear_hierarchy_list',
                label: '主次清晰',
                isBest: true,
                feedback: '大标分季节、细项顺读，五分钟装满行李箱！'
              }
            ]
          },
          {
            id: 'list_group',
            label: '单品分组',
            initialOptionId: 'wall_text_list',
            options: [
              {
                id: 'wall_text_list',
                label: '挤成文字墙',
                isBest: false,
                feedback: '所有衣物连成一大段，核对一遍眼睛都花。'
              },
              {
                id: 'random_scatter_list',
                label: '满屏乱散',
                isBest: false,
                feedback: '毫无顺序到处飞，鞋子竟然写在耳环旁边。'
              },
              {
                id: 'grouped_card_list',
                label: '卡片分组',
                isBest: true,
                feedback: '上装下装配饰各归其卡，搭配组合一眼看穿！'
              }
            ]
          },
          {
            id: 'list_accent',
            label: '必带提醒',
            initialOptionId: 'all_red_list',
            options: [
              {
                id: 'all_red_list',
                label: '全部标红',
                isBest: false,
                feedback: '满纸红字等于没标记，护照雨伞都被淹没了。'
              },
              {
                id: 'no_contrast_list',
                label: '灰淡无感',
                isBest: false,
                feedback: '颜色太弱没提醒力，出门还是容易丢三落四。'
              },
              {
                id: 'single_focal_list',
                label: '单点高亮',
                isBest: true,
                feedback: '只亮出出行日期与必带项，稳妥又高效！'
              }
            ]
          }
        ]
      },
      hints: [
        '打包清单就像穿搭本身：先按“上装/下装/配饰”分组。',
        '全页只给最关键的必带标签打一盏亮色聚光灯。'
      ],
      explanation: {
        summary: '字阶分层、单品分组与单点高亮，让旅行穿搭清单清晰好查。',
        dailyTip: '出行前用手机备忘录建“外穿/内搭/鞋包”三组，带少穿得巧。',
        deepNote:
          '将平面层级原则应用于生活工具，通过“主标→卡片分组→单一醒目标签”降低决策疲劳，也能让你在打包时直观检验全身配色是否和谐。'
      }
    },
    {
      id: 131,
      phase: 27,
      dimension: 'daily',
      title: '试衣间灯光不骗人',
      bossName: '惨绿顶光怪',
      bossTaunt: '头顶冷白强射灯直劈脸，新衣服试出来像病号！',
      taskPrompt: '优化试衣间三层照明，还原真实气色与面料肌理',
      knowledgeTitle: '虚拟试衣灯光师',
      badgeName: '暖镜三层试光章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'home_three_layer_lighting',
        aspects: [
          {
            id: 'fit_ambient',
            label: '顶灯底光',
            initialOptionId: 'harsh_cold_fit',
            options: [
              {
                id: 'harsh_cold_fit',
                label: '惨白顶光',
                isBest: false,
                feedback: '强冷光在眼窝鼻下打出黑影，看谁都显疲惫。'
              },
              {
                id: 'dim_off_fit',
                label: '昏暗闭灯',
                isBest: false,
                feedback: '光线不足根本分不清深蓝还是纯黑面料。'
              },
              {
                id: 'warm_soft_fit',
                label: '柔和暖底',
                isBest: true,
                feedback: '均匀柔暖底光消去生硬阴影，气色自然清透！'
              }
            ]
          },
          {
            id: 'fit_task',
            label: '镜前补光',
            initialOptionId: 'none_off_fit',
            options: [
              {
                id: 'none_off_fit',
                label: '无镜前灯',
                isBest: false,
                feedback: '背光站着看不清扣子和针织纹路，买错才后悔。'
              },
              {
                id: 'glare_cold_fit',
                label: '刺眼冷灯',
                isBest: false,
                feedback: '偏冷光让奶茶色发青，回家室外穿完全变色。'
              },
              {
                id: 'warm_lamp_fit',
                label: '柔暖侧光',
                isBest: true,
                feedback: '柔和暖光贴合自然面庞，真实还原衣物质感！'
              }
            ]
          },
          {
            id: 'fit_accent',
            label: '背景墙光',
            initialOptionId: 'none_off_bg',
            options: [
              {
                id: 'none_off_bg',
                label: '墙面发黑',
                isBest: false,
                feedback: '深暗背景闷住身形轮廓，压得试衣空间很逼仄。'
              },
              {
                id: 'neon_purple_fit',
                label: '炫彩紫灯',
                isBest: false,
                feedback: '严重偏色破坏色彩判断，像走进夜店更衣室。'
              },
              {
                id: 'warm_wash_fit',
                label: '暖光衬墙',
                isBest: true,
                feedback: '背墙轻柔提亮拉出人物边缘，照镜子超自信！'
              }
            ]
          }
        ]
      },
      hints: [
        '想不踩“试衣间滤镜坑”，要让顶光柔和、镜前有暖补光。',
        '背墙微亮能拉出干净轮廓，但绝不能用炫彩紫灯干扰判断。'
      ],
      explanation: {
        summary: '柔和暖底、镜前补光与背景轻亮，才能准确诊断肤色与衣色。',
        dailyTip: '买贵重外套或粉底时，一定走到店门口自然光下再照一次镜子。',
        deepNote:
          '光色显色指数（CRI）与投射角度直接扭曲衣物色彩。避免垂直强顶光（制造“骷髅阴影”）并引入正面柔和补光，才能看到真实的面料垂感与肤色。'
      }
    },
    {
      id: 132,
      phase: 27,
      dimension: 'composition',
      title: '街拍九宫格显腿长',
      bossName: '怼中矮胖怪',
      bossTaunt: '俯拍还把人塞画面正中，大长腿秒变一米二！',
      taskPrompt: '点选九宫格交点，让人物舒展挺拔又带出街景',
      knowledgeTitle: '虚拟街拍构图师',
      badgeName: '街拍三分挺拔章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'travel_portrait_thirds',
        spots: [
          {
            id: 'street_corner_small',
            label: '左下缩角',
            xPercent: 14,
            yPercent: 80,
            isCorrect: false,
            feedback: '整个人缩到角落快被切掉，完全没气场。'
          },
          {
            id: 'street_mid_low',
            label: '贴底居中',
            xPercent: 50,
            yPercent: 78,
            isCorrect: false,
            feedback: '头顶空半天、脚底被裁死，身形比例压扁了。'
          },
          {
            id: 'street_thirds_best',
            label: '右上交点',
            xPercent: 66,
            yPercent: 34,
            isCorrect: true,
            feedback: '落位右上交点，人和红砖建筑错落出杂志感！'
          },
          {
            id: 'street_edge_trim',
            label: '右缘切边',
            xPercent: 90,
            yPercent: 44,
            isCorrect: false,
            feedback: '靠边太紧显得局促，背景建筑也失了平衡。'
          }
        ]
      },
      hints: [
        '街拍穿搭照不仅拍衣服，还要让人与背景建筑呼吸对话。',
        '打开相机网格线，把视觉重心落到右上三分交点。'
      ],
      explanation: {
        summary: '三分交点构图搭配留出建筑空间，让日常穿搭照跃升画报级。',
        dailyTip: '拍全身照手机放腰部略仰拍，脚底贴近下边线、头顶留白三分。',
        deepNote:
          '将人物从画框正中移至三分线上，可打破呆板对称并展现行走方向感；同时适度留出背景街道建筑纵深，使整套造型拥有完整的城市叙事语境。'
      }
    },
    {
      id: 133,
      phase: 27,
      dimension: 'expression',
      title: '一枚极简金属胸针',
      bossName: '满钻浮夸怪',
      bossTaunt: '西装驳领别上巴掌大塑料蝴蝶，重得领子都歪了！',
      taskPrompt: '选出线条凝练、点亮纯色西装的极简飞鸟胸针',
      knowledgeTitle: '虚拟胸针设计师',
      badgeName: '素金飞燕胸针章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'minimal_swallow_symbol',
        cards: [
          {
            id: 'pin_feather_heavy',
            visualVariant: 'feather_heavy',
            title: '繁复细纹',
            isCorrect: false,
            feedback: '细碎刻纹太满太重，远看糊成一团失了精致。'
          },
          {
            id: 'pin_essence_sleek',
            visualVariant: 'essence_sleek',
            title: '流线神韵',
            isCorrect: true,
            feedback: '极简弧面勾出飞燕掠影，点在深色西装超高级！'
          },
          {
            id: 'pin_dot_clunky',
            visualVariant: 'dot_clunky',
            title: '方钝金属',
            isCorrect: false,
            feedback: '轮廓笨重像工业螺母，毫无饰品的轻盈气质。'
          },
          {
            id: 'pin_broken_wire',
            visualVariant: 'broken_wire',
            title: '碎线勾挂',
            isCorrect: false,
            feedback: '细碎断线缺乏主体感，还容易勾坏针织面料。'
          }
        ]
      },
      hints: [
        '好饰品是句点而非段落，轮廓干净流畅才衬得出衣料质感。',
        '挑选那一笔成形、比例灵巧、远看也清晰认出的飞燕。'
      ],
      explanation: {
        summary: '精致饰品贵在凝练轮廓，一笔流体线条便能点亮整身穿搭。',
        dailyTip: '穿深色毛呢大衣时，左领口别一枚小巧流线胸针，质感飙升。',
        deepNote:
          '配饰与服装的关系类似版面留白与视觉锚点。去繁就简的几何剪影在反光材质（如哑光金或银）加持下，即便面积很小也具备强大聚睛力量。'
      }
    },
    {
      id: 134,
      phase: 27,
      dimension: 'composition',
      title: '街角长廊的走路照',
      bossName: '歪斜街拍怪',
      bossTaunt: '手机歪斜拍满乱电杆，把人淹没在杂乱路人里！',
      taskPrompt: '选出能把视线稳稳收束在模特身上的街拍透视图',
      knowledgeTitle: '虚拟街拍引线师',
      badgeName: '光影透视街拍章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'corridor_leading_lines',
        cards: [
          {
            id: 'walk_wall_flat',
            visualVariant: 'wall_flat',
            title: '扁墙怼脸',
            isCorrect: false,
            feedback: '背景平扁毫无空间纵深，显得像证件登记照。'
          },
          {
            id: 'walk_tilt_dizzy',
            visualVariant: 'tilt_dizzy',
            title: '歪斜失衡',
            isCorrect: false,
            feedback: '地平线斜飞让人头晕，衣服轮廓也被拉歪了。'
          },
          {
            id: 'walk_converg_runway',
            visualVariant: 'converg_runway',
            title: '长廊聚光',
            isCorrect: true,
            feedback: '透视汇聚线衬出主角，通勤路秒变高定秀场！'
          },
          {
            id: 'walk_pole_mess',
            visualVariant: 'pole_mess',
            title: '乱柱遮身',
            isCorrect: false,
            feedback: '杂乱竖杆穿透画面，切碎了整套穿搭线条。'
          }
        ]
      },
      hints: [
        '拍动态走路穿搭，最出片的是利用两侧柱子或行道树收线。',
        '选透视端正、所有线条齐刷刷指向中心人物的那一张。'
      ],
      explanation: {
        summary: '端正的汇聚引导线天然聚焦主体，把普通过道拍成T台纵深。',
        dailyTip: '地铁走廊、写字楼大堂或公园林荫道，都是绝佳免费T台背景。',
        deepNote:
          '一点透视的视觉向心力极强：当两侧地面与天花线条均收向灭点时，置身灭点处的人体即便身材普通也能瞬间获得强烈的电影主角气场。'
      }
    },
    {
      id: 135,
      phase: 27,
      dimension: 'daily',
      title: '素净衣袋的礼盒感',
      bossName: '满标广告怪',
      bossTaunt: '手提纸袋和围巾全印满巨大标语，像行走广告牌！',
      taskPrompt: '选出最有留白气场与克制质感的品牌礼盒包装',
      knowledgeTitle: '虚拟品牌审美官',
      badgeName: '素白克制礼盒章',
      mechanicType: 'visual_choice',
      mechanicConfig: {
        scenePreset: 'tea_box_whitespace',
        cards: [
          {
            id: 'brand_pack_clean',
            visualVariant: 'clean_whitespace',
            title: '克制留白',
            isCorrect: true,
            feedback: '素白纸面留出从容气场，质感远胜满屏大字！'
          },
          {
            id: 'brand_pack_crowded',
            visualVariant: 'crowded_loud',
            title: '满屏标语',
            isCorrect: false,
            feedback: '花哨口号塞爆版面，第一眼就显得喧闹廉价。'
          },
          {
            id: 'brand_pack_gray',
            visualVariant: 'gray_heavy',
            title: '笨重死黑',
            isCorrect: false,
            feedback: '厚黑重框堵满呼吸空间，缺乏轻盈时尚感。'
          },
          {
            id: 'brand_pack_clash',
            visualVariant: 'clash_skew',
            title: '斜切撞块',
            isCorrect: false,
            feedback: '碎块拼贴打乱重心，看不出品牌调性与重点。'
          }
        ]
      },
      hints: [
        '真正显贵的时尚感从不大喊大叫，而是靠大块素白说话。',
        '选视觉最安静、只留精致小印与线条点缀的那一款。'
      ],
      explanation: {
        summary: '时尚圈的“静奢风”核心就是去LOGO化与大面积克制留白。',
        dailyTip: '挑基础款衬衫毛衣，优先无大标语的剪裁好款，越穿越耐看。',
        deepNote:
          '当外在徽标与噪音大幅减少后，设计者必须回归纸张克重、面料织法与车线工整度。克制的负空间反倒能向观者传递最笃定的品质自信。'
      }
    },
    {
      id: 136,
      phase: 28,
      dimension: 'expression',
      title: '极简穿搭灵感画册',
      bossName: '堆字杂报怪',
      bossTaunt: '时尚指南塞满三百字唠叨，谁还有空挑明天的衣！',
      taskPrompt: '精修三项灵感页，把碎碎念变成一秒看懂的穿搭卡',
      knowledgeTitle: '虚拟造型编辑官',
      badgeName: '胶囊灵感画册章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'clean_slide_redesign',
        aspects: [
          {
            id: 'look_text',
            label: '搭配口诀',
            initialOptionId: 'wall_full_look',
            options: [
              {
                id: 'wall_full_look',
                label: '长文铺满',
                isBest: false,
                feedback: '大段搭配理论堆满整页，看两行就困意袭来。'
              },
              {
                id: 'half_some_look',
                label: '删掉一半',
                isBest: false,
                feedback: '简洁了一些，但还是不够利落抓眼球。'
              },
              {
                id: 'short_key_look',
                label: '三句口诀',
                isBest: true,
                feedback: '提炼色系比例和材质三点，一眼学会立刻穿！'
              }
            ]
          },
          {
            id: 'look_chart',
            label: '色比图解',
            initialOptionId: 'mess_rainbow_look',
            options: [
              {
                id: 'mess_rainbow_look',
                label: '彩虹柱图',
                isBest: false,
                feedback: '五花八门的颜色齐喊，看不清主色到底是谁。'
              },
              {
                id: 'plain_raw_look',
                label: '全灰无重',
                isBest: false,
                feedback: '整齐却没有强调柱，找不到核心推荐色比。'
              },
              {
                id: 'focus_clean_look',
                label: '聚焦主柱',
                isBest: true,
                feedback: '灰衬辅色只亮主角，黄金穿搭比秒速入脑！'
              }
            ]
          },
          {
            id: 'look_bg',
            label: '版面底色',
            initialOptionId: 'loud_busy_look',
            options: [
              {
                id: 'loud_busy_look',
                label: '紫黑花底',
                isBest: false,
                feedback: '眩光花底抢走衣物配色，看着实在太累眼。'
              },
              {
                id: 'plain_cold_look',
                label: '冷灰底面',
                isBest: false,
                feedback: '略显冰冷生硬，缺少时尚杂志的柔暖质感。'
              },
              {
                id: 'clean_warm_look',
                label: '留白暖纸',
                isBest: true,
                feedback: '柔暖白底配齐整网格，像翻开高定杂志内页！'
              }
            ]
          }
        ]
      },
      hints: [
        '做穿搭攻略像做PPT：精简成三条口诀、色比图表只亮一柱。',
        '换成洁净暖白素底，才能不偏色地展示衣物搭配效果。'
      ],
      explanation: {
        summary: '三条短句、聚焦色比与暖白底面，让穿搭灵感清爽又实用。',
        dailyTip: '手机建个相册存自己的满意穿搭，配一句“色系+鞋包”备注。',
        deepNote:
          '视觉化沉淀能显著降低日常选择成本。用标准化卡片与中性白底归档个人穿搭公式，能让你在换季采购时一眼看清缺口避免冲动买重。'
      }
    },
    {
      id: 137,
      phase: 28,
      dimension: 'expression',
      title: '衣橱色系秋韵卡',
      bossName: '赛博撞节怪',
      bossTaunt: '秋冬配色卡用荧光紫和巨章，像电子游戏促销！',
      taskPrompt: '重设三项季节配色卡气质，找回温润秋日高级感',
      knowledgeTitle: '虚拟季彩顾问官',
      badgeName: '秋日赭墨色卡章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'solar_term_poster',
        aspects: [
          {
            id: 'season_pal',
            label: '季彩主调',
            initialOptionId: 'cyber_neon_s',
            options: [
              {
                id: 'cyber_neon_s',
                label: '荧光霓虹',
                isBest: false,
                feedback: '高饱和炫色刺痛双目，完全脱离秋冬织物温厚。'
              },
              {
                id: 'muddy_black_s',
                label: '暗沉死黑',
                isBest: false,
                feedback: '压抑发闷没有呼吸光感，秋冬穿容易显没精神。'
              },
              {
                id: 'autumn_ochre_s',
                label: '赭墨温调',
                isBest: true,
                feedback: '卡其暖米配远山墨灰，披上围巾就有秋意！'
              }
            ]
          },
          {
            id: 'season_rhy',
            label: '文案排布',
            initialOptionId: 'squeezed_center_s',
            options: [
              {
                id: 'squeezed_center_s',
                label: '居中堆挤',
                isBest: false,
                feedback: '字块硬怼正中间，压垮了原本优雅的画面留白。'
              },
              {
                id: 'diagonal_rand_s',
                label: '倾斜乱飞',
                isBest: false,
                feedback: '版式歪斜躁动不安，少了知性衣橱的从容。'
              },
              {
                id: 'airy_vert_s',
                label: '竖排舒展',
                isBest: true,
                feedback: '竖排疏朗错落如画报题签，视线流转超雅致！'
              }
            ]
          },
          {
            id: 'season_seal',
            label: '色彩锚点',
            initialOptionId: 'giant_big_s',
            options: [
              {
                id: 'giant_big_s',
                label: '巨型红印',
                isBest: false,
                feedback: '强调色块大到失控，整张色卡被红色吞没了。'
              },
              {
                id: 'missing_no_s',
                label: '缺失点睛',
                isBest: false,
                feedback: '没有一点暖红收束，整体色盘显得平淡松散。'
              },
              {
                id: 'vermilion_small_s',
                label: '小巧朱点',
                isBest: true,
                feedback: '一枚小朱印如红唇或小红帽，一秒激活全套！'
              }
            ]
          }
        ]
      },
      hints: [
        '秋冬高级衣橱的配色秘诀：赭墨低彩铺底+竖向留白。',
        '像口红或小丝巾一样，只点一枚小巧朱红锚点就够出彩。'
      ],
      explanation: {
        summary: '赭墨温调铺底、舒展留白排版与小巧朱红点睛，优雅贯穿四季。',
        dailyTip: '全身穿驼灰或深黑大衣时，涂一抹暖豆沙唇或背小红小包就够。',
        deepNote:
          '这正是服装“点缀色原则”与东方海报的共振：当95%的视觉面积交由低饱和自然色稳住格局，仅2%～5%的高彩度暖红便能创造令人难忘的高光时刻。'
      }
    },
    {
      id: 138,
      phase: 28,
      dimension: 'composition',
      title: '落地镜前的框景拍',
      bossName: '挡镜杂物怪',
      bossTaunt: '镜子边堆满纸箱拖鞋，暖光全遮进漆黑死角！',
      taskPrompt: '点选暖灯焦点，借玄关镜框打造杂志级对镜穿搭',
      knowledgeTitle: '虚拟对镜构图师',
      badgeName: '拱镜柔光构图章',
      mechanicType: 'composition_frame',
      mechanicConfig: {
        scenePreset: 'window_frame_depth',
        spots: [
          {
            id: 'mirror_dark_edge',
            label: '暗角遮光',
            xPercent: 14,
            yPercent: 22,
            isCorrect: false,
            feedback: '躲进阴影边缘被遮住大半，不起提亮引导作用。'
          },
          {
            id: 'mirror_dead_mid',
            label: '挡在正心',
            xPercent: 50,
            yPercent: 52,
            isCorrect: false,
            feedback: '糊在镜面正中央挡住风景，纵深呼吸感归零。'
          },
          {
            id: 'mirror_thirds_spot',
            label: '右上映照',
            xPercent: 64,
            yPercent: 38,
            isCorrect: true,
            feedback: '暖光点缀右上方交点，拱镜内外层次丰盈！'
          },
          {
            id: 'mirror_low_rim',
            label: '沉底贴边',
            xPercent: 52,
            yPercent: 84,
            isCorrect: false,
            feedback: '沉得太低贴死镜底，与上方弧框缺乏呼应。'
          }
        ]
      },
      hints: [
        '拱形镜框和门框都是现成画框，千万别让焦点糊在正中。',
        '把暖光移到右上方黄金区，与左侧绿植斜向呼应。'
      ],
      explanation: {
        summary: '借用门镜框架收拢杂乱边缘，焦点斜落交点更具杂志纵深。',
        dailyTip: '家里摆一面圆弧或拱形全身镜，门口对镜拍既显瘦又整齐。',
        deepNote:
          '框式构图把“前景框架”化为天然暗角，自动剔除视野周边的杂物噪音，让观者像透过取景器一样专注欣赏镜中的穿搭轮廓与比例。'
      }
    },
    {
      id: 139,
      phase: 28,
      dimension: 'daily',
      title: '买手店橱窗微更新',
      bossName: '清仓大字怪',
      bossTaunt: '红黄条幅糊满玻璃橱窗，好衣服全被挡在里面！',
      taskPrompt: '改造三项小店门面，把杂货摊升级为气质买手店',
      knowledgeTitle: '虚拟橱窗陈列官',
      badgeName: '暖街买手橱窗章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'street_corner_renewal',
        aspects: [
          {
            id: 'boutique_sign',
            label: '门头招牌',
            initialOptionId: 'loud_chaos_bt',
            options: [
              {
                id: 'loud_chaos_bt',
                label: '花哨大牌',
                isBest: false,
                feedback: '刺眼红黄蓝招牌喧闹无比，直接拉低衣服质感。'
              },
              {
                id: 'plain_gray_bt',
                label: '灰暗素板',
                isBest: false,
                feedback: '略显无神单调，在整条街上容易被路人忽略。'
              },
              {
                id: 'unify_warm_bt',
                label: '统一雅牌',
                isBest: true,
                feedback: '深棕极简门头配克制白字，路人一看就想进！'
              }
            ]
          },
          {
            id: 'boutique_wall',
            label: '店面墙体',
            initialOptionId: 'dirty_old_bt',
            options: [
              {
                id: 'dirty_old_bt',
                label: '发灰陈旧',
                isBest: false,
                feedback: '脏灰斑驳让人误以为停业，进店欲望直线下降。'
              },
              {
                id: 'bright_white_bt',
                label: '惨白反光',
                isBest: false,
                feedback: '烈日下反射刺目，看不清玻璃橱窗里的穿搭。'
              },
              {
                id: 'warm_cream_bt',
                label: '暖米柔墙',
                isBest: true,
                feedback: '奶油暖米衬得橱窗织物更温润，氛围感满分！'
              }
            ]
          },
          {
            id: 'boutique_green',
            label: '街边景观',
            initialOptionId: 'none_mess_bt',
            options: [
              {
                id: 'none_mess_bt',
                label: '堆杂无绿',
                isBest: false,
                feedback: '纸箱衣架堆在门外挡道，破坏整洁高级印象。'
              },
              {
                id: 'pot_small_bt',
                label: '单盆小草',
                isBest: false,
                feedback: '太零星了点缀不足，缺少令人驻足的街角暖意。'
              },
              {
                id: 'bench_lush_bt',
                label: '木椅茂绿',
                isBest: true,
                feedback: '门前原木长椅与饱满绿植，成了街拍网红角！'
              }
            ]
          }
        ]
      },
      hints: [
        '高质感买手店的门面公式：克制统一门头+暖米柔墙托底。',
        '门外摆张原木长椅与饱满绿植，把橱窗变成可停留的风景。'
      ],
      explanation: {
        summary: '简洁门头、柔和米墙与木椅绿植，让穿搭小店自带高级滤镜。',
        dailyTip: '判断一家服装店品味如何，先看它敢不敢留出干净透明橱窗。',
        deepNote:
          '商业视觉陈列（VM）通过降低门面色彩噪音来抬升商品感知价值。干净透亮的暖米背景能让面料褶皱与色泽成为街道上最柔和的视觉焦点。'
      }
    },
    {
      id: 140,
      phase: 28,
      dimension: 'daily',
      title: '个人风格回顾展',
      bossName: '跟风乱搭怪',
      bossTaunt: '今年追啥明儿买啥，衣柜爆满却还是没衣服穿！',
      taskPrompt: '统合第七章穿搭审美，策展你的永恒胶囊衣橱展',
      knowledgeTitle: '虚拟风格策展人',
      badgeName: '永恒胶囊衣橱章',
      mechanicType: 'makeover_workshop',
      mechanicConfig: {
        scenePreset: 'graduation_exhibition_curation',
        aspects: [
          {
            id: 'style_space',
            label: '展架间距',
            initialOptionId: 'crowd_mess_st',
            options: [
              {
                id: 'crowd_mess_st',
                label: '挤撞歪斜',
                isBest: false,
                feedback: '单品堆叠压皱变形，看不清彼此呼应的轮廓线。'
              },
              {
                id: 'tight_flat_st',
                label: '排齐偏密',
                isBest: false,
                feedback: '整洁了些却塞太满，失去了精选留白的从容感。'
              },
              {
                id: 'museum_even_st',
                label: '舒展匀距',
                isBest: true,
                feedback: '精选核心单品匀距挂展，一眼认清个人风格！'
              }
            ]
          },
          {
            id: 'style_light',
            label: '展厅打光',
            initialOptionId: 'dark_flat_st',
            options: [
              {
                id: 'dark_flat_st',
                label: '昏暗平光',
                isBest: false,
                feedback: '光色沉闷发暗，羊毛丝绸的光泽全被掩盖了。'
              },
              {
                id: 'half_plain_st',
                label: '普通白照',
                isBest: false,
                feedback: '照亮了却没有焦点情绪，缺少策展仪式感。'
              },
              {
                id: 'spot_focus_st',
                label: '柔暖聚光',
                isBest: true,
                feedback: '三束暖光打在代表作上，衣橱仿佛私人美术馆！'
              }
            ]
          },
          {
            id: 'style_wall',
            label: '基调墙色',
            initialOptionId: 'loud_chaos_st',
            options: [
              {
                id: 'loud_chaos_st',
                label: '花红抢戏',
                isBest: false,
                feedback: '艳丽底墙把衣物颜色都染偏，难以判断协调度。'
              },
              {
                id: 'cold_raw_st',
                label: '冷灰无温',
                isBest: false,
                feedback: '略显冷清机械，少了个人风格的温暖叙事。'
              },
              {
                id: 'morandi_warm_st',
                label: '暖雅素墙',
                isBest: true,
                feedback: '低饱和暖灰托出隽永剪裁，第七章圆满落幕！'
              }
            ]
          }
        ]
      },
      hints: [
        '真正的胶囊衣橱不是买得最少，而是每件都匀距透气且互搭。',
        '用暖雅素墙托底、柔暖聚光聚焦，留住只属于你的永恒风格。'
      ],
      explanation: {
        summary: '精选匀距、柔暖聚光与暖雅素墙，用策展思维打理个人风格。',
        dailyTip: '每季买新衣前问自己：它能否和我现有三件衣服组成新搭配？',
        deepNote:
          '从肤色冷暖、三色法则到比例塑形，穿搭终章回归“认识自己”：舍弃盲目跟风，用低饱和基础款与清晰比例搭建可自由呼吸的个人胶囊衣橱。'
      }
    }
  ];

  ArtQuestRPG.registerLevels(LEVELS_81_140);
})(typeof globalThis !== 'undefined' ? globalThis : window);

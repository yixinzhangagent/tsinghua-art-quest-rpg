'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT_DIR = path.resolve(__dirname, '..');
const JS_DIR = path.join(ROOT_DIR, 'js');

const LOAD_ORDER = [
  'core-contract.js',
  'sound-fx.js',
  'levels-1-10.js',
  'levels-11-20.js',
  'levels-21-80.js',
  'levels-81-140.js',
  'levels-141-200.js',
  'battle-stage.js',
  'storage.js',
  'atlas-dungeons-rank.js',
  'telemetry-ops.js'
];

const ALLOWED_URL_PREFIXES = [
  'http://www.w3.org/2000/svg',
  'https://abacus.jasoncameron.dev',
  'https://yixinzhangagent.github.io'
];

const FORBIDDEN_STORAGE_KEYS = [
  'tsinghua_art_quest_save_v1',
  'tsinghua_art_quest_candidate_v2'
];

const FORBIDDEN_OFFICIAL_SEAL_TERMS = [
  '教务处盖章',
  '官方公章',
  '清华大学印',
  '美术学院公章',
  '学士学位证书',
  '硕士学位证书',
  '博士学位证书',
  '教育部认证'
];

function createMockLocalStorage(seed) {
  const store = new Map();
  if (seed && typeof seed === 'object') {
    const keys = Object.keys(seed);
    for (let i = 0; i < keys.length; i += 1) {
      store.set(keys[i], String(seed[keys[i]]));
    }
  }
  return {
    getItem(key) {
      return store.has(String(key)) ? store.get(String(key)) : null;
    },
    setItem(key, value) {
      store.set(String(key), String(value));
    },
    removeItem(key) {
      store.delete(String(key));
    },
    clear() {
      store.clear();
    },
    key(index) {
      const keys = Array.from(store.keys());
      return index >= 0 && index < keys.length ? keys[index] : null;
    },
    get length() {
      return store.size;
    },
    _dump() {
      return Object.fromEntries(store.entries());
    }
  };
}

function createMockAudioContextClass() {
  const instances = [];

  class MockAudioContext {
    constructor() {
      this.state = 'suspended';
      this.currentTime = 0;
      this.destination = { kind: 'mock_destination' };
      this.oscillators = [];
      this.gains = [];
      this.resumeCalls = 0;
      instances.push(this);
    }

    resume() {
      this.resumeCalls += 1;
      this.state = 'running';
      return Promise.resolve();
    }

    createOscillator() {
      const osc = {
        type: 'sine',
        connectedTo: [],
        startedAt: null,
        stoppedAt: null,
        freqCalls: [],
        frequency: {
          setValueAtTime(value, startTime) {
            osc.freqCalls.push({ kind: 'setValueAtTime', value, startTime });
          },
          exponentialRampToValueAtTime(value, endTime) {
            osc.freqCalls.push({ kind: 'exponentialRampToValueAtTime', value, endTime });
          }
        },
        connect(target) {
          osc.connectedTo.push(target);
          return target;
        },
        start(when) {
          osc.startedAt = when;
        },
        stop(when) {
          osc.stoppedAt = when;
        }
      };
      this.oscillators.push(osc);
      return osc;
    }

    createGain() {
      const gainNode = {
        connectedTo: [],
        gainCalls: [],
        gain: {
          setValueAtTime(value, startTime) {
            gainNode.gainCalls.push({ kind: 'setValueAtTime', value, startTime });
          },
          linearRampToValueAtTime(value, endTime) {
            gainNode.gainCalls.push({ kind: 'linearRampToValueAtTime', value, endTime });
          },
          exponentialRampToValueAtTime(value, endTime) {
            gainNode.gainCalls.push({ kind: 'exponentialRampToValueAtTime', value, endTime });
          }
        },
        connect(target) {
          gainNode.connectedTo.push(target);
          return target;
        }
      };
      this.gains.push(gainNode);
      return gainNode;
    }
  }

  return { MockAudioContext, instances };
}

function createSandbox(options) {
  const opts = options || {};
  const mockStorage = opts.localStorage || createMockLocalStorage();
  const audioMock = opts.audioMock || createMockAudioContextClass();
  let fakeNowMs = 1000000;

  class FakeDate extends Date {
    constructor(...args) {
      if (args.length === 0) {
        super(fakeNowMs);
      } else {
        super(...args);
      }
    }
    static now() {
      return fakeNowMs;
    }
  }

  const sandbox = {
    console,
    Date: FakeDate,
    Math,
    JSON,
    Object,
    Array,
    Map,
    Set,
    Number,
    String,
    Boolean,
    RegExp,
    Error,
    Promise,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    localStorage: mockStorage,
    AudioContext: audioMock.MockAudioContext,
    URLSearchParams,
    setTimeout,
    clearTimeout,
    location: opts.location || { protocol: 'file:', search: '', href: 'file:///index.html' }
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;

  const context = vm.createContext(sandbox);
  for (let i = 0; i < LOAD_ORDER.length; i += 1) {
    const fileName = LOAD_ORDER[i];
    const filePath = path.join(JS_DIR, fileName);
    const code = fs.readFileSync(filePath, 'utf8');
    vm.runInContext(code, context, { filename: filePath });
  }

  return {
    sandbox,
    ArtQuestRPG: sandbox.ArtQuestRPG,
    localStorage: mockStorage,
    audioMock,
    advanceTime(ms) {
      fakeNowMs += ms;
    }
  };
}

function assertBalancedSvg(svg, label) {
  assert.strictEqual(typeof svg, 'string', `${label}: SVG 必须是字符串`);
  const trimmed = svg.trim();
  assert.ok(trimmed.startsWith('<svg'), `${label}: SVG 必须以 <svg 开头`);
  assert.ok(trimmed.endsWith('</svg>'), `${label}: SVG 必须以 </svg> 结尾`);
  assert.ok(!/\bNaN\b/.test(trimmed), `${label}: SVG 不得包含 NaN`);
  assert.ok(!/\bundefined\b/.test(trimmed), `${label}: SVG 不得包含 undefined`);
  assert.ok(!trimmed.includes('[object Object]'), `${label}: SVG 不得包含 [object Object]`);

  const withoutComments = trimmed.replace(/<!--[\s\S]*?-->/g, '');
  const tagRegex = /<\/?([a-zA-Z][\w:-]*)(?:[^>"']|"[^"]*"|'[^']*')*>/g;
  const stack = [];
  let match;
  while ((match = tagRegex.exec(withoutComments)) !== null) {
    const full = match[0];
    const tagName = match[1];
    const isClosing = full.startsWith('</');
    const selfClose = !isClosing && full.endsWith('/>');
    if (isClosing) {
      assert.ok(stack.length > 0, `${label}: 多余闭合标签 </${tagName}>`);
      const top = stack.pop();
      assert.strictEqual(top, tagName, `${label}: 标签不匹配，期望 </${top}> 实际 </${tagName}>`);
    } else if (!selfClose) {
      stack.push(tagName);
    }
  }
  assert.strictEqual(stack.length, 0, `${label}: 存在未闭合标签: ${stack.join(', ')}`);
}

function assertThrowsWithMatch(fn, pattern, label) {
  let threw = false;
  let message = '';
  try {
    fn();
  } catch (err) {
    threw = true;
    message = err && err.message ? err.message : String(err);
  }
  assert.strictEqual(threw, true, `${label}: 应当抛出异常`);
  if (pattern) {
    assert.match(message, pattern, `${label}: 错误信息不匹配，实际: ${message}`);
  }
}

function stripJsComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1');
}

function stripHtmlComments(source) {
  return source.replace(/<!--[\s\S]*?-->/g, '');
}

function stripCssComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '');
}

function createResultsTracker() {
  const passed = [];
  const failed = [];

  function check(name, fn) {
    try {
      const detail = fn();
      passed.push({ name, detail: typeof detail === 'string' ? detail : '' });
      console.log(`  [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      failed.push({ name, error: msg });
      console.error(`  [FAIL] ${name} — ${msg}`);
    }
  }

  return { passed, failed, check };
}

function runSuite() {
  const tracker = createResultsTracker();
  const env = createSandbox({
    localStorage: createMockLocalStorage({
      tsinghua_art_quest_save_v1: '{"legacy":"old_v1"}',
      tsinghua_art_quest_candidate_v2: '{"legacy":"candidate_v2"}'
    })
  });
  const RPG = env.ArtQuestRPG;

  console.log('\n=== 1. 200 关 Schema、十卷四十期与手机端精简字数机械断言 ===');
  tracker.check('加载顺序与 200 关基础结构', () => {
    const levels = RPG.getAllLevels();
    assert.strictEqual(levels.length, 200, '关卡总数须为 200');
    assert.strictEqual(RPG.CHAPTERS.length, 10, '章节总数须为 10');
    assert.strictEqual(RPG.PHASES.length, 40, '期数总数须为 40');
    assert.strictEqual(RPG.RANK_LADDER.length, 21, '核心等级阶梯须为 21 (0..20)');
    assert.strictEqual(RPG.MASTER_RANK_LADDER.length, 180, '大师等级阶梯须为 180 (21..200)');
    assert.strictEqual(RPG.CERTIFICATE_FRAMES.length, 5, '证书画框须为 5 款');

    const seenIds = new Set();
    const phaseCounts = {};
    const dims = new Set();

    for (let i = 0; i < levels.length; i += 1) {
      const lvl = levels[i];
      assert.strictEqual(lvl.id, i + 1, `关卡顺序 ID 异常: ${lvl.id}`);
      assert.ok(!seenIds.has(lvl.id), `重复关卡 ID: ${lvl.id}`);
      seenIds.add(lvl.id);
      assert.strictEqual(RPG.validateLevelSchema(lvl), true, `关卡 ${lvl.id} Schema 校验失败`);
      phaseCounts[lvl.phase] = (phaseCounts[lvl.phase] || 0) + 1;
      dims.add(lvl.dimension);
    }

    for (let p = 1; p <= 40; p += 1) {
      assert.strictEqual(phaseCounts[p], 5, `第 ${p} 期须恰好 5 关，实际 ${phaseCounts[p]}`);
    }
    ['color', 'composition', 'expression', 'daily'].forEach((dim) => {
      assert.ok(dims.has(dim), `缺少维度: ${dim}`);
    });
    return '200 关 / 10 章 / 40 期×5 关 / 4 大维度 / 5 画框全覆盖';
  });

  tracker.check('L1 极简交互：仅 2 条滑块且无一键通关预设', () => {
    const l1 = RPG.getLevelById(1);
    assert.strictEqual(l1.mechanicType, 'color_tuner');
    assert.strictEqual(l1.mechanicConfig.controls.length, 2, 'L1 必须仅 2 条滑块');
    const presets = l1.mechanicConfig.quickPresets || [];
    for (let i = 0; i < presets.length; i += 1) {
      const res = RPG.BattleStage.evaluateAttempt(l1, { values: presets[i].values });
      assert.strictEqual(res.passed, false, `L1 预设 "${presets[i].label}" 不应一键通关`);
    }
    const bsCode = fs.readFileSync(path.join(JS_DIR, 'battle-stage.js'), 'utf8');
    assert.ok(!bsCode.includes('quickPresets'), 'battle-stage.js 不应渲染 quickPresets 一键通关按钮');
    return `controls=${l1.mechanicConfig.controls.length}, quickPresets 通关数=0`;
  });

  tracker.check('L2 精简文案与落点标签字数', () => {
    const l2 = RPG.getLevelById(2);
    assert.strictEqual(l2.mechanicType, 'composition_frame');
    assert.ok(l2.taskPrompt.trim().length <= 28, `L2 taskPrompt 超 28 字: ${l2.taskPrompt}`);
    assert.strictEqual(l2.mechanicConfig.spots.length, 4, 'L2 须为 4 个落点');
    for (let i = 0; i < l2.mechanicConfig.spots.length; i += 1) {
      const lbl = l2.mechanicConfig.spots[i].label.trim();
      assert.ok(lbl.length <= 6, `L2 落点标签超 6 字: ${lbl}`);
    }
    return `taskPrompt=${l2.taskPrompt.trim().length}字, 4个落点均≤6字`;
  });

  tracker.check('全部 200 关 bossName/bossTaunt/summary 手机字数上限', () => {
    const levels = RPG.getAllLevels();
    let maxBossName = 0;
    let maxTaunt = 0;
    let maxSummary = 0;
    for (let i = 0; i < levels.length; i += 1) {
      const lvl = levels[i];
      const bn = lvl.bossName.trim().length;
      const bt = lvl.bossTaunt.trim().length;
      const sm = lvl.explanation.summary.trim().length;
      assert.ok(bn <= 9, `L${lvl.id} bossName 超 9 字 (${bn}): ${lvl.bossName}`);
      assert.ok(bt <= 26, `L${lvl.id} bossTaunt 超 26 字 (${bt}): ${lvl.bossTaunt}`);
      assert.ok(sm <= 52, `L${lvl.id} explanation.summary 超 52 字 (${sm}): ${lvl.explanation.summary}`);
      maxBossName = Math.max(maxBossName, bn);
      maxTaunt = Math.max(maxTaunt, bt);
      maxSummary = Math.max(maxSummary, sm);
    }
    return `max bossName=${maxBossName}/9, bossTaunt=${maxTaunt}/26, summary=${maxSummary}/52`;
  });

  console.log('\n=== 2. 原创清华美院大门、20 只怪兽、20 张虚拟证书与 21 阶进阶 ===');
  tracker.check('原创美院大门开合双态 SVG 与防伪声明', () => {
    const closedSvg = RPG.renderAcademyGateSvg({ doorsOpen: false });
    const openSvg = RPG.renderAcademyGateSvg({ doorsOpen: true });
    assertBalancedSvg(closedSvg, 'gate_closed');
    assertBalancedSvg(openSvg, 'gate_open');
    assert.notStrictEqual(closedSvg, openSvg, '开关门 SVG 输出必须不同');
    assert.ok(closedSvg.includes('虚拟清华美院'), '大门插画须含“虚拟清华美院”');
    assert.ok(openSvg.includes('虚拟清华美院'), '开门插画须含“虚拟清华美院”');

    const awake0 = RPG.renderGateAwakeningSvg(0, { doorsOpen: false });
    const awake50 = RPG.renderGateAwakeningSvg(50, { doorsOpen: false });
    const awake100 = RPG.renderGateAwakeningSvg(100, { doorsOpen: true });
    assertBalancedSvg(awake0, 'gate_awaken_0');
    assertBalancedSvg(awake50, 'gate_awaken_50');
    assertBalancedSvg(awake100, 'gate_awaken_100');
    assert.notStrictEqual(awake0, awake50, '魔镜 0% 与 50% 输出必须不同');
    assert.notStrictEqual(awake50, awake100, '魔镜 50% 与 100% 输出必须不同');
    FORBIDDEN_OFFICIAL_SEAL_TERMS.forEach((term) => {
      assert.ok(!closedSvg.includes(term) && !openSvg.includes(term) && !awake100.includes(term), `大门 SVG 不得包含伪官方词: ${term}`);
    });
    return '双态校门 + 三档审美魔镜对比 SVG 全部合法且含虚拟标识';
  });

  tracker.check('200 只审美迷障怪 idle/hit/purified 三态合法且核心互异', () => {
    const idleCoreSet = new Set();
    const idleMasterSet = new Set();
    for (let id = 1; id <= 200; id += 1) {
      const idle = RPG.renderMonsterSvg(id, 'idle', 48);
      const hit = RPG.renderMonsterSvg(id, 'hit', 48);
      const purified = RPG.renderMonsterSvg(id, 'purified', 48);
      assertBalancedSvg(idle, `monster_${id}_idle`);
      assertBalancedSvg(hit, `monster_${id}_hit`);
      assertBalancedSvg(purified, `monster_${id}_purified`);
      assert.ok(idle.includes('width="48"') && idle.includes('height="48"'), `L${id} 怪兽尺寸须为 48`);
      assert.notStrictEqual(idle, hit, `L${id} idle 与 hit 状态相同`);
      assert.notStrictEqual(hit, purified, `L${id} hit 与 purified 状态相同`);
      assert.notStrictEqual(idle, purified, `L${id} idle 与 purified 状态相同`);
      if (id <= 20) {
        idleCoreSet.add(idle);
      } else {
        idleMasterSet.add(idle);
      }
    }
    assert.strictEqual(idleCoreSet.size, 20, '核心 20 只怪兽 idle SVG 须各不相同');
    assert.strictEqual(idleMasterSet.size, 180, '大师 180 只怪兽 idle SVG 须各不相同');
    return '200×3=600 枚怪兽 SVG 全部合法且 20+180 全互异';
  });

  tracker.check('21 阶虚拟等级阶梯与关键里程碑文案', () => {
    assert.strictEqual(RPG.RANK_LADDER.length, 21, '等级阶梯须恰好 21 阶 (0..20)');
    assert.strictEqual(
      RPG.getRankByClearedCount(2).milestoneMessage,
      '成功通过虚拟的清华大学美术学院一年级！'
    );
    assert.strictEqual(
      RPG.getRankByClearedCount(19).milestoneMessage,
      '恭喜成为虚拟的清华美术学院美术学教授（教授三）！'
    );
    const dean = RPG.getRankByClearedCount(20);
    assert.strictEqual(dean.rankName, '院长');
    assert.ok(dean.rankFullTitle.includes('虚拟院长'), '第 20 关头衔须含“虚拟院长”');
    return '21 阶齐全，L2/L19/L20 文案精确匹配';
  });

  tracker.check('200 张唯一虚拟证书与 200 枚唯一 SVG 徽章', () => {
    const codes = new Set();
    const badges = new Set();
    const coreTitles = new Set();
    const levels = RPG.getAllLevels();
    for (let i = 0; i < levels.length; i += 1) {
      const lvl = levels[i];
      const cert = RPG.buildLevelCertificate(lvl, { stars: 3, lastClearedAt: '2027-01-01T00:00:00.000Z' }, 'paper_classic');
      assert.ok(!codes.has(cert.certificateCode), `证书编号重复: ${cert.certificateCode}`);
      codes.add(cert.certificateCode);
      if (lvl.id <= 20) {
        assert.ok(!coreTitles.has(cert.virtualRankTitle), `核心虚拟头衔重复: ${cert.virtualRankTitle}`);
        coreTitles.add(cert.virtualRankTitle);
      }
      assert.ok(cert.disclaimer.includes('虚拟'), `L${lvl.id} 证书缺少虚拟声明`);
      assert.ok(cert.disclaimer.includes('不代表真实'), `L${lvl.id} 证书缺少非真实学历声明`);
      FORBIDDEN_OFFICIAL_SEAL_TERMS.forEach((term) => {
        assert.ok(!cert.certificateTitle.includes(term) && !cert.virtualRankTitle.includes(term), `证书含违禁词: ${term}`);
      });

      const badgeSvg = RPG.renderBadgeSvg(lvl.id, 56);
      assertBalancedSvg(badgeSvg, `badge_${lvl.id}`);
      assert.ok(!badges.has(badgeSvg), `L${lvl.id} 徽章 SVG 重复`);
      badges.add(badgeSvg);
    }
    assert.strictEqual(codes.size, 200);
    assert.strictEqual(coreTitles.size, 20);
    assert.strictEqual(badges.size, 200);
    return '200 编号 / 20 核心头衔 / 200 徽章全唯一且含非真实声明';
  });

  console.log('\n=== 3. 200 关打怪可解性与动态画布变化 ===');
  tracker.check('全部 200 关：samplePass 必过、sampleFail/初始必败、SVG 合法且确实变化', () => {
    const levels = RPG.getAllLevels();
    for (let i = 0; i < levels.length; i += 1) {
      const lvl = levels[i];
      const initAtt = RPG.BattleStage.getInitialAttempt(lvl);
      const passAtt = RPG.BattleStage.getPassingAttempt(lvl);
      const initEval = RPG.BattleStage.evaluateAttempt(lvl, initAtt);
      const passEval = RPG.BattleStage.evaluateAttempt(lvl, passAtt);
      assert.strictEqual(initEval.passed, false, `L${lvl.id} 初始尝试应当必败`);
      assert.strictEqual(passEval.passed, true, `L${lvl.id} 通关尝试应当必过 (${passEval.feedback})`);

      if (lvl.mechanicType === 'color_tuner') {
        const sp = RPG.BattleStage.evaluateAttempt(lvl, { values: lvl.mechanicConfig.samplePassValues });
        const sf = RPG.BattleStage.evaluateAttempt(lvl, { values: lvl.mechanicConfig.sampleFailValues });
        assert.strictEqual(sp.passed, true, `L${lvl.id} samplePassValues 必须通过`);
        assert.strictEqual(sf.passed, false, `L${lvl.id} sampleFailValues 必须失败`);
      }

      const initSvg = RPG.BattleStage.renderSceneSvg(lvl, initAtt, { showHints: false });
      const passSvg = RPG.BattleStage.renderSceneSvg(lvl, passAtt, { showHints: false });
      assertBalancedSvg(initSvg, `L${lvl.id}_init_scene`);
      assertBalancedSvg(passSvg, `L${lvl.id}_pass_scene`);
      assert.notStrictEqual(initSvg, passSvg, `L${lvl.id} 初始与通关画布未发生变化`);
    }
    return '200/200 初始必败、通关必过、samplePass/Fail 全过、画布双态合法且变化';
  });

  tracker.check('L1 色温冷暖与高饱和刺眼提示响应', () => {
    const l1 = RPG.getLevelById(1);
    const coldRes = RPG.BattleStage.evaluateAttempt(l1, { values: { hue: 205, saturation: 60 } });
    assert.strictEqual(coldRes.passed, false);
    assert.ok(coldRes.feedback.includes('冷'), `L1 冷色反馈应提示冷: ${coldRes.feedback}`);
    const coldSvg = RPG.BattleStage.renderSceneSvg(l1, { values: { hue: 205, saturation: 60 } });
    assert.ok(coldSvg.includes('冰冷发寒'), 'L1 冷色 SVG 应提示冰冷发寒');

    const vividRes = RPG.BattleStage.evaluateAttempt(l1, { values: { hue: 30, saturation: 94 } });
    assert.strictEqual(vividRes.passed, false);
    assert.ok(/艳|刺眼/.test(vividRes.feedback), `L1 高饱和反馈应提示艳/刺眼: ${vividRes.feedback}`);
    const vividSvg = RPG.BattleStage.renderSceneSvg(l1, { values: { hue: 30, saturation: 94 } });
    assert.ok(vividSvg.includes('太艳刺眼'), 'L1 高饱和 SVG 应提示太艳刺眼');

    const hotRes = RPG.BattleStage.evaluateAttempt(l1, { values: { hue: 15, saturation: 60 } });
    assert.strictEqual(hotRes.passed, false);
    assert.ok(hotRes.feedback.includes('偏红'), `L1 极低色相反馈应提示偏红: ${hotRes.feedback}`);

    const failSample = l1.mechanicConfig.sampleFailValues;
    const initAtt = RPG.BattleStage.getInitialAttempt(l1);
    assert.notDeepStrictEqual(failSample, initAtt.values, 'L1 sampleFailValues 应与初始状态不同以形成有效反例');
    const failSampleRes = RPG.BattleStage.evaluateAttempt(l1, { values: failSample });
    assert.strictEqual(failSampleRes.passed, false, 'L1 sampleFailValues 必须不可通关');
    const sweetSvg = RPG.BattleStage.renderSceneSvg(l1, { values: { hue: 30, saturation: 60 } });
    assertBalancedSvg(sweetSvg, 'L1_sweet_spot_scene');
    assert.notStrictEqual(sweetSvg, coldSvg);
    assert.notStrictEqual(sweetSvg, vividSvg);
    return '冷色/偏红/刺眼三向反馈、有效反例与小猫三态均响应';
  });

  tracker.check('inspectResonance 四机制返回结构与不剧透原则', () => {
    const l1 = RPG.getLevelById(1);
    const l1Init = RPG.BattleStage.inspectResonance(l1, RPG.BattleStage.getInitialAttempt(l1));
    assert.strictEqual(l1Init.mode, 'tuner');
    assert.strictEqual(l1Init.totalCount, 2);
    assert.strictEqual(l1Init.matchedCount, 0);
    assert.strictEqual(l1Init.allLocked, false);

    const l1Half = RPG.BattleStage.inspectResonance(l1, { values: { hue: 30, saturation: 92 } });
    assert.strictEqual(l1Half.matchedCount, 1);
    assert.strictEqual(l1Half.allLocked, false);

    const l1Full = RPG.BattleStage.inspectResonance(l1, RPG.BattleStage.getPassingAttempt(l1));
    assert.strictEqual(l1Full.matchedCount, 2);
    assert.strictEqual(l1Full.allLocked, true);

    const l2 = RPG.getLevelById(2);
    const l2Pass = RPG.BattleStage.inspectResonance(l2, RPG.BattleStage.getPassingAttempt(l2));
    assert.strictEqual(l2Pass.allLocked, false, 'composition_frame 不得提前剧透正确答案');
    assert.strictEqual(l2Pass.ready, true);

    const l4 = RPG.getLevelById(4);
    const l4Pass = RPG.BattleStage.inspectResonance(l4, RPG.BattleStage.getPassingAttempt(l4));
    assert.strictEqual(l4Pass.allLocked, false, 'visual_choice 不得提前剧透正确答案');

    const l3 = RPG.getLevelById(3);
    const l3Pass = RPG.BattleStage.inspectResonance(l3, RPG.BattleStage.getPassingAttempt(l3));
    assert.strictEqual(l3Pass.mode, 'workshop');
    assert.strictEqual(l3Pass.allLocked, false, 'makeover_workshop 不得提前剧透正确答案');

    const insightCold = RPG.BattleStage.inspectLiveInsight(l1, { values: { hue: 205, saturation: 88 } });
    const insightVivid = RPG.BattleStage.inspectLiveInsight(l1, { values: { hue: 30, saturation: 92 } });
    const insightSweet = RPG.BattleStage.inspectLiveInsight(l1, { values: { hue: 30, saturation: 60 } });
    assert.ok(insightCold.length > 0 && !insightCold.includes('undefined'));
    assert.ok(insightVivid.includes('刺眼'));
    assert.ok(insightSweet.includes('暖琥珀'));
    return '4 机制结构正确、实时眼力解析准确且选择/工坊零剧透';
  });

  tracker.check('L2 取景大热区 r="30" 与 4 个 data-spot-id', () => {
    const l2 = RPG.getLevelById(2);
    const svg = RPG.BattleStage.renderSceneSvg(l2, RPG.BattleStage.getInitialAttempt(l2));
    const r30Matches = svg.match(/r="30"/g) || [];
    assert.strictEqual(r30Matches.length, 4, `L2 应有 4 个 r="30" 大热区圆点，实际 ${r30Matches.length}`);
    for (let i = 0; i < l2.mechanicConfig.spots.length; i += 1) {
      const sid = l2.mechanicConfig.spots[i].id;
      assert.ok(svg.includes(`data-spot-id="${sid}"`), `L2 SVG 缺少 data-spot-id="${sid}"`);
    }
    return '4 个 r="30" 热区与 data-spot-id 全覆盖';
  });

  tracker.check('L16 高对比导视 minDiff >= 58 边界拦截', () => {
    const l16 = RPG.getLevelById(16);
    const failEdge = RPG.BattleStage.evaluateAttempt(l16, {
      values: { bgLightness: 28, textLightness: 84, guideHue: 210 }
    });
    assert.strictEqual(failEdge.passed, false, '差值 56 (<58) 必须拦截');
    assert.ok(failEdge.feedback.includes('58'), `拦截反馈应含 58: ${failEdge.feedback}`);

    const passEdge = RPG.BattleStage.evaluateAttempt(l16, {
      values: { bgLightness: 26, textLightness: 84, guideHue: 210 }
    });
    assert.strictEqual(passEdge.passed, true, '差值 58 (=58) 应当通过');
    return 'diff=56 拦截 / diff=58 放行';
  });

  tracker.check('全部 visual_choice 关卡 4 变体 SVG 合法且互异', () => {
    const levels = RPG.getAllLevels().filter((l) => l.mechanicType === 'visual_choice');
    assert.ok(levels.length >= 4, '应至少有 4 个 visual_choice 关卡');
    for (let i = 0; i < levels.length; i += 1) {
      const lvl = levels[i];
      const set = new Set();
      const cards = lvl.mechanicConfig.cards;
      assert.strictEqual(cards.length, 4);
      for (let j = 0; j < cards.length; j += 1) {
        const svg = RPG.BattleStage.renderSceneSvg(lvl, { selectedCardId: cards[j].id }, {
          variantOverride: cards[j].visualVariant,
          isThumbnail: true
        });
        assertBalancedSvg(svg, `L${lvl.id}_variant_${cards[j].visualVariant}`);
        assert.ok(!set.has(svg), `L${lvl.id} 变体 ${cards[j].visualVariant} 与其他卡片 SVG 重复`);
        set.add(svg);
      }
    }
    return `${levels.length} 关 × 4 变体全部互异合法`;
  });

  tracker.check('全部 makeover_workshop 单维错误必败与 compareOriginal 差异', () => {
    const levels = RPG.getAllLevels().filter((l) => l.mechanicType === 'makeover_workshop');
    assert.ok(levels.length >= 5, '应至少有 5 个 makeover_workshop 关卡');
    for (let i = 0; i < levels.length; i += 1) {
      const lvl = levels[i];
      const passAtt = RPG.BattleStage.getPassingAttempt(lvl);
      const aspects = lvl.mechanicConfig.aspects;
      for (let j = 0; j < aspects.length; j += 1) {
        const asp = aspects[j];
        const wrongOpt = asp.options.find((o) => !o.isBest);
        const mutated = {
          selections: Object.assign({}, passAtt.selections, { [asp.id]: wrongOpt.id }),
          compareOriginal: false
        };
        const res = RPG.BattleStage.evaluateAttempt(lvl, mutated);
        assert.strictEqual(res.passed, false, `L${lvl.id} 单维错误 (${asp.id}=${wrongOpt.id}) 必须失败`);
      }

      const afterSvg = RPG.BattleStage.renderSceneSvg(lvl, passAtt, { compareOriginal: false });
      const origSvg = RPG.BattleStage.renderSceneSvg(lvl, passAtt, { compareOriginal: true });
      assertBalancedSvg(origSvg, `L${lvl.id}_compare_original`);
      assert.notStrictEqual(afterSvg, origSvg, `L${lvl.id} compareOriginal 开关未产生差异`);
    }
    return `${levels.length} 关单维错误必败且原貌对比有差异`;
  });

  console.log('\n=== 4. RPG 音效引擎（Mock AudioContext 实测） ===');
  tracker.check('全部 10 项音效调度正频率振荡器、静音零发声、toggle 恢复', () => {
    const soundEnv = createSandbox();
    const Sound = soundEnv.ArtQuestRPG.Sound;
    const instances = soundEnv.audioMock.instances;

    function countPositiveOscillators() {
      let count = 0;
      for (let i = 0; i < instances.length; i += 1) {
        const oscs = instances[i].oscillators;
        for (let j = 0; j < oscs.length; j += 1) {
          const osc = oscs[j];
          const hasPosFreq = osc.freqCalls.some((c) => c.value > 0);
          if (hasPosFreq && osc.startedAt !== null && osc.stoppedAt !== null) {
            count += 1;
          }
        }
      }
      return count;
    }

    const calls = [
      ['playGateOpen', () => Sound.playGateOpen()],
      ['playTap', () => Sound.playTap()],
      ['playSliderTick', () => { soundEnv.advanceTime(120); return Sound.playSliderTick(); }],
      ['playHint', () => Sound.playHint()],
      ['playResonance', () => Sound.playResonance()],
      ['playShieldBlock', () => Sound.playShieldBlock()],
      ['playBossDefeat(false)', () => Sound.playBossDefeat(false)],
      ['playBossDefeat(true)', () => Sound.playBossDefeat(true)],
      ['playCertPop', () => Sound.playCertPop()],
      ['playCoin', () => Sound.playCoin()]
    ];

    for (let i = 0; i < calls.length; i += 1) {
      const [label, fn] = calls[i];
      const before = countPositiveOscillators();
      const ok = fn();
      const after = countPositiveOscillators();
      assert.strictEqual(ok, true, `${label} 应返回 true`);
      assert.ok(after > before, `${label} 应调度至少 1 个正频率振荡器`);
    }

    assert.strictEqual(Sound.setEnabled(false), false);
    const mutedBefore = countPositiveOscillators();
    for (let i = 0; i < calls.length; i += 1) {
      const [label, fn] = calls[i];
      assert.strictEqual(fn(), false, `静音后 ${label} 应返回 false`);
    }
    assert.strictEqual(countPositiveOscillators(), mutedBefore, '静音后必须零新增振荡器');

    const resumed = Sound.toggle();
    assert.strictEqual(resumed, true, 'toggle() 应恢复为开启状态');
    assert.ok(countPositiveOscillators() > mutedBefore, 'toggle() 恢复后应发声');
    const beforeExtraTap = countPositiveOscillators();
    assert.strictEqual(Sound.playTap(), true);
    assert.ok(countPositiveOscillators() > beforeExtraTap, 'toggle() 后正常音效可继续发声');

    return `10/10 音效正常发声，静音拦截，toggle 恢复`;
  });

  console.log('\n=== 5. 隔离存档、星级、画框、副本、图谱、任务池与透明榜单 ===');
  tracker.check('STORAGE_KEY 隔离性与星级计算', () => {
    const Storage = RPG.Storage;
    assert.strictEqual(Storage.STORAGE_KEY, 'tsinghua_art_quest_rpg_v1');
    FORBIDDEN_STORAGE_KEYS.forEach((k) => {
      assert.notStrictEqual(Storage.STORAGE_KEY, k, `STORAGE_KEY 不得与旧工程冲突: ${k}`);
    });
    const fresh = Storage.createEmptyState();
    Storage.saveState(fresh);
    const dump = env.localStorage._dump();
    assert.strictEqual(dump.tsinghua_art_quest_save_v1, '{"legacy":"old_v1"}');
    assert.strictEqual(dump.tsinghua_art_quest_candidate_v2, '{"legacy":"candidate_v2"}');
    assert.ok(dump[Storage.STORAGE_KEY], '应写入专属隔离 STORAGE_KEY');

    assert.strictEqual(Storage.computeStars(0, 0), 3);
    assert.strictEqual(Storage.computeStars(1, 0), 2);
    assert.strictEqual(Storage.computeStars(0, 1), 2);
    assert.strictEqual(Storage.computeStars(1, 1), 1);
    return 'STORAGE_KEY 隔离且星级公式精确';
  });

  tracker.check('重玩低关不回退等级/解锁/最高星级', () => {
    const Storage = RPG.Storage;
    let st = Storage.createEmptyState();
    st = Storage.recordLevelClear(st, 1, 0, 0, false);
    st = Storage.recordLevelClear(st, 2, 0, 0, false);
    st = Storage.recordLevelClear(st, 3, 1, 0, false);
    const unlockedBefore = st.highestUnlocked;
    const clearedBefore = st.clearedIds.length;
    const l1StarsBefore = st.levelRecords['1'].stars;
    const l1HintsBefore = st.levelRecords['1'].bestHints;

    st = Storage.recordLevelClear(st, 1, 2, 3, true);
    assert.strictEqual(st.highestUnlocked, unlockedBefore, '重玩低关不得回退解锁进度');
    assert.strictEqual(st.clearedIds.length, clearedBefore, '重玩低关不得减少通关数');
    assert.strictEqual(st.levelRecords['1'].stars, l1StarsBefore, '重玩低关不得降低最高星级');
    assert.strictEqual(st.levelRecords['1'].bestHints, l1HintsBefore, '重玩低关不得恶化最少提示');
    assert.strictEqual(st.totalReplays, 1);
    return 'unlock=4, L1 stars=3 均未回退';
  });

  tracker.check('画框金币不足拦截与解锁装备', () => {
    const Storage = RPG.Storage;
    let st = Storage.createEmptyState();
    st.coins = 50;
    assertThrowsWithMatch(
      () => Storage.unlockOrEquipFrame(st, 'celadon_mist', 60),
      /金币不足/,
      '金币不足应拦截'
    );
    st.coins = 80;
    st = Storage.unlockOrEquipFrame(st, 'celadon_mist', 60);
    assert.strictEqual(st.coins, 20);
    assert.ok(st.unlockedFrames.includes('celadon_mist'));
    assert.strictEqual(st.equippedFrame, 'celadon_mist');
    st = Storage.unlockOrEquipFrame(st, 'paper_classic');
    st = Storage.unlockOrEquipFrame(st, 'celadon_mist');
    assert.strictEqual(st.coins, 20, '切换已解锁画框不应重复扣币');
    return '不足拦截 / 解锁扣 60 币 / 重复切换零扣费';
  });

  tracker.check('5 座秘境副本与无伤奖励计入透明榜单总分', () => {
    const Atlas = RPG.AtlasRank;
    const Storage = RPG.Storage;
    assert.strictEqual(Atlas.SIDE_DUNGEONS.length, 5, '须有 5 座秘境副本');
    for (let i = 0; i < Atlas.SIDE_DUNGEONS.length; i += 1) {
      const dg = Atlas.SIDE_DUNGEONS[i];
      assert.strictEqual(dg.rounds.length, 3, `副本 ${dg.id} 须为 3 回合`);
      for (let r = 0; r < dg.rounds.length; r += 1) {
        const correctCount = dg.rounds[r].options.filter((o) => o.isCorrect).length;
        assert.strictEqual(correctCount, 1, `副本 ${dg.id} 回合 ${r + 1} 须恰好 1 个正确项`);
      }
    }

    let st = Storage.createEmptyState();
    st = Storage.recordDungeonClear(st, 'd_color_beast', false, 60, 12);
    const b1 = Atlas.buildLeaderboard(st);
    assert.strictEqual(b1.breakdown.dungeonScore, 80, '单次普通通关应计 80 分');
    assert.strictEqual(b1.playerEntry.totalScore, b1.breakdown.totalScore);

    st = Storage.recordDungeonClear(st, 'd_color_beast', true, 60, 12);
    const b2 = Atlas.buildLeaderboard(st);
    assert.strictEqual(b2.breakdown.dungeonScore, 200, '累计 2 次含 1 次无伤应计 2×80+40=200 分');
    assert.ok(b2.disclaimer.includes('离线') && b2.disclaimer.includes('绝不冒称真实玩家'), '榜单须含透明离线声明');
    return '5 座×3 回合结构合法，无伤奖励正确计入榜单';
  });

  tracker.check('知识图谱 17 活跃可点亮 + 1 待核预留', () => {
    const Atlas = RPG.AtlasRank;
    const Storage = RPG.Storage;
    const activeNodes = Atlas.ATLAS_NODES.filter((n) => n.status === 'active');
    const pendingNodes = Atlas.ATLAS_NODES.filter((n) => n.status === 'pending_verification');
    assert.strictEqual(activeNodes.length, 17, '活跃知识节点须为 17 个');
    assert.ok(pendingNodes.length >= 1, '须至少保留 1 个 pending_verification 节点');

    let st = Storage.createEmptyState();
    for (let id = 1; id <= 20; id += 1) {
      st = Storage.recordLevelClear(st, id, 0, 0, false);
    }
    for (let i = 0; i < Atlas.SIDE_DUNGEONS.length; i += 1) {
      st = Storage.recordDungeonClear(st, Atlas.SIDE_DUNGEONS[i].id, true, 60, 12);
    }
    const litIds = Atlas.computeLitNodeIds(st);
    assert.strictEqual(litIds.length, 17, '全通后 17 个活跃节点须全部点亮');
    pendingNodes.forEach((pn) => {
      assert.ok(!litIds.includes(pn.id), `待核节点 ${pn.id} 不得被点亮`);
    });
    const atlasSvg = Atlas.renderKnowledgeAtlasSvg(st, 'color_temp');
    assertBalancedSvg(atlasSvg, 'knowledge_atlas');
    return '17/17 活跃节点全点亮，待核节点保持预留';
  });

  tracker.check('4 条院史来源、2 位虚拟同学虚构声明、任务池', () => {
    const Atlas = RPG.AtlasRank;
    assert.strictEqual(Atlas.VERIFIED_HISTORY_FACTS.length, 4, '院史须为 4 条');
    Atlas.VERIFIED_HISTORY_FACTS.forEach((fact) => {
      assert.ok(
        fact.source.includes('tsinghua.edu.cn') || fact.source.includes('ad.tsinghua.edu.cn'),
        `院史 ${fact.id} 缺少官网可核查来源: ${fact.source}`
      );
    });

    assert.strictEqual(Atlas.VIRTUAL_CLASSMATES.length, 2, '虚拟同学须为 2 位');
    Atlas.VIRTUAL_CLASSMATES.forEach((mate) => {
      assert.strictEqual(mate.isFictional, true, `${mate.name} 必须标记 isFictional=true`);
      assert.ok(
        mate.roleLabel.includes('虚构') && mate.roleLabel.includes('非真实'),
        `${mate.name} 必须显式标注虚构非真实: ${mate.roleLabel}`
      );
    });

    assert.strictEqual(Atlas.QUEST_POOL.length, 10, '任务池须有 10 项');
    const st = RPG.Storage.recordLevelClear(RPG.Storage.createEmptyState(), 1, 0, 0, false);
    const quests = Atlas.evaluateQuests(st);
    const firstQ = quests.find((q) => q.id === 'q_first_clear');
    assert.ok(firstQ && firstQ.claimable === true, '通关第 1 关后 q_first_clear 应可领取');
    const claimed = RPG.Storage.claimQuestReward(st, 'q_first_clear', firstQ.rewardExp, firstQ.rewardCoins);
    assert.ok(claimed.claimedQuestIds.includes('q_first_clear'));
    assertThrowsWithMatch(
      () => RPG.Storage.claimQuestReward(claimed, 'q_first_clear', firstQ.rewardExp, firstQ.rewardCoins),
      /已领取/,
      '重复领取任务应拦截'
    );
    return '4 条院史可核查 / 2 虚拟同学显式虚构 / 任务防重领';
  });

  tracker.check('毕业前后兑币规则与导入导出往返校验', () => {
    const Storage = RPG.Storage;
    let st = Storage.createEmptyState();
    st.exp = 500;
    assertThrowsWithMatch(
      () => Storage.exchangePostGradCoins(st),
      /尚未完成核心 20 关毕业/,
      '毕业前兑币必须拦截'
    );

    for (let id = 1; id <= 20; id += 1) {
      st = Storage.recordLevelClear(st, id, 0, 0, false);
    }
    const coinsBefore = st.coins;
    st = Storage.exchangePostGradCoins(st);
    assert.strictEqual(st.exchangedPoints, 100);
    assert.strictEqual(st.coins, coinsBefore + 10);

    const exported = Storage.exportSaveJson(st);
    const restored = Storage.importSaveJson(exported);
    assert.strictEqual(restored.clearedIds.length, 20);
    assert.strictEqual(restored.coins, st.coins);
    assert.strictEqual(restored.exchangedPoints, 100);
    assert.strictEqual(restored.currentStreak, 20);
    assert.strictEqual(restored.bestStreak, 20);
    assert.deepStrictEqual(restored.levelRecords, st.levelRecords);

    const legacyObj = {
      appId: Storage.EXPORT_APP_ID,
      version: 1,
      data: {
        version: 1,
        clearedIds: [1],
        highestUnlocked: 2,
        levelRecords: {},
        dungeonRecords: {},
        claimedQuestIds: [],
        exp: 120,
        coins: 15,
        exchangedPoints: 0,
        unlockedFrames: ['paper_classic'],
        equippedFrame: 'paper_classic',
        gateOpened: true,
        totalAttempts: 1,
        totalReplays: 0
      }
    };
    const legacyRestored = Storage.importSaveJson(JSON.stringify(legacyObj));
    assert.strictEqual(legacyRestored.currentStreak, 0, '旧存档缺省连闯字段应兼容归一为 0');
    assert.strictEqual(legacyRestored.bestStreak, 0, '旧存档缺省最高连闯应兼容归一为 0');

    assertThrowsWithMatch(() => Storage.importSaveJson('{bad json'), /JSON 格式无效/, '非法 JSON 拦截');
    assertThrowsWithMatch(
      () => Storage.importSaveJson(JSON.stringify({ appId: 'wrong-app', version: 1, data: {} })),
      /应用标识不匹配/,
      '错 appId 拦截'
    );
    assertThrowsWithMatch(
      () => Storage.importSaveJson(JSON.stringify({ appId: Storage.EXPORT_APP_ID, version: 99, data: {} })),
      /版本不兼容/,
      '错版本拦截'
    );
    assertThrowsWithMatch(
      () => Storage.importSaveJson(JSON.stringify({ appId: Storage.EXPORT_APP_ID, version: 1 })),
      /data/,
      '缺 data 拦截'
    );
    return '毕业前拦截/毕业后+10币/导入导出往返与异常拦截全过';
  });

  tracker.check('旧版 20 关存档严格兼容、自动解锁第 21 关与 6 个运营字段默认值', () => {
    const Storage = RPG.Storage;
    const legacyCleared = Array.from({ length: 20 }, (_, i) => i + 1);
    const legacyPayload = {
      appId: Storage.EXPORT_APP_ID,
      version: 1,
      data: {
        version: 1,
        clearedIds: legacyCleared,
        highestUnlocked: 20,
        levelRecords: {},
        dungeonRecords: {},
        claimedQuestIds: [],
        exp: 2400,
        coins: 300,
        exchangedPoints: 0,
        unlockedFrames: ['paper_classic'],
        equippedFrame: 'paper_classic',
        gateOpened: true,
        totalAttempts: 20,
        totalReplays: 0
      }
    };
    const upgraded = Storage.importSaveJson(JSON.stringify(legacyPayload));
    assert.strictEqual(upgraded.highestUnlocked, 21, '旧版 20 关通关存档须自动解锁第 21 关');
    assert.strictEqual(Array.isArray(upgraded.checkInDates) && upgraded.checkInDates.length, 0);
    assert.strictEqual(Array.isArray(upgraded.dailyChallengeClears) && upgraded.dailyChallengeClears.length, 0);
    assert.strictEqual(upgraded.shareCount, 0);
    assert.strictEqual(upgraded.firstShareRewarded, false);
    assert.strictEqual(upgraded.veteranGiftClaimed, false);
    assert.strictEqual(Array.isArray(upgraded.claimedMilestoneIds) && upgraded.claimedMilestoneIds.length, 0);

    const exchanged = Storage.exchangePostGradCoins(upgraded);
    assert.strictEqual(exchanged.coins, 310);
    assert.strictEqual(exchanged.exchangedPoints, 100);
    return 'strict 导入自动解锁 L21 / 6 运营字段默认齐全 / 兑币可用';
  });

  console.log('\n=== 5.5 遥测、分享与运营补给烟雾测试 ===');
  tracker.check('Telemetry ring buffer / Share 解析 / LiveOps 全链路', () => {
    const { Telemetry, Share, LiveOps, Storage } = RPG;
    const sess = Telemetry.initSession({ app: 'verify-test', skipCloud: true });
    assert.ok(sess.deviceId && sess.deviceId.startsWith('dev_'));
    for (let i = 0; i < 95; i += 1) {
      Telemetry.track('smoke_evt', { idx: i });
    }
    const snap = Telemetry.getSnapshot();
    assert.strictEqual(snap.recentEvents.length, Telemetry.MAX_EVENT_BUFFER, 'ring buffer 须限制最大 80 条');
    assert.ok(snap.local.sessionCount >= 1);

    const parsed = Share.parseIncomingUrl('?challenge=42&from=share');
    assert.strictEqual(parsed.challengeLevelId, 42);
    assert.strictEqual(parsed.from, 'share');
    const badParsed = Share.parseIncomingUrl('?challenge=999');
    assert.strictEqual(badParsed.challengeLevelId, null);

    let st = Storage.createEmptyState();
    const ci = LiveOps.getCheckInInfo(st, '2027-01-02');
    assert.strictEqual(ci.checkedInToday, false);
    st = Storage.claimDailyCheckIn(st, ci.todayKey, ci.nextReward.coins, ci.nextReward.exp);
    const ciAfter = LiveOps.getCheckInInfo(st, '2027-01-02');
    assert.strictEqual(ciAfter.checkedInToday, true);

    const dc = LiveOps.getDailyChallenge(st, '2027-01-02');
    assert.ok(dc.levelId >= 1 && dc.levelId <= st.highestUnlocked);
    st = Storage.recordDailyChallengeClear(st, dc.todayKey, dc.rewardCoins, dc.rewardExp);
    assert.strictEqual(LiveOps.getDailyChallenge(st, '2027-01-02').clearedToday, true);

    for (let id = 1; id <= 20; id += 1) {
      st = Storage.recordLevelClear(st, id, 0, 0, false);
    }
    const vet = LiveOps.getVeteranGiftInfo(st);
    assert.strictEqual(vet.eligible, true);
    assert.strictEqual(vet.claimed, false);
    st = Storage.claimVeteranGift(st, vet.rewardCoins, vet.rewardExp);
    assert.strictEqual(LiveOps.getVeteranGiftInfo(st).claimed, true);

    const milestones = LiveOps.evaluateMilestones(st);
    assert.strictEqual(milestones.length, 10);
    assert.strictEqual(milestones[0].claimable, true);
    st = Storage.claimMilestoneReward(st, milestones[0].id, milestones[0].requiredCleared, milestones[0].rewardCoins, milestones[0].rewardExp);
    assert.strictEqual(LiveOps.evaluateMilestones(st)[0].claimed, true);

    const panelHtml = Telemetry.renderAnalyticsPanelHtml(snap, null);
    assert.ok(panelHtml.includes('转化漏斗'));
    return 'ring buffer=80 / Share 解析 / 签到 / 挑战 / 老玩家礼盒 / 10 里程碑全过';
  });

  tracker.check('Telemetry.fetchCloudCounts 离线降级', () => {
    const cloudPromise = RPG.Telemetry.fetchCloudCounts();
    assert.strictEqual(typeof cloudPromise.then, 'function');
    return '离线 file:// 返回 Promise 正常降级';
  });

  console.log('\n=== 6. 静态卫生检查 ===');
  tracker.check('扫描 js/*.js 及 css/styles.css、index.html', () => {
    const jsFiles = fs.readdirSync(JS_DIR)
      .filter((f) => f.endsWith('.js'))
      .sort()
      .map((f) => path.join(JS_DIR, f));

    const optionalFiles = [
      path.join(ROOT_DIR, 'css', 'styles.css'),
      path.join(ROOT_DIR, 'index.html')
    ];
    const targetFiles = jsFiles.slice();
    for (let i = 0; i < optionalFiles.length; i += 1) {
      if (fs.existsSync(optionalFiles[i])) {
        targetFiles.push(optionalFiles[i]);
      }
    }

    const issues = [];
    for (let i = 0; i < targetFiles.length; i += 1) {
      const filePath = targetFiles[i];
      const rel = path.relative(ROOT_DIR, filePath);
      const raw = fs.readFileSync(filePath, 'utf8');
      const ext = path.extname(filePath);
      const cleaned = ext === '.js'
        ? stripJsComments(raw)
        : (ext === '.css' ? stripCssComments(raw) : stripHtmlComments(raw));

      if (/["'(]\s*\/(?:css|js)\//.test(cleaned)) {
        issues.push(`${rel}: 存在根路径 /css/ 或 /js/ 引用`);
      }

      const urlMatches = cleaned.match(/https?:\/\/[^\s"'<>)]+/g) || [];
      const badUrls = urlMatches.filter((u) => !ALLOWED_URL_PREFIXES.some((prefix) => u.startsWith(prefix)));
      if (badUrls.length > 0) {
        issues.push(`${rel}: 存在未允许的外部 URL: ${badUrls.join(', ')}`);
      }

      if (/type\s*=\s*["']module["']/.test(cleaned)) {
        issues.push(`${rel}: 存在 type="module"`);
      }

      FORBIDDEN_OFFICIAL_SEAL_TERMS.forEach((term) => {
        if (cleaned.includes(term)) {
          issues.push(`${rel}: 存在禁用官方印章/学位词: ${term}`);
        }
      });

      if (ext === '.js') {
        if (/catch\s*(?:\([^)]*\))?\s*\{\s*\}/.test(cleaned)) {
          issues.push(`${rel}: 存在空 catch`);
        }
        if (/(?:^|[^\w.$])(?:window\.)?(?:alert|confirm|prompt)\s*\(/.test(cleaned)) {
          issues.push(`${rel}: 存在原生 alert/confirm/prompt 调用`);
        }
      }
    }

    assert.strictEqual(issues.length, 0, issues.join(' | '));
    return `已扫描 ${targetFiles.length} 个文件零卫生问题`;
  });

  tracker.check('GitHub Pages 就绪与 dist/ 静态产物字节一致', () => {
    const distDir = path.join(ROOT_DIR, 'dist');
    assert.ok(fs.existsSync(path.join(ROOT_DIR, '.nojekyll')), '根目录缺少 .nojekyll');
    assert.ok(fs.existsSync(path.join(distDir, '.nojekyll')), 'dist/ 缺少 .nojekyll');

    const pairs = [
      'index.html',
      'README.md',
      path.join('css', 'styles.css')
    ];
    const jsNames = fs.readdirSync(JS_DIR).filter((f) => f.endsWith('.js')).sort();
    for (let i = 0; i < jsNames.length; i += 1) {
      pairs.push(path.join('js', jsNames[i]));
    }

    for (let i = 0; i < pairs.length; i += 1) {
      const rel = pairs[i];
      const srcBuf = fs.readFileSync(path.join(ROOT_DIR, rel));
      const dstPath = path.join(distDir, rel);
      assert.ok(fs.existsSync(dstPath), `dist 缺少文件: ${rel}`);
      const dstBuf = fs.readFileSync(dstPath);
      assert.ok(srcBuf.equals(dstBuf), `dist 文件与根目录不一致: ${rel}`);
    }
    return `.nojekyll 就绪，${pairs.length} 个文件与 dist/ 字节完全一致`;
  });

  console.log('\n========================================');
  console.log(`校验完成：通过 ${tracker.passed.length} 项，失败 ${tracker.failed.length} 项`);
  if (tracker.failed.length > 0) {
    process.exitCode = 1;
  }
  return env.ArtQuestRPG.Telemetry.fetchCloudCounts().then((cloud) => {
    assert.strictEqual(cloud.ok, false);
    assert.strictEqual(cloud.source, 'offline');
    console.log('  [PASS] Telemetry.fetchCloudCounts 离线 Promise 决议 — source=offline, ok=false');
  }).catch((err) => {
    console.error(`  [FAIL] Telemetry.fetchCloudCounts 离线 Promise 决议 — ${err.message || err}`);
    process.exitCode = 1;
  });
}

runSuite();

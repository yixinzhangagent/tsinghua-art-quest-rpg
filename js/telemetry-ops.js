(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG = root.ArtQuestRPG || {};

  const TELEMETRY_STORAGE_KEY = 'tsinghua_art_quest_telemetry_v1';
  const TELEMETRY_APP_ID = 'tsinghua-art-quest-telemetry';
  const ABACUS_BASE_URL = 'https://abacus.jasoncameron.dev';
  const ABACUS_NAMESPACE = 'tsinghua-art-quest-rpg-2027';
  const CLOUD_TIMEOUT_MS = 3500;
  const MAX_EVENT_BUFFER = 80;
  const CANONICAL_URL = 'https://yixinzhangagent.github.io/tsinghua-art-quest-rpg/';
  const SHARE_HASHTAG = '#清华美院闯关学习 #美育小游戏';

  const MIN_LEVEL_ID = 1;
  const MAX_LEVEL_ID = 200;

  const FUNNEL_LEVELS = Object.freeze([1, 2, 5, 10, 20, 50, 100, 150, 200]);

  const DEDUPED_CLOUD_KEYS = Object.freeze([
    'uv_players',
    'gate_opened',
    'clear_l1',
    'clear_l2',
    'clear_l5',
    'clear_l10',
    'clear_l20',
    'clear_l50',
    'clear_l100',
    'clear_l150',
    'clear_l200'
  ]);

  const CUMULATIVE_CLOUD_KEYS = Object.freeze([
    'pv_sessions',
    'share_actions'
  ]);

  const ALL_CLOUD_KEYS = Object.freeze(DEDUPED_CLOUD_KEYS.concat(CUMULATIVE_CLOUD_KEYS));

  const DAY_REWARDS = Object.freeze([10, 15, 20, 25, 30, 40, 60]);

  const CHAPTER_MILESTONES = Object.freeze([
    Object.freeze({
      id: 'milestone_20',
      requiredCleared: 20,
      title: '感知启蒙毕业礼',
      rewardCoins: 40,
      rewardExp: 100,
      badgeHint: '完成第 1 章 · 感知启蒙与毕业展'
    }),
    Object.freeze({
      id: 'milestone_40',
      requiredCleared: 40,
      title: '光影进阶行囊',
      rewardCoins: 55,
      rewardExp: 130,
      badgeHint: '完成第 2 章 · 色彩进阶与光影法则'
    }),
    Object.freeze({
      id: 'milestone_60',
      requiredCleared: 60,
      title: '镜头语言礼遇',
      rewardCoins: 70,
      rewardExp: 160,
      badgeHint: '完成第 3 章 · 摄影构图与镜头语言'
    }),
    Object.freeze({
      id: 'milestone_80',
      requiredCleared: 80,
      title: '版式秩序徽箱',
      rewardCoins: 85,
      rewardExp: 190,
      badgeHint: '完成第 4 章 · 平面排版与信息秩序'
    }),
    Object.freeze({
      id: 'milestone_100',
      requiredCleared: 100,
      title: '百关空间策展礼',
      rewardCoins: 110,
      rewardExp: 240,
      badgeHint: '完成第 5 章 · 家居软装与空间氛围'
    }),
    Object.freeze({
      id: 'milestone_120',
      requiredCleared: 120,
      title: '东方意境锦匣',
      rewardCoins: 125,
      rewardExp: 270,
      badgeHint: '完成第 6 章 · 东方意境与器物美学'
    }),
    Object.freeze({
      id: 'milestone_140',
      requiredCleared: 140,
      title: '色彩诊断典藏礼',
      rewardCoins: 140,
      rewardExp: 300,
      badgeHint: '完成第 7 章 · 穿搭造型与色彩诊断'
    }),
    Object.freeze({
      id: 'milestone_160',
      requiredCleared: 160,
      title: '数字视觉先锋礼',
      rewardCoins: 160,
      rewardExp: 340,
      badgeHint: '完成第 8 章 · 数字界面与视觉传达'
    }),
    Object.freeze({
      id: 'milestone_180',
      requiredCleared: 180,
      title: '城市美育行者礼',
      rewardCoins: 180,
      rewardExp: 380,
      badgeHint: '完成第 9 章 · 公共艺术与城市美学'
    }),
    Object.freeze({
      id: 'milestone_200',
      requiredCleared: 200,
      title: '双年总策展终章礼',
      rewardCoins: 260,
      rewardExp: 520,
      badgeHint: '完成第 10 章 · 大师终章与双年总策展'
    })
  ]);

  const SHARE_QUOTES = Object.freeze([
    '审美不是天赋，是每次留心观察后的温柔累积。',
    '多看一分明暗，多留三分留白，日常就会发光。',
    '把秩序放进画面，也把从容放进生活。',
    '好设计从不喧哗，它只是恰好让人看得舒服。'
  ]);

  const BLOCKED_PAYLOAD_KEYS = Object.freeze([
    'email',
    'phone',
    'mobile',
    'password',
    'token',
    'secret',
    'address',
    'realname',
    'idcard'
  ]);

  let memoryTelemetryRaw = null;
  let telemetryStorageMode = 'memory';
  let telemetryState = null;
  let telemetryLastWarning = '';

  function nowIso() {
    return new Date().toISOString();
  }

  function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function toNonNegativeInt(value, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num) || num < 0) {
      return fallback || 0;
    }
    return Math.floor(num);
  }

  function formatErrorMessage(err) {
    if (err && typeof err.message === 'string' && err.message.trim().length > 0) {
      return err.message.trim();
    }
    return String(err || '未知错误');
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function generateAnonymousDeviceId() {
    const cryptoObj = root.crypto;
    if (cryptoObj && typeof cryptoObj.randomUUID === 'function') {
      return 'dev_' + cryptoObj.randomUUID().replace(/-/g, '').slice(0, 16);
    }
    if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
      const bytes = new Uint8Array(8);
      cryptoObj.getRandomValues(bytes);
      const hex = Array.from(bytes, function (b) {
        return b.toString(16).padStart(2, '0');
      }).join('');
      return 'dev_' + hex;
    }
    const rand = Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0');
    const stamp = Date.now().toString(36).slice(-8);
    return 'dev_' + stamp + rand;
  }

  function buildEmptyFunnel() {
    return {
      sessions: 0,
      gate_opened: 0,
      clear_l1: 0,
      clear_l2: 0,
      clear_l5: 0,
      clear_l10: 0,
      clear_l20: 0,
      clear_l50: 0,
      clear_l100: 0,
      clear_l150: 0,
      clear_l200: 0
    };
  }

  function buildZeroCloudCounts() {
    const counts = {};
    for (let i = 0; i < ALL_CLOUD_KEYS.length; i += 1) {
      counts[ALL_CLOUD_KEYS[i]] = 0;
    }
    return counts;
  }

  function createDefaultTelemetryState() {
    const ts = nowIso();
    return {
      version: 1,
      deviceId: generateAnonymousDeviceId(),
      createdAt: ts,
      updatedAt: ts,
      sessionCount: 0,
      gateOpenedCount: 0,
      totalStarts: 0,
      totalClears: 0,
      totalFails: 0,
      shareActions: 0,
      checkInCount: 0,
      dailyChallengeCount: 0,
      challengeArrivals: 0,
      milestoneHits: {},
      funnel: buildEmptyFunnel(),
      levels: {},
      events: [],
      lastCloud: null
    };
  }

  function probeLocalStorage() {
    try {
      const storage = root.localStorage;
      if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
        return null;
      }
      const probeKey = TELEMETRY_STORAGE_KEY + '_probe';
      storage.setItem(probeKey, '1');
      storage.removeItem(probeKey);
      return storage;
    } catch (err) {
      telemetryLastWarning = 'localStorage 不可用，已切换内存存储：' + formatErrorMessage(err);
      return null;
    }
  }

  function readRawTelemetry() {
    const storage = probeLocalStorage();
    if (!storage) {
      telemetryStorageMode = 'memory';
      return memoryTelemetryRaw;
    }
    try {
      telemetryStorageMode = 'localStorage';
      return storage.getItem(TELEMETRY_STORAGE_KEY);
    } catch (err) {
      telemetryStorageMode = 'memory';
      telemetryLastWarning = '读取遥测缓存失败：' + formatErrorMessage(err);
      return memoryTelemetryRaw;
    }
  }

  function writeRawTelemetry(raw) {
    memoryTelemetryRaw = raw;
    const storage = probeLocalStorage();
    if (!storage) {
      telemetryStorageMode = 'memory';
      return false;
    }
    try {
      storage.setItem(TELEMETRY_STORAGE_KEY, raw);
      telemetryStorageMode = 'localStorage';
      return true;
    } catch (err) {
      telemetryStorageMode = 'memory';
      telemetryLastWarning = '写入遥测缓存失败，已回退内存：' + formatErrorMessage(err);
      return false;
    }
  }

  function normalizeFunnel(rawFunnel) {
    const funnel = buildEmptyFunnel();
    if (!isPlainObject(rawFunnel)) {
      return funnel;
    }
    const keys = Object.keys(funnel);
    for (let i = 0; i < keys.length; i += 1) {
      const k = keys[i];
      funnel[k] = toNonNegativeInt(rawFunnel[k], 0);
    }
    return funnel;
  }

  function normalizeLevels(rawLevels) {
    const out = {};
    if (!isPlainObject(rawLevels)) {
      return out;
    }
    const keys = Object.keys(rawLevels);
    for (let i = 0; i < keys.length; i += 1) {
      const key = keys[i];
      const entry = rawLevels[key];
      if (!isPlainObject(entry)) {
        continue;
      }
      out[key] = {
        starts: toNonNegativeInt(entry.starts, 0),
        clears: toNonNegativeInt(entry.clears, 0),
        fails: toNonNegativeInt(entry.fails, 0)
      };
    }
    return out;
  }

  function sanitizePayload(payload) {
    if (!isPlainObject(payload)) {
      return {};
    }
    const clean = {};
    const keys = Object.keys(payload);
    for (let i = 0; i < keys.length; i += 1) {
      const key = keys[i];
      if (BLOCKED_PAYLOAD_KEYS.indexOf(key.toLowerCase()) !== -1) {
        continue;
      }
      const val = payload[key];
      if (typeof val === 'string') {
        clean[key] = val.slice(0, 80);
      } else if (typeof val === 'number' || typeof val === 'boolean') {
        clean[key] = Number.isNaN(val) ? 0 : val;
      }
    }
    return clean;
  }

  function normalizeEvents(rawEvents) {
    if (!Array.isArray(rawEvents)) {
      return [];
    }
    const out = [];
    const start = Math.max(0, rawEvents.length - MAX_EVENT_BUFFER);
    for (let i = start; i < rawEvents.length; i += 1) {
      const item = rawEvents[i];
      if (!isPlainObject(item) || typeof item.name !== 'string') {
        continue;
      }
      out.push({
        name: item.name.slice(0, 48),
        ts: typeof item.ts === 'string' ? item.ts : nowIso(),
        payload: sanitizePayload(item.payload)
      });
    }
    return out;
  }

  function normalizeTelemetryState(raw) {
    const base = createDefaultTelemetryState();
    if (!isPlainObject(raw)) {
      return base;
    }
    if (typeof raw.deviceId === 'string' && raw.deviceId.trim().length >= 4) {
      base.deviceId = raw.deviceId.trim().slice(0, 48);
    }
    base.createdAt = typeof raw.createdAt === 'string' ? raw.createdAt : base.createdAt;
    base.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt;
    base.sessionCount = toNonNegativeInt(raw.sessionCount, 0);
    base.gateOpenedCount = toNonNegativeInt(raw.gateOpenedCount, 0);
    base.totalStarts = toNonNegativeInt(raw.totalStarts, 0);
    base.totalClears = toNonNegativeInt(raw.totalClears, 0);
    base.totalFails = toNonNegativeInt(raw.totalFails, 0);
    base.shareActions = toNonNegativeInt(raw.shareActions, 0);
    base.checkInCount = toNonNegativeInt(raw.checkInCount, 0);
    base.dailyChallengeCount = toNonNegativeInt(raw.dailyChallengeCount, 0);
    base.challengeArrivals = toNonNegativeInt(raw.challengeArrivals, 0);
    base.funnel = normalizeFunnel(raw.funnel);
    base.levels = normalizeLevels(raw.levels);
    base.events = normalizeEvents(raw.events);
    if (isPlainObject(raw.milestoneHits)) {
      const hitKeys = Object.keys(raw.milestoneHits);
      for (let i = 0; i < hitKeys.length; i += 1) {
        base.milestoneHits[hitKeys[i]] = Boolean(raw.milestoneHits[hitKeys[i]]);
      }
    }
    if (isPlainObject(raw.lastCloud) && isPlainObject(raw.lastCloud.counts)) {
      const counts = buildZeroCloudCounts();
      for (let i = 0; i < ALL_CLOUD_KEYS.length; i += 1) {
        const k = ALL_CLOUD_KEYS[i];
        counts[k] = toNonNegativeInt(raw.lastCloud.counts[k], 0);
      }
      base.lastCloud = {
        ok: Boolean(raw.lastCloud.ok),
        source: typeof raw.lastCloud.source === 'string' ? raw.lastCloud.source : 'cache',
        fetchedAt: typeof raw.lastCloud.fetchedAt === 'string' ? raw.lastCloud.fetchedAt : '',
        counts: counts,
        error: typeof raw.lastCloud.error === 'string' ? raw.lastCloud.error : ''
      };
    }
    return base;
  }

  function ensureTelemetryState() {
    if (telemetryState !== null) {
      return telemetryState;
    }
    const raw = readRawTelemetry();
    if (!raw) {
      telemetryState = createDefaultTelemetryState();
      persistTelemetryState();
      return telemetryState;
    }
    try {
      telemetryState = normalizeTelemetryState(JSON.parse(raw));
    } catch (err) {
      telemetryLastWarning = '遥测缓存 JSON 损坏，已重置匿名统计：' + formatErrorMessage(err);
      telemetryState = createDefaultTelemetryState();
      persistTelemetryState();
    }
    return telemetryState;
  }

  function persistTelemetryState() {
    if (telemetryState === null) {
      return false;
    }
    telemetryState.updatedAt = nowIso();
    try {
      return writeRawTelemetry(JSON.stringify(telemetryState));
    } catch (err) {
      telemetryLastWarning = '序列化遥测数据失败：' + formatErrorMessage(err);
      return false;
    }
  }

  function appendEvent(state, eventName, cleanPayload) {
    state.events.push({
      name: String(eventName || 'unknown').slice(0, 48),
      ts: nowIso(),
      payload: cleanPayload
    });
    if (state.events.length > MAX_EVENT_BUFFER) {
      state.events.splice(0, state.events.length - MAX_EVENT_BUFFER);
    }
  }

  function getCloudAvailability() {
    if (root.location && root.location.protocol === 'file:') {
      return { available: false, reason: '本地 file:// 协议已跳过云端统计' };
    }
    if (typeof root.fetch !== 'function') {
      return { available: false, reason: '当前环境不支持 fetch，已使用离线统计' };
    }
    return { available: true, reason: '' };
  }

  async function requestAbacus(action, key) {
    const check = getCloudAvailability();
    if (!check.available) {
      return { ok: false, offline: true, value: 0, key: key, error: check.reason };
    }
    const url = ABACUS_BASE_URL + '/' + action + '/' + ABACUS_NAMESPACE + '/' + encodeURIComponent(key);
    const hasAbort = typeof root.AbortController === 'function';
    const controller = hasAbort ? new root.AbortController() : null;
    const timer = controller
      ? root.setTimeout(function () {
          controller.abort();
        }, CLOUD_TIMEOUT_MS)
      : null;

    try {
      const res = await root.fetch(url, {
        method: 'GET',
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (res.status === 404) {
        return { ok: true, value: 0, key: key, missing: true };
      }
      if (!res.ok) {
        return { ok: false, value: 0, key: key, error: 'HTTP ' + res.status };
      }
      const data = await res.json();
      const val = data && typeof data.value !== 'undefined' ? toNonNegativeInt(data.value, 0) : 0;
      return { ok: true, value: val, key: key };
    } catch (err) {
      const isTimeout = err && err.name === 'AbortError';
      const msg = isTimeout ? '云端统计请求超时（3.5s）' : formatErrorMessage(err);
      telemetryLastWarning = msg;
      return { ok: false, value: 0, key: key, error: msg };
    } finally {
      if (timer !== null && typeof root.clearTimeout === 'function') {
        root.clearTimeout(timer);
      }
    }
  }

  function hitCloudKey(key, deduped) {
    const state = ensureTelemetryState();
    if (deduped && state.milestoneHits[key]) {
      return Promise.resolve({ ok: true, skipped: true, key: key, reason: 'deduped' });
    }
    const check = getCloudAvailability();
    if (!check.available) {
      return Promise.resolve({ ok: false, offline: true, key: key, error: check.reason });
    }
    return requestAbacus('hit', key).then(function (result) {
      if (result.ok && deduped) {
        state.milestoneHits[key] = true;
        persistTelemetryState();
      }
      return result;
    });
  }

  function sendBeaconIfConfigured(state, eventName, cleanPayload) {
    const endpoint = root.ART_QUEST_TELEMETRY_ENDPOINT;
    if (typeof endpoint !== 'string' || endpoint.trim().length === 0) {
      return false;
    }
    if (!root.navigator || typeof root.navigator.sendBeacon !== 'function') {
      return false;
    }
    const body = JSON.stringify({
      appId: TELEMETRY_APP_ID,
      version: 1,
      deviceId: state.deviceId,
      event: eventName,
      ts: nowIso(),
      payload: cleanPayload
    });
    try {
      const payload = typeof root.Blob === 'function'
        ? new root.Blob([body], { type: 'application/json' })
        : body;
      return root.navigator.sendBeacon(endpoint.trim(), payload);
    } catch (err) {
      telemetryLastWarning = 'sendBeacon 上报失败：' + formatErrorMessage(err);
      return false;
    }
  }

  function ensureLevelBucket(state, levelId) {
    const key = String(levelId);
    if (!isPlainObject(state.levels[key])) {
      state.levels[key] = { starts: 0, clears: 0, fails: 0 };
    }
    return state.levels[key];
  }

  function triggerMilestoneClear(state, levelId, cloudHits) {
    const key = 'clear_l' + levelId;
    state.funnel[key] = 1;
    cloudHits.push(hitCloudKey(key, true));
  }

  function updateLevelClearAggregates(state, cleanPayload, cloudHits) {
    state.totalClears += 1;
    const rawLevelId = toNonNegativeInt(cleanPayload.levelId, 0);
    if (rawLevelId >= MIN_LEVEL_ID && rawLevelId <= MAX_LEVEL_ID) {
      ensureLevelBucket(state, rawLevelId).clears += 1;
      if (FUNNEL_LEVELS.indexOf(rawLevelId) !== -1) {
        triggerMilestoneClear(state, rawLevelId, cloudHits);
      }
    }
    const clearedCount = toNonNegativeInt(cleanPayload.clearedCount, 0);
    if (clearedCount <= 0) {
      return;
    }
    for (let i = 0; i < FUNNEL_LEVELS.length; i += 1) {
      const target = FUNNEL_LEVELS[i];
      if (clearedCount >= target && state.funnel['clear_l' + target] < 1) {
        triggerMilestoneClear(state, target, cloudHits);
      }
    }
  }

  function updateAggregatesForEvent(state, eventName, cleanPayload) {
    const cloudHits = [];
    const levelId = toNonNegativeInt(cleanPayload.levelId, 0);

    if (eventName === 'gate_open' || eventName === 'gate_opened') {
      state.gateOpenedCount += 1;
      state.funnel.gate_opened = 1;
      cloudHits.push(hitCloudKey('gate_opened', true));
      return cloudHits;
    }
    if (eventName === 'level_start') {
      state.totalStarts += 1;
      if (levelId >= MIN_LEVEL_ID && levelId <= MAX_LEVEL_ID) {
        ensureLevelBucket(state, levelId).starts += 1;
      }
      return cloudHits;
    }
    if (eventName === 'level_clear') {
      updateLevelClearAggregates(state, cleanPayload, cloudHits);
      return cloudHits;
    }
    if (eventName === 'level_fail') {
      state.totalFails += 1;
      if (levelId >= MIN_LEVEL_ID && levelId <= MAX_LEVEL_ID) {
        ensureLevelBucket(state, levelId).fails += 1;
      }
      return cloudHits;
    }
    if (eventName === 'share' || eventName === 'share_action' || eventName === 'share_poster') {
      state.shareActions += 1;
      cloudHits.push(hitCloudKey('share_actions', false));
      return cloudHits;
    }
    if (eventName === 'check_in' || eventName === 'daily_check_in' || eventName === 'checkin') {
      state.checkInCount += 1;
      return cloudHits;
    }
    if (eventName === 'daily_challenge' || eventName === 'daily_challenge_clear') {
      state.dailyChallengeCount += 1;
      return cloudHits;
    }
    if (eventName === 'challenge_arrival' || eventName === 'challenge_link_open') {
      state.challengeArrivals += 1;
      return cloudHits;
    }
    return cloudHits;
  }

  function initSession(meta) {
    const state = ensureTelemetryState();
    const cleanMeta = sanitizePayload(meta);
    state.sessionCount += 1;
    state.funnel.sessions = state.sessionCount;
    appendEvent(state, 'session_start', cleanMeta);
    persistTelemetryState();
    sendBeaconIfConfigured(state, 'session_start', cleanMeta);

    const skipCloud = Boolean(meta && meta.skipCloud === true);
    const availability = getCloudAvailability();
    if (!skipCloud && availability.available) {
      void hitCloudKey('uv_players', true);
      void hitCloudKey('pv_sessions', false);
    }

    return {
      deviceId: state.deviceId,
      sessionCount: state.sessionCount,
      storageMode: telemetryStorageMode,
      cloudAvailable: availability.available,
      cloudReason: availability.reason
    };
  }

  function track(eventName, payload) {
    const state = ensureTelemetryState();
    const name = typeof eventName === 'string' && eventName.trim().length > 0
      ? eventName.trim().slice(0, 48)
      : 'custom_event';
    const cleanPayload = sanitizePayload(payload);

    if (name === 'session_start') {
      state.sessionCount += 1;
      state.funnel.sessions = state.sessionCount;
    }
    const cloudHits = updateAggregatesForEvent(state, name, cleanPayload);
    appendEvent(state, name, cleanPayload);
    persistTelemetryState();
    sendBeaconIfConfigured(state, name, cleanPayload);

    return {
      ok: true,
      event: name,
      eventCount: state.events.length,
      cloudHitsQueued: cloudHits.length
    };
  }

  async function fetchCloudCounts() {
    const state = ensureTelemetryState();
    const fetchedAt = nowIso();
    const availability = getCloudAvailability();
    if (!availability.available) {
      const offlineResult = {
        ok: false,
        source: 'offline',
        fetchedAt: fetchedAt,
        counts: buildZeroCloudCounts(),
        error: availability.reason
      };
      state.lastCloud = offlineResult;
      persistTelemetryState();
      return deepClone(offlineResult);
    }

    const tasks = ALL_CLOUD_KEYS.map(function (key) {
      return requestAbacus('get', key);
    });
    const results = await Promise.all(tasks);
    const counts = buildZeroCloudCounts();
    let okCount = 0;
    let firstError = '';

    for (let i = 0; i < results.length; i += 1) {
      const item = results[i];
      if (item.ok) {
        counts[item.key] = toNonNegativeInt(item.value, 0);
        okCount += 1;
      } else if (!firstError && item.error) {
        firstError = item.error;
      }
    }

    const cloudResult = {
      ok: okCount > 0,
      source: okCount === results.length ? 'abacus' : (okCount > 0 ? 'abacus-partial' : 'fallback'),
      fetchedAt: fetchedAt,
      counts: counts,
      error: okCount === results.length ? '' : (firstError || '云端计数暂不可用')
    };
    state.lastCloud = cloudResult;
    persistTelemetryState();
    return deepClone(cloudResult);
  }

  function buildLevelSummary(levels) {
    const keys = Object.keys(levels);
    let startedCount = 0;
    let clearedCount = 0;
    let totalStarts = 0;
    let totalClears = 0;
    let totalFails = 0;

    for (let i = 0; i < keys.length; i += 1) {
      const entry = levels[keys[i]];
      if (entry.starts > 0 || entry.clears > 0 || entry.fails > 0) {
        startedCount += 1;
      }
      if (entry.clears > 0) {
        clearedCount += 1;
      }
      totalStarts += toNonNegativeInt(entry.starts, 0);
      totalClears += toNonNegativeInt(entry.clears, 0);
      totalFails += toNonNegativeInt(entry.fails, 0);
    }

    return {
      startedCount: startedCount,
      clearedCount: clearedCount,
      totalStarts: totalStarts,
      totalClears: totalClears,
      totalFails: totalFails,
      levels: deepClone(levels)
    };
  }

  function getSnapshot() {
    const state = ensureTelemetryState();
    return {
      deviceId: state.deviceId,
      storageMode: telemetryStorageMode,
      createdAt: state.createdAt,
      updatedAt: state.updatedAt,
      local: {
        sessionCount: state.sessionCount,
        gateOpenedCount: state.gateOpenedCount,
        totalStarts: state.totalStarts,
        totalClears: state.totalClears,
        totalFails: state.totalFails,
        shareActions: state.shareActions,
        checkInCount: state.checkInCount,
        dailyChallengeCount: state.dailyChallengeCount,
        challengeArrivals: state.challengeArrivals
      },
      funnel: deepClone(state.funnel),
      levelSummary: buildLevelSummary(state.levels),
      recentEvents: deepClone(state.events),
      milestoneHits: deepClone(state.milestoneHits),
      lastCloud: state.lastCloud ? deepClone(state.lastCloud) : null,
      lastWarning: telemetryLastWarning
    };
  }

  function exportJson() {
    return JSON.stringify(
      {
        appId: TELEMETRY_APP_ID,
        version: 1,
        exportedAt: nowIso(),
        data: getSnapshot()
      },
      null,
      2
    );
  }

  function renderCloudStatusBadge(cloud) {
    if (cloud && cloud.ok && cloud.source === 'abacus') {
      return '<span style="padding:2px 8px;border-radius:999px;background:#E6EFEC;color:#4E665F;font-size:11px;font-weight:600;">云端已同步</span>';
    }
    if (cloud && cloud.ok && cloud.source === 'abacus-partial') {
      return '<span style="padding:2px 8px;border-radius:999px;background:#F5EFE3;color:#8A704B;font-size:11px;font-weight:600;">部分指标同步</span>';
    }
    const reason = cloud && cloud.error ? cloud.error : '离线降级展示本地统计';
    return '<span style="padding:2px 8px;border-radius:999px;background:#F4E8E4;color:#8F5D51;font-size:11px;font-weight:600;" title="' + escapeHtml(reason) + '">离线降级</span>';
  }

  function renderStatCard(label, value, accent) {
    return (
      '<div style="background:var(--surface,#FAF8F4);border:1px solid var(--border,#DBD2C5);border-radius:10px;padding:10px 12px;">' +
        '<div style="font-size:11px;color:var(--ink-muted,#68606B);">' + escapeHtml(label) + '</div>' +
        '<div style="margin-top:2px;font-size:18px;font-weight:700;color:' + escapeHtml(accent) + ';">' + escapeHtml(toNonNegativeInt(value, 0)) + '</div>' +
      '</div>'
    );
  }

  function buildFunnelRows(snapFunnel, cloudCounts, useCloud) {
    const src = useCloud ? cloudCounts : snapFunnel;
    const baseVal = useCloud
      ? Math.max(1, toNonNegativeInt(src.pv_sessions, 0), toNonNegativeInt(src.uv_players, 0))
      : Math.max(1, toNonNegativeInt(src.sessions, 0));

    const steps = [
      { label: '会话', value: useCloud ? toNonNegativeInt(src.pv_sessions, 0) : toNonNegativeInt(src.sessions, 0) },
      { label: '开门', value: toNonNegativeInt(src.gate_opened, 0) },
      { label: '第1关', value: toNonNegativeInt(src.clear_l1, 0) },
      { label: '第2关', value: toNonNegativeInt(src.clear_l2, 0) },
      { label: '第5关', value: toNonNegativeInt(src.clear_l5, 0) },
      { label: '第10关', value: toNonNegativeInt(src.clear_l10, 0) },
      { label: '第20关', value: toNonNegativeInt(src.clear_l20, 0) },
      { label: '第50关', value: toNonNegativeInt(src.clear_l50, 0) },
      { label: '第100关', value: toNonNegativeInt(src.clear_l100, 0) },
      { label: '第200关', value: toNonNegativeInt(src.clear_l200, 0) }
    ];

    let html = '';
    for (let i = 0; i < steps.length; i += 1) {
      const step = steps[i];
      const pct = Math.min(100, Math.round((step.value / baseVal) * 100));
      html += (
        '<div style="display:grid;grid-template-columns:52px 1fr 64px;align-items:center;gap:8px;margin-bottom:6px;font-size:12px;">' +
          '<span style="color:var(--ink,#363138);font-weight:600;">' + escapeHtml(step.label) + '</span>' +
          '<div style="height:8px;background:var(--bg-soft,#EAE3D8);border-radius:999px;overflow:hidden;">' +
            '<div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#756482,#6D857E);border-radius:999px;"></div>' +
          '</div>' +
          '<span style="text-align:right;color:var(--ink-muted,#68606B);">' + step.value + ' (' + pct + '%)</span>' +
        '</div>'
      );
    }
    return html;
  }

  function renderRecentEventsHtml(events) {
    if (!Array.isArray(events) || events.length === 0) {
      return '<div style="font-size:12px;color:var(--ink-light,#8D8590);padding:8px 0;">暂无近期匿名事件记录</div>';
    }
    const items = events.slice(-10).reverse();
    let html = '';
    for (let i = 0; i < items.length; i += 1) {
      const ev = items[i];
      const timeStr = typeof ev.ts === 'string' && ev.ts.length >= 19 ? ev.ts.slice(11, 19) : '--:--:--';
      const detail = isPlainObject(ev.payload) ? Object.keys(ev.payload).map(function (k) {
        return k + '=' + String(ev.payload[k]);
      }).join(' · ') : '';
      html += (
        '<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dashed var(--border,#DBD2C5);font-size:11px;">' +
          '<span style="color:var(--purple-deep,#53455F);font-weight:600;">' + escapeHtml(ev.name) + '</span>' +
          '<span style="flex:1;color:var(--ink-muted,#68606B);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escapeHtml(detail || '无附加字段') + '</span>' +
          '<span style="color:var(--ink-light,#8D8590);font-variant-numeric:tabular-nums;">' + escapeHtml(timeStr) + '</span>' +
        '</div>'
      );
    }
    return html;
  }

  function renderAnalyticsPanelHtml(snapshot, cloudState) {
    const snap = isPlainObject(snapshot) ? snapshot : getSnapshot();
    const local = isPlainObject(snap.local) ? snap.local : {};
    const funnel = normalizeFunnel(snap.funnel);
    const cloud = isPlainObject(cloudState) ? cloudState : snap.lastCloud;
    const useCloud = Boolean(cloud && cloud.ok && isPlainObject(cloud.counts));
    const counts = useCloud ? cloud.counts : buildZeroCloudCounts();
    const shortDevice = typeof snap.deviceId === 'string' ? snap.deviceId.slice(0, 14) : 'dev_unknown';
    const noteText = useCloud
      ? '匿名全网计数来自 Abacus（仅累加数字，不采集任何个人隐私）。'
      : '当前为离线降级模式：' + escapeHtml((cloud && cloud.error) || '暂未连接云端计数器') + '，漏斗已切换为本机进度。';

    const cardsHtml = [
      renderStatCard('玩家 UV', counts.uv_players, '#53455F'),
      renderStatCard('会话 PV', counts.pv_sessions, '#756482'),
      renderStatCard('开门数', counts.gate_opened, '#4E665F'),
      renderStatCard('L1 通关', counts.clear_l1, '#6D857E'),
      renderStatCard('L2 通关', counts.clear_l2, '#697D91'),
      renderStatCard('L20 通关', counts.clear_l20, '#8A704B'),
      renderStatCard('L100 通关', counts.clear_l100, '#8F5D51'),
      renderStatCard('L200 通关', counts.clear_l200, '#A36363'),
      renderStatCard('分享次数', counts.share_actions, '#53455F')
    ].join('');

    const localMeta = (
      '设备 ' + escapeHtml(shortDevice) +
      ' · 存储 ' + escapeHtml(snap.storageMode || 'memory') +
      ' · 会话 ' + toNonNegativeInt(local.sessionCount, 0) +
      ' · 通关 ' + toNonNegativeInt(local.totalClears, 0) +
      ' · 失败 ' + toNonNegativeInt(local.totalFails, 0) +
      ' · 签到 ' + toNonNegativeInt(local.checkInCount, 0) +
      ' · 挑战 ' + toNonNegativeInt(local.dailyChallengeCount, 0) +
      ' · 分享 ' + toNonNegativeInt(local.shareActions, 0) +
      ' · 邀约进入 ' + toNonNegativeInt(local.challengeArrivals, 0)
    );

    return (
      '<section class="telemetry-panel" style="display:flex;flex-direction:column;gap:12px;color:var(--ink,#363138);">' +
        '<div style="background:var(--surface,#FAF8F4);border:1px solid var(--border,#DBD2C5);border-radius:14px;padding:12px;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
            '<strong style="font-size:14px;">云端全网匿名统计</strong>' +
            renderCloudStatusBadge(cloud) +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">' + cardsHtml + '</div>' +
          '<div style="margin-top:8px;font-size:11px;color:var(--ink-muted,#68606B);">' + noteText + '</div>' +
        '</div>' +
        '<div style="background:var(--surface,#FAF8F4);border:1px solid var(--border,#DBD2C5);border-radius:14px;padding:12px;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
            '<strong style="font-size:14px;">转化漏斗</strong>' +
            '<span style="font-size:11px;color:var(--ink-muted,#68606B);">' + (useCloud ? '数据源：云端匿名计数' : '数据源：本机统计') + '</span>' +
          '</div>' +
          buildFunnelRows(funnel, counts, useCloud) +
        '</div>' +
        '<div style="background:var(--surface,#FAF8F4);border:1px solid var(--border,#DBD2C5);border-radius:14px;padding:12px;">' +
          '<strong style="font-size:14px;display:block;margin-bottom:4px;">本机进度与近期事件流</strong>' +
          '<div style="font-size:11px;color:var(--ink-muted,#68606B);margin-bottom:8px;line-height:1.5;">' + localMeta + '</div>' +
          '<div style="max-height:180px;overflow-y:auto;">' + renderRecentEventsHtml(snap.recentEvents) + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* ===================== Share 模块 ===================== */

  function parseDateKey(dateKey) {
    if (typeof dateKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
      return null;
    }
    const parts = dateKey.split('-');
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return null;
    }
    return new Date(year, month - 1, day, 12, 0, 0);
  }

  function formatDateKey(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  function getTodayKey(date) {
    if (date instanceof Date && !Number.isNaN(date.getTime())) {
      return formatDateKey(date);
    }
    if (typeof date === 'number' || typeof date === 'string') {
      const parsed = new Date(date);
      if (!Number.isNaN(parsed.getTime())) {
        return formatDateKey(parsed);
      }
    }
    return formatDateKey(new Date());
  }

  function normalizeDateList(rawList) {
    if (!Array.isArray(rawList)) {
      return [];
    }
    const seen = {};
    const out = [];
    for (let i = 0; i < rawList.length; i += 1) {
      const key = typeof rawList[i] === 'string' ? rawList[i].trim() : '';
      if (!parseDateKey(key) || seen[key]) {
        continue;
      }
      seen[key] = true;
      out.push(key);
    }
    out.sort();
    return out;
  }

  function shiftDateKey(dateKey, deltaDays) {
    const dt = parseDateKey(dateKey);
    if (!dt) {
      return dateKey;
    }
    dt.setDate(dt.getDate() + deltaDays);
    return formatDateKey(dt);
  }

  function computeStreakEndingAt(dateList, endKey) {
    const map = {};
    for (let i = 0; i < dateList.length; i += 1) {
      map[dateList[i]] = true;
    }
    let streak = 0;
    let cursor = endKey;
    while (map[cursor] && streak < 3650) {
      streak += 1;
      cursor = shiftDateKey(cursor, -1);
    }
    return streak;
  }

  function getClearedIds(state) {
    if (!state || !Array.isArray(state.clearedIds)) {
      return [];
    }
    const seen = {};
    const out = [];
    for (let i = 0; i < state.clearedIds.length; i += 1) {
      const id = toNonNegativeInt(state.clearedIds[i], 0);
      if (id >= MIN_LEVEL_ID && id <= MAX_LEVEL_ID && !seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    }
    return out;
  }

  function normalizeShareMode(mode) {
    if (mode === 'level' || mode === 'challenge' || mode === 'achievement') {
      return mode;
    }
    return 'game';
  }

  function buildShareUrl(mode, levelId) {
    if ((mode === 'challenge' || mode === 'level') && levelId >= MIN_LEVEL_ID && levelId <= MAX_LEVEL_ID) {
      return CANONICAL_URL + '?challenge=' + levelId + '&from=share';
    }
    return CANONICAL_URL;
  }

  function buildShareInfo(options) {
    const opts = isPlainObject(options) ? options : {};
    const mode = normalizeShareMode(opts.mode);
    const state = isPlainObject(opts.state) ? opts.state : {};
    const level = isPlainObject(opts.level) ? opts.level : null;
    const levelId = level ? toNonNegativeInt(level.id, 0) : 0;
    const levelTitle = level && typeof level.title === 'string' ? level.title : '';
    const clearedCount = getClearedIds(state).length;
    const rankTitle = typeof opts.rankTitle === 'string' && opts.rankTitle.trim().length > 0
      ? opts.rankTitle.trim()
      : '画室学徒';
    const url = buildShareUrl(mode, levelId);

    let title = '清华美院闯关学习 · 200关莫兰迪美育 RPG';
    let text = '我已在《清华美院闯关学习》通关 ' + clearedCount + '/200 关，当前虚拟称号「' + rankTitle + '」，一起来调色打怪练审美！';

    if (mode === 'challenge' && levelId >= MIN_LEVEL_ID) {
      title = '来挑战第 ' + levelId + ' 关：' + (levelTitle || '审美试炼');
      text = '我在《清华美院闯关学习》打通了第 ' + levelId + ' 关「' + (levelTitle || '审美试炼') + '」，敢不敢接下这份审美挑战书？';
    } else if (mode === 'level' && levelId >= MIN_LEVEL_ID) {
      title = '通关战报 · 第 ' + levelId + ' 关「' + (levelTitle || '审美试炼') + '」';
      text = '刚用审美规律击败了第 ' + levelId + ' 关 Boss！累计 ' + clearedCount + '/200 关，虚拟称号「' + rankTitle + '」。';
    } else if (mode === 'achievement') {
      title = '美育成就海报 · 虚拟称号「' + rankTitle + '」';
      text = '我在《清华美院闯关学习》达成 ' + clearedCount + '/200 关，解锁虚拟称号「' + rankTitle + '」！';
    }

    return {
      title: title,
      text: text,
      url: url,
      hashtag: SHARE_HASHTAG,
      copyText: text + '\n' + SHARE_HASHTAG + '\n' + url
    };
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const content = String(text || '');
    let line = '';
    let drawn = 0;
    let cursorY = y;

    for (let i = 0; i < content.length; i += 1) {
      const ch = content[i];
      const nextLine = line + ch;
      if (ctx.measureText(nextLine).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, cursorY);
        drawn += 1;
        cursorY += lineHeight;
        line = ch;
        if (drawn >= maxLines - 1) {
          break;
        }
      } else {
        line = nextLine;
      }
    }
    if (line.length > 0 && drawn < maxLines) {
      ctx.fillText(line, x, cursorY);
    }
  }

  function drawPosterFrame(ctx, w, h) {
    ctx.fillStyle = '#F3EFE8';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(117, 100, 130, 0.08)';
    ctx.beginPath();
    ctx.arc(120, 120, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(109, 133, 126, 0.09)';
    ctx.beginPath();
    ctx.arc(w - 110, h - 140, 240, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(36, 36, w - 72, h - 72);

    ctx.strokeStyle = '#756482';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    ctx.strokeStyle = '#6D857E';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(48, 48, w - 96, h - 96);
  }

  function drawPosterBody(ctx, w, opts) {
    const state = isPlainObject(opts.state) ? opts.state : {};
    const level = isPlainObject(opts.level) ? opts.level : null;
    const clearedCount = getClearedIds(state).length;
    const checkIns = normalizeDateList(state.checkInDates);
    const todayKey = getTodayKey();
    const streak = Math.max(
      computeStreakEndingAt(checkIns, todayKey),
      computeStreakEndingAt(checkIns, shiftDateKey(todayKey, -1))
    );
    const rankTitle = typeof opts.rankTitle === 'string' && opts.rankTitle.trim().length > 0
      ? opts.rankTitle.trim()
      : '画室学徒';
    const quote = typeof opts.quote === 'string' && opts.quote.trim().length > 0
      ? opts.quote.trim()
      : SHARE_QUOTES[clearedCount % SHARE_QUOTES.length];

    ctx.textAlign = 'center';
    ctx.fillStyle = '#756482';
    ctx.font = 'bold 20px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('清华美院闯关学习 · 审美战报', w / 2, 108);

    ctx.fillStyle = '#8D8590';
    ctx.font = '15px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('MORANDI ART QUEST · 200 LEVELS', w / 2, 138);

    ctx.fillStyle = '#ECE7F0';
    ctx.beginPath();
    ctx.arc(w / 2, 260, 88, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#756482';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.strokeStyle = '#B69B74';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, 260, 76, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#53455F';
    ctx.font = 'bold 24px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(rankTitle.slice(0, 8), w / 2, 268);

    ctx.fillStyle = '#363138';
    ctx.font = 'bold 48px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(clearedCount + ' / ' + MAX_LEVEL_ID, w / 2, 420);

    ctx.fillStyle = '#68606B';
    ctx.font = '18px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('已点亮关卡数  ·  连续签到 ' + streak + ' 天', w / 2, 456);

    const barX = 110;
    const barW = w - 220;
    const progressPct = Math.min(1, clearedCount / MAX_LEVEL_ID);
    ctx.fillStyle = '#EAE3D8';
    ctx.fillRect(barX, 480, barW, 14);
    ctx.fillStyle = '#6D857E';
    ctx.fillRect(barX, 480, Math.max(8, Math.round(barW * progressPct)), 14);

    if (level && toNonNegativeInt(level.id, 0) > 0) {
      ctx.fillStyle = '#F4F0EA';
      ctx.fillRect(88, 536, w - 176, 112);
      ctx.strokeStyle = '#DBD2C5';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(88, 536, w - 176, 112);

      ctx.fillStyle = '#4E665F';
      ctx.font = 'bold 20px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('高光关卡 · 第 ' + toNonNegativeInt(level.id, 0) + ' 关', w / 2, 578);
      ctx.fillStyle = '#363138';
      ctx.font = '22px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(String(level.title || '审美试炼').slice(0, 16), w / 2, 616);
    }

    ctx.fillStyle = '#68606B';
    ctx.font = 'italic 20px "PingFang SC", "Microsoft YaHei", sans-serif';
    wrapCanvasText(ctx, '“' + quote + '”', w / 2, 718, w - 160, 32, 2);

    ctx.fillStyle = '#53455F';
    ctx.font = '15px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(CANONICAL_URL, w / 2, 830);

    ctx.fillStyle = '#8D8590';
    ctx.font = '13px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('虚拟学习战报 · 称号为游戏内虚构荣誉，非真实学历或官方认证', w / 2, 874);
  }

  function generatePosterDataUrl(options) {
    if (typeof root.document === 'undefined' || !root.document || typeof root.document.createElement !== 'function') {
      return '';
    }
    try {
      const canvas = root.document.createElement('canvas');
      if (!canvas || typeof canvas.getContext !== 'function') {
        return '';
      }
      const w = 720;
      const h = 960;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return '';
      }
      drawPosterFrame(ctx, w, h);
      drawPosterBody(ctx, w, isPlainObject(options) ? options : {});
      return canvas.toDataURL('image/png');
    } catch (err) {
      telemetryLastWarning = '生成分享海报失败：' + formatErrorMessage(err);
      return '';
    }
  }

  function copyWithHiddenTextarea(text) {
    if (typeof root.document === 'undefined' || !root.document || !root.document.body) {
      return false;
    }
    const doc = root.document;
    const area = doc.createElement('textarea');
    area.value = String(text || '');
    area.setAttribute('readonly', 'readonly');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    area.style.left = '-9999px';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    try {
      area.select();
      if (typeof area.setSelectionRange === 'function') {
        area.setSelectionRange(0, area.value.length);
      }
      return typeof doc.execCommand === 'function' ? Boolean(doc.execCommand('copy')) : false;
    } catch (err) {
      telemetryLastWarning = 'execCommand 复制失败：' + formatErrorMessage(err);
      return false;
    } finally {
      if (area.parentNode) {
        area.parentNode.removeChild(area);
      }
    }
  }

  async function shareNative(shareInfo) {
    if (!isPlainObject(shareInfo)) {
      return { ok: false, method: 'none', message: '缺少分享内容参数' };
    }
    const copyText = typeof shareInfo.copyText === 'string'
      ? shareInfo.copyText
      : [shareInfo.title, shareInfo.text, shareInfo.url].filter(Boolean).join('\n');

    const nav = root.navigator;
    if (nav && typeof nav.share === 'function') {
      try {
        await nav.share({
          title: shareInfo.title || '',
          text: shareInfo.text || '',
          url: shareInfo.url || CANONICAL_URL
        });
        return { ok: true, method: 'native', message: '已调起系统分享' };
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return { ok: false, cancelled: true, method: 'native', message: '已取消分享' };
        }
        telemetryLastWarning = '系统分享不可用，已尝试复制：' + formatErrorMessage(err);
      }
    }

    if (nav && nav.clipboard && typeof nav.clipboard.writeText === 'function') {
      try {
        await nav.clipboard.writeText(copyText);
        return { ok: true, method: 'clipboard', message: '已复制分享文案与链接' };
      } catch (err) {
        telemetryLastWarning = 'Clipboard API 复制失败，回退 textarea：' + formatErrorMessage(err);
      }
    }

    if (copyWithHiddenTextarea(copyText)) {
      return { ok: true, method: 'execCommand', message: '已复制分享文案与链接' };
    }

    return { ok: false, method: 'none', message: '当前环境不支持自动分享或复制，请手动复制链接' };
  }

  function sanitizeParamText(value) {
    if (typeof value !== 'string') {
      return '';
    }
    return value.trim().replace(/[^\w\-.:]/g, '').slice(0, 48);
  }

  function parseIncomingUrl(searchStr) {
    const raw = typeof searchStr === 'string'
      ? searchStr
      : (root.location && typeof root.location.search === 'string' ? root.location.search : '');

    let challengeRaw = '';
    let fromRaw = '';
    let refRaw = '';

    if (typeof root.URLSearchParams === 'function') {
      const params = new root.URLSearchParams(raw.startsWith('?') ? raw.slice(1) : raw);
      challengeRaw = params.get('challenge') || '';
      fromRaw = params.get('from') || '';
      refRaw = params.get('ref') || '';
    }

    let challengeLevelId = null;
    if (/^\d+$/.test(challengeRaw.trim())) {
      const parsed = Number(challengeRaw.trim());
      if (parsed >= MIN_LEVEL_ID && parsed <= MAX_LEVEL_ID) {
        challengeLevelId = parsed;
      }
    }

    return {
      challengeLevelId: challengeLevelId,
      from: sanitizeParamText(fromRaw),
      ref: sanitizeParamText(refRaw)
    };
  }

  /* ===================== LiveOps 模块 ===================== */

  function getCheckInInfo(state, date) {
    const todayKey = getTodayKey(date);
    const dates = normalizeDateList(state && state.checkInDates);
    const checkedInToday = dates.indexOf(todayKey) !== -1;
    const activeStreak = checkedInToday
      ? computeStreakEndingAt(dates, todayKey)
      : computeStreakEndingAt(dates, shiftDateKey(todayKey, -1));

    const completedInCycle = activeStreak % DAY_REWARDS.length;
    const nextIdx = checkedInToday && activeStreak > 0 && completedInCycle === 0
      ? 0
      : completedInCycle;
    const nextAmount = DAY_REWARDS[nextIdx];

    const cycle = DAY_REWARDS.map(function (amount, idx) {
      let claimed = idx < completedInCycle;
      if (checkedInToday && completedInCycle === 0 && activeStreak > 0) {
        claimed = true;
      }
      const isToday = checkedInToday
        ? idx === ((activeStreak - 1) % DAY_REWARDS.length)
        : idx === nextIdx;
      return {
        day: idx + 1,
        coins: amount,
        exp: amount,
        claimed: claimed,
        isToday: isToday
      };
    });

    return {
      todayKey: todayKey,
      checkedInToday: checkedInToday,
      streakDay: activeStreak,
      nextReward: {
        day: nextIdx + 1,
        coins: nextAmount,
        exp: nextAmount
      },
      cycle: cycle
    };
  }

  function hashString32(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function resolveUnlockedUpperBound(state) {
    const rawHighest = state ? toNonNegativeInt(state.highestUnlocked, 1) : 1;
    const clearedIds = getClearedIds(state);
    const maxCleared = clearedIds.length > 0 ? Math.max.apply(null, clearedIds) : 0;
    const bound = Math.max(1, rawHighest, Math.min(MAX_LEVEL_ID, maxCleared + 1));
    return Math.min(MAX_LEVEL_ID, bound);
  }

  function getDailyChallenge(state, date) {
    const todayKey = getTodayKey(date);
    const unlockedMax = resolveUnlockedUpperBound(state);
    const levelId = unlockedMax <= 1
      ? 1
      : (hashString32('daily:' + todayKey) % unlockedMax) + 1;
    const clears = normalizeDateList(state && state.dailyChallengeClears);
    const clearedToday = clears.indexOf(todayKey) !== -1;

    let rewardCoins = 30;
    let rewardExp = 80;
    if (levelId >= 100) {
      rewardCoins = 50;
      rewardExp = 120;
    } else if (levelId >= 21) {
      rewardCoins = 40;
      rewardExp = 100;
    }

    return {
      todayKey: todayKey,
      levelId: levelId,
      clearedToday: clearedToday,
      rewardCoins: rewardCoins,
      rewardExp: rewardExp,
      bonusTip: '今日双倍悬赏：重温或通关第 ' + levelId + ' 关即可额外领取 +' + rewardCoins + ' 金币 / +' + rewardExp + ' 经验。'
    };
  }

  function getVeteranGiftInfo(state) {
    const clearedCount = getClearedIds(state).length;
    const eligible = clearedCount >= 20;
    const claimed = Boolean(state && state.veteranGiftClaimed);
    const desc = eligible
      ? (claimed ? '已领取 20 关开荒礼盒，感谢你的审美启程。' : '已通关满 20 关！可领取 +88 虚拟金币与 +120 经验开荒礼盒。')
      : '累计通关 20 关（当前 ' + clearedCount + '/20）即可解锁开荒礼盒。';

    return {
      eligible: eligible,
      claimed: claimed,
      rewardCoins: 88,
      rewardExp: 120,
      title: '二十关开荒礼盒',
      desc: desc
    };
  }

  function evaluateMilestones(state) {
    const clearedCount = getClearedIds(state).length;
    const claimedList = state && Array.isArray(state.claimedMilestoneIds) ? state.claimedMilestoneIds : [];
    const claimedSet = {};
    for (let i = 0; i < claimedList.length; i += 1) {
      claimedSet[String(claimedList[i])] = true;
    }

    return CHAPTER_MILESTONES.map(function (milestone) {
      const unlocked = clearedCount >= milestone.requiredCleared;
      const claimed = Boolean(claimedSet[milestone.id]);
      return {
        id: milestone.id,
        requiredCleared: milestone.requiredCleared,
        title: milestone.title,
        rewardCoins: milestone.rewardCoins,
        rewardExp: milestone.rewardExp,
        badgeHint: milestone.badgeHint,
        unlocked: unlocked,
        claimed: claimed,
        claimable: unlocked && !claimed
      };
    });
  }

  ArtQuestRPG.Telemetry = Object.freeze({
    STORAGE_KEY: TELEMETRY_STORAGE_KEY,
    ABACUS_BASE_URL: ABACUS_BASE_URL,
    ABACUS_NAMESPACE: ABACUS_NAMESPACE,
    MAX_EVENT_BUFFER: MAX_EVENT_BUFFER,
    DEDUPED_CLOUD_KEYS: DEDUPED_CLOUD_KEYS,
    initSession: initSession,
    track: track,
    fetchCloudCounts: fetchCloudCounts,
    getSnapshot: getSnapshot,
    exportJson: exportJson,
    renderAnalyticsPanelHtml: renderAnalyticsPanelHtml
  });

  ArtQuestRPG.Share = Object.freeze({
    CANONICAL_URL: CANONICAL_URL,
    buildShareInfo: buildShareInfo,
    generatePosterDataUrl: generatePosterDataUrl,
    shareNative: shareNative,
    parseIncomingUrl: parseIncomingUrl
  });

  ArtQuestRPG.LiveOps = Object.freeze({
    DAY_REWARDS: DAY_REWARDS,
    CHAPTER_MILESTONES: CHAPTER_MILESTONES,
    getTodayKey: getTodayKey,
    getCheckInInfo: getCheckInInfo,
    getDailyChallenge: getDailyChallenge,
    getVeteranGiftInfo: getVeteranGiftInfo,
    evaluateMilestones: evaluateMilestones
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);

(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG = root.ArtQuestRPG || {};

  const STORAGE_KEY = 'tsinghua_art_quest_rpg_v1';
  const EXPORT_APP_ID = 'tsinghua-art-quest-rpg';
  const SCHEMA_VERSION = 1;
  const MIN_LEVEL_ID = 1;
  const MAX_LEVEL_ID = 200;
  const CORE_GRAD_LEVEL_ID = 20;
  const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
  const POST_GRAD_COST_POINTS = 100;
  const POST_GRAD_REWARD_COINS = 10;

  const REWARDS = Object.freeze({
    firstClearExp: 120,
    firstClearFullStarBonusExp: 40,
    replayExp: 25,
    firstClearCoins: 15,
    firstClearFullStarBonusCoins: 10,
    replayCoins: 5
  });

  const DEFAULT_FRAME_ID = 'paper_classic';

  let storageMode = 'memory';
  let lastWarning = '';
  let memoryRaw = null;

  function nowIso() {
    return new Date().toISOString();
  }

  function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function formatErrorMessage(error) {
    if (error && typeof error.message === 'string' && error.message.trim().length > 0) {
      return error.message.trim();
    }
    return String(error);
  }

  function detectLocalStorage() {
    try {
      if (typeof root.localStorage === 'undefined' || root.localStorage === null) {
        storageMode = 'memory';
        lastWarning = '当前运行环境不支持 localStorage，已自动切换为内存临时存档模式（刷新后进度不会保留）。';
        return null;
      }
      const probeKey = `${STORAGE_KEY}__probe`;
      root.localStorage.setItem(probeKey, '1');
      root.localStorage.removeItem(probeKey);
      storageMode = 'localStorage';
      lastWarning = '';
      return root.localStorage;
    } catch (error) {
      storageMode = 'memory';
      lastWarning = `浏览器本地存储不可用，已降级为内存临时存档模式：${formatErrorMessage(error)}`;
      return null;
    }
  }

  function createEmptyState() {
    return {
      version: SCHEMA_VERSION,
      highestUnlocked: 1,
      clearedIds: [],
      levelRecords: {},
      dungeonRecords: {},
      claimedQuestIds: [],
      exp: 0,
      coins: 0,
      exchangedPoints: 0,
      unlockedFrames: [DEFAULT_FRAME_ID],
      equippedFrame: DEFAULT_FRAME_ID,
      gateOpened: false,
      totalAttempts: 0,
      totalReplays: 0,
      currentStreak: 0,
      bestStreak: 0,
      lastPlayedLevelId: 1,
      soundEnabled: true,
      checkInDates: [],
      dailyChallengeClears: [],
      shareCount: 0,
      firstShareRewarded: false,
      veteranGiftClaimed: false,
      claimedMilestoneIds: [],
      updatedAt: ''
    };
  }

  function buildFallbackCertCode(levelId) {
    if (typeof ArtQuestRPG.buildCertificateCode === 'function') {
      return ArtQuestRPG.buildCertificateCode(levelId);
    }
    const padded = levelId < 10 ? `0${levelId}` : String(levelId);
    return `THAA-RPG-P${Math.ceil(levelId / 5)}-L${padded}`;
  }

  function readNonNegativeInt(value, fieldName, strict) {
    if (value === undefined && !strict) {
      return 0;
    }
    const num = Number(value);
    if (!Number.isFinite(num) || num < 0) {
      if (strict) {
        throw new Error(`存档字段 "${fieldName}" 必须为非负数字`);
      }
      return 0;
    }
    return Math.floor(num);
  }

  function readLevelId(value, strict) {
    const num = Number(value);
    if (!Number.isInteger(num) || num < MIN_LEVEL_ID || num > MAX_LEVEL_ID) {
      if (strict) {
        throw new Error(`关卡 ID 无效：${value}（须为 ${MIN_LEVEL_ID}～${MAX_LEVEL_ID} 的整数）`);
      }
      return null;
    }
    return num;
  }

  function normalizeStringList(rawList, fieldName, strict, ensureItem) {
    if (rawList === undefined && !strict) {
      return ensureItem ? [ensureItem] : [];
    }
    if (!Array.isArray(rawList)) {
      if (strict) {
        throw new Error(`存档字段 "${fieldName}" 必须为数组`);
      }
      return ensureItem ? [ensureItem] : [];
    }
    const seen = new Set();
    const result = [];
    if (ensureItem) {
      seen.add(ensureItem);
      result.push(ensureItem);
    }
    for (let i = 0; i < rawList.length; i += 1) {
      const item = rawList[i];
      if (typeof item !== 'string' || item.trim().length === 0) {
        if (strict) {
          throw new Error(`存档字段 "${fieldName}" 包含非法的空字符串或非文本项`);
        }
        continue;
      }
      const trimmed = item.trim();
      if (!seen.has(trimmed)) {
        seen.add(trimmed);
        result.push(trimmed);
      }
    }
    return result;
  }

  function normalizeClearedIds(rawList, strict) {
    if (rawList === undefined && !strict) {
      return [];
    }
    if (!Array.isArray(rawList)) {
      if (strict) {
        throw new Error('存档字段 "clearedIds" 必须为数组');
      }
      return [];
    }
    const seen = new Set();
    for (let i = 0; i < rawList.length; i += 1) {
      const id = readLevelId(rawList[i], strict);
      if (id !== null) {
        seen.add(id);
      }
    }
    return Array.from(seen).sort(function (a, b) { return a - b; });
  }

  function normalizeLevelRecords(rawRecords, strict) {
    if (rawRecords === undefined && !strict) {
      return {};
    }
    if (!isPlainObject(rawRecords)) {
      if (strict) {
        throw new Error('存档字段 "levelRecords" 必须为对象');
      }
      return {};
    }
    const result = {};
    const keys = Object.keys(rawRecords);
    for (let i = 0; i < keys.length; i += 1) {
      const key = keys[i];
      const levelId = readLevelId(key, strict);
      if (levelId === null) {
        continue;
      }
      const entry = rawRecords[key];
      if (!isPlainObject(entry)) {
        if (strict) {
          throw new Error(`关卡 ${levelId} 的记录格式无效`);
        }
        continue;
      }
      const clears = readNonNegativeInt(entry.clears, `levelRecords.${key}.clears`, strict);
      const starsRaw = entry.stars === undefined ? 0 : Number(entry.stars);
      if (strict && (!Number.isFinite(starsRaw) || starsRaw < 0 || starsRaw > 3)) {
        throw new Error(`关卡 ${levelId} 的星级超出有效范围（0～3）`);
      }
      const stars = Math.max(0, Math.min(3, Math.floor(Number.isFinite(starsRaw) ? starsRaw : 0)));
      const bestHints = readNonNegativeInt(entry.bestHints, `levelRecords.${key}.bestHints`, strict);
      const bestWrongTries = readNonNegativeInt(entry.bestWrongTries, `levelRecords.${key}.bestWrongTries`, strict);
      const attempts = readNonNegativeInt(entry.attempts, `levelRecords.${key}.attempts`, strict);
      const lastClearedAt = typeof entry.lastClearedAt === 'string' ? entry.lastClearedAt : '';
      const certificateCode = typeof entry.certificateCode === 'string' && entry.certificateCode.trim().length > 0
        ? entry.certificateCode.trim()
        : (clears > 0 || stars > 0 ? buildFallbackCertCode(levelId) : '');

      result[String(levelId)] = {
        levelId: levelId,
        stars: stars,
        bestHints: bestHints,
        bestWrongTries: bestWrongTries,
        attempts: attempts,
        clears: clears,
        certificateCode: certificateCode,
        lastClearedAt: lastClearedAt
      };
    }
    return result;
  }

  function normalizeDungeonRecords(rawRecords, strict) {
    if (rawRecords === undefined && !strict) {
      return {};
    }
    if (!isPlainObject(rawRecords)) {
      if (strict) {
        throw new Error('存档字段 "dungeonRecords" 必须为对象');
      }
      return {};
    }
    const result = {};
    const keys = Object.keys(rawRecords);
    for (let i = 0; i < keys.length; i += 1) {
      const id = keys[i].trim();
      if (!id) {
        continue;
      }
      const entry = rawRecords[keys[i]];
      if (!isPlainObject(entry)) {
        if (strict) {
          throw new Error(`副本 ${id} 的记录格式无效`);
        }
        continue;
      }
      const clears = readNonNegativeInt(entry.clears, `dungeonRecords.${id}.clears`, strict);
      const perfectClears = Math.min(
        clears,
        readNonNegativeInt(entry.perfectClears, `dungeonRecords.${id}.perfectClears`, strict)
      );
      result[id] = {
        dungeonId: id,
        clears: clears,
        perfectClears: perfectClears,
        bestPerfect: Boolean(entry.bestPerfect) || perfectClears > 0,
        lastClearedAt: typeof entry.lastClearedAt === 'string' ? entry.lastClearedAt : ''
      };
    }
    return result;
  }

  function normalizeDateKeyList(rawList, fieldName, strict) {
    if (rawList === undefined) {
      return [];
    }
    if (!Array.isArray(rawList)) {
      if (strict) {
        throw new Error(`存档字段 "${fieldName}" 必须为数组`);
      }
      return [];
    }
    const seen = new Set();
    for (let i = 0; i < rawList.length; i += 1) {
      const item = rawList[i];
      const valid = typeof item === 'string' && DATE_KEY_PATTERN.test(item.trim());
      if (!valid) {
        if (strict) {
          throw new Error(`存档字段 "${fieldName}" 包含非法日期键（期望 YYYY-MM-DD）：${String(item)}`);
        }
        continue;
      }
      seen.add(item.trim());
    }
    return Array.from(seen).sort();
  }

  function normalizeMilestoneIds(rawList, strict) {
    if (rawList === undefined) {
      return [];
    }
    if (!Array.isArray(rawList)) {
      if (strict) {
        throw new Error('存档字段 "claimedMilestoneIds" 必须为数组');
      }
      return [];
    }
    const seen = new Set();
    const result = [];
    for (let i = 0; i < rawList.length; i += 1) {
      const rawItem = rawList[i];
      const validType = (typeof rawItem === 'string' && rawItem.trim().length > 0) ||
        (typeof rawItem === 'number' && Number.isInteger(rawItem) && rawItem >= 0);
      if (!validType) {
        if (strict) {
          throw new Error(`存档字段 "claimedMilestoneIds" 包含非法里程碑 ID：${String(rawItem)}`);
        }
        continue;
      }
      const key = String(rawItem).trim();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(key);
      }
    }
    return result;
  }

  function assertValidDateKey(dateKey) {
    if (typeof dateKey !== 'string' || !DATE_KEY_PATTERN.test(dateKey.trim())) {
      throw new Error(`日期键无效：${String(dateKey)}（须为 YYYY-MM-DD）`);
    }
    return dateKey.trim();
  }

  function isCoreChapterCleared(clearedIds) {
    if (clearedIds.length < CORE_GRAD_LEVEL_ID) {
      return false;
    }
    const clearedSet = new Set(clearedIds);
    for (let id = MIN_LEVEL_ID; id <= CORE_GRAD_LEVEL_ID; id += 1) {
      if (!clearedSet.has(id)) {
        return false;
      }
    }
    return true;
  }

  function validateAndNormalizeState(raw, options) {
    const strict = Boolean(options && options.strict);
    if (!isPlainObject(raw)) {
      throw new Error('存档数据必须为有效对象');
    }
    if (raw.version !== undefined && raw.version !== SCHEMA_VERSION) {
      throw new Error(`不支持的存档版本：${raw.version}（当前仅支持版本 ${SCHEMA_VERSION}）`);
    }

    const clearedIds = normalizeClearedIds(raw.clearedIds, strict);
    const levelRecords = normalizeLevelRecords(raw.levelRecords, strict);
    const dungeonRecords = normalizeDungeonRecords(raw.dungeonRecords, strict);
    const claimedQuestIds = normalizeStringList(raw.claimedQuestIds, 'claimedQuestIds', strict);
    const unlockedFrames = normalizeStringList(raw.unlockedFrames, 'unlockedFrames', strict, DEFAULT_FRAME_ID);
    const checkInDates = normalizeDateKeyList(raw.checkInDates, 'checkInDates', strict);
    const dailyChallengeClears = normalizeDateKeyList(raw.dailyChallengeClears, 'dailyChallengeClears', strict);
    const claimedMilestoneIds = normalizeMilestoneIds(raw.claimedMilestoneIds, strict);

    const equippedRaw = typeof raw.equippedFrame === 'string' ? raw.equippedFrame.trim() : DEFAULT_FRAME_ID;
    const equippedFrame = unlockedFrames.includes(equippedRaw) ? equippedRaw : DEFAULT_FRAME_ID;

    const maxCleared = clearedIds.length > 0 ? clearedIds[clearedIds.length - 1] : 0;
    const minUnlocked = Math.min(MAX_LEVEL_ID, Math.max(1, maxCleared + 1));
    const highestRaw = raw.highestUnlocked === undefined ? 1 : Number(raw.highestUnlocked);
    if (strict && (!Number.isInteger(highestRaw) || highestRaw < MIN_LEVEL_ID || highestRaw > MAX_LEVEL_ID)) {
      throw new Error(`存档字段 "highestUnlocked" 无效：${raw.highestUnlocked}`);
    }
    const clampedHighest = Number.isFinite(highestRaw)
      ? Math.max(MIN_LEVEL_ID, Math.min(MAX_LEVEL_ID, Math.floor(highestRaw)))
      : 1;
    let highestUnlocked = Math.max(clampedHighest, minUnlocked);
    // 兼容旧版 20 关通关存档：自动解锁第 21 关开启第二章
    if (isCoreChapterCleared(clearedIds) && highestUnlocked < CORE_GRAD_LEVEL_ID + 1) {
      highestUnlocked = CORE_GRAD_LEVEL_ID + 1;
    }

    const lastPlayedRaw = raw.lastPlayedLevelId === undefined ? 1 : readLevelId(raw.lastPlayedLevelId, strict);
    const lastPlayedLevelId = lastPlayedRaw !== null ? lastPlayedRaw : 1;

    return {
      version: SCHEMA_VERSION,
      highestUnlocked: highestUnlocked,
      clearedIds: clearedIds,
      levelRecords: levelRecords,
      dungeonRecords: dungeonRecords,
      claimedQuestIds: claimedQuestIds,
      exp: readNonNegativeInt(raw.exp, 'exp', strict),
      coins: readNonNegativeInt(raw.coins, 'coins', strict),
      exchangedPoints: readNonNegativeInt(raw.exchangedPoints, 'exchangedPoints', strict),
      unlockedFrames: unlockedFrames,
      equippedFrame: equippedFrame,
      gateOpened: Boolean(raw.gateOpened),
      totalAttempts: readNonNegativeInt(raw.totalAttempts, 'totalAttempts', strict),
      totalReplays: readNonNegativeInt(raw.totalReplays, 'totalReplays', strict),
      currentStreak: readNonNegativeInt(raw.currentStreak, 'currentStreak', false),
      bestStreak: readNonNegativeInt(raw.bestStreak, 'bestStreak', false),
      lastPlayedLevelId: lastPlayedLevelId,
      soundEnabled: raw.soundEnabled === undefined ? true : Boolean(raw.soundEnabled),
      checkInDates: checkInDates,
      dailyChallengeClears: dailyChallengeClears,
      shareCount: raw.shareCount === undefined ? 0 : readNonNegativeInt(raw.shareCount, 'shareCount', strict),
      firstShareRewarded: Boolean(raw.firstShareRewarded),
      veteranGiftClaimed: Boolean(raw.veteranGiftClaimed),
      claimedMilestoneIds: claimedMilestoneIds,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : ''
    };
  }

  function cloneState(state) {
    return validateAndNormalizeState(JSON.parse(JSON.stringify(state)), { strict: false });
  }

  function loadState() {
    const store = detectLocalStorage();
    let rawText = null;
    if (store) {
      try {
        rawText = store.getItem(STORAGE_KEY);
      } catch (error) {
        storageMode = 'memory';
        lastWarning = `读取 localStorage 存档失败，已降级为内存模式：${formatErrorMessage(error)}`;
        rawText = memoryRaw;
      }
    } else {
      rawText = memoryRaw;
    }

    if (!rawText) {
      return createEmptyState();
    }

    try {
      const parsed = JSON.parse(rawText);
      return validateAndNormalizeState(parsed, { strict: false });
    } catch (error) {
      lastWarning = `存档解析失败，已使用全新初始存档（原数据异常）：${formatErrorMessage(error)}`;
      return createEmptyState();
    }
  }

  function saveState(state) {
    const normalized = validateAndNormalizeState(state, { strict: false });
    normalized.updatedAt = nowIso();
    const serialized = JSON.stringify(normalized);
    memoryRaw = serialized;

    const store = detectLocalStorage();
    if (store) {
      try {
        store.setItem(STORAGE_KEY, serialized);
        lastWarning = '';
      } catch (error) {
        storageMode = 'memory';
        lastWarning = `写入 localStorage 失败，本次进度暂存于内存：${formatErrorMessage(error)}`;
      }
    }
    return normalized;
  }

  function getStatus() {
    return {
      mode: storageMode,
      storageKey: STORAGE_KEY,
      exportAppId: EXPORT_APP_ID,
      lastWarning: lastWarning
    };
  }

  function resetState() {
    const empty = createEmptyState();
    empty.updatedAt = nowIso();
    const serialized = JSON.stringify(empty);
    memoryRaw = serialized;

    const store = detectLocalStorage();
    if (store) {
      try {
        store.removeItem(STORAGE_KEY);
        store.setItem(STORAGE_KEY, serialized);
        lastWarning = '';
      } catch (error) {
        storageMode = 'memory';
        lastWarning = `重置 localStorage 存档失败，已改为清空内存存档：${formatErrorMessage(error)}`;
      }
    }
    return empty;
  }

  function computeStars(usedHintsCount, wrongTries) {
    const hints = Math.max(0, Math.floor(Number(usedHintsCount) || 0));
    const wrongs = Math.max(0, Math.floor(Number(wrongTries) || 0));
    if (hints === 0 && wrongs === 0) {
      return 3;
    }
    if (hints + wrongs <= 1) {
      return 2;
    }
    return 1;
  }

  function recordLevelClear(state, levelId, usedHintsCount, wrongTries, isReplay) {
    const id = readLevelId(levelId, true);
    const next = cloneState(state);
    const hints = readNonNegativeInt(usedHintsCount, 'usedHintsCount', true);
    const wrongs = readNonNegativeInt(wrongTries, 'wrongTries', true);
    const stars = computeStars(hints, wrongs);

    const key = String(id);
    const prev = next.levelRecords[key];
    const alreadyCleared = next.clearedIds.includes(id);
    const isEffectiveReplay = Boolean(isReplay) || alreadyCleared;

    // 首次通关与重温采用独立奖励规则；重玩低关绝不回退星级、最少提示或解锁进度
    let rewardExp = REWARDS.replayExp;
    let rewardCoins = REWARDS.replayCoins;
    if (!alreadyCleared) {
      rewardExp = REWARDS.firstClearExp + (stars === 3 ? REWARDS.firstClearFullStarBonusExp : 0);
      rewardCoins = REWARDS.firstClearCoins + (stars === 3 ? REWARDS.firstClearFullStarBonusCoins : 0);
      next.clearedIds.push(id);
      next.clearedIds.sort(function (a, b) { return a - b; });
    }
    if (isEffectiveReplay) {
      next.totalReplays += 1;
    }

    const prevClears = prev ? prev.clears : 0;
    const prevStars = prev ? prev.stars : 0;
    const prevAttempts = prev ? prev.attempts : 0;
    const hadClearRecord = prevClears > 0 || alreadyCleared;

    next.levelRecords[key] = {
      levelId: id,
      stars: Math.max(prevStars, stars),
      bestHints: hadClearRecord ? Math.min(prev ? prev.bestHints : hints, hints) : hints,
      bestWrongTries: hadClearRecord ? Math.min(prev ? prev.bestWrongTries : wrongs, wrongs) : wrongs,
      attempts: prevAttempts + 1,
      clears: prevClears + 1,
      certificateCode: (prev && prev.certificateCode) || buildFallbackCertCode(id),
      lastClearedAt: nowIso()
    };

    next.highestUnlocked = Math.max(next.highestUnlocked, Math.min(MAX_LEVEL_ID, id + 1));
    next.totalAttempts += 1;
    next.currentStreak = (next.currentStreak || 0) + 1;
    next.bestStreak = Math.max(next.bestStreak || 0, next.currentStreak);
    next.exp += rewardExp;
    next.coins += rewardCoins;
    next.lastPlayedLevelId = id;
    next.updatedAt = nowIso();
    return next;
  }

  function recordFailedAttempt(state, levelId) {
    const id = readLevelId(levelId, true);
    const next = cloneState(state);
    const key = String(id);
    const prev = next.levelRecords[key];

    next.levelRecords[key] = {
      levelId: id,
      stars: prev ? prev.stars : 0,
      bestHints: prev ? prev.bestHints : 0,
      bestWrongTries: prev ? prev.bestWrongTries : 0,
      attempts: (prev ? prev.attempts : 0) + 1,
      clears: prev ? prev.clears : 0,
      certificateCode: prev ? prev.certificateCode : '',
      lastClearedAt: prev ? prev.lastClearedAt : ''
    };
    next.totalAttempts += 1;
    next.lastPlayedLevelId = id;
    next.updatedAt = nowIso();
    return next;
  }

  function recordDungeonClear(state, dungeonId, isPerfect, rewardExp, rewardCoins) {
    if (typeof dungeonId !== 'string' || dungeonId.trim().length === 0) {
      throw new Error('副本 ID 不能为空');
    }
    const id = dungeonId.trim();
    const expGain = readNonNegativeInt(rewardExp === undefined ? 0 : rewardExp, 'rewardExp', true);
    const coinGain = readNonNegativeInt(rewardCoins === undefined ? 0 : rewardCoins, 'rewardCoins', true);
    const perfect = Boolean(isPerfect);

    const next = cloneState(state);
    const prev = next.dungeonRecords[id];
    const clears = (prev ? prev.clears : 0) + 1;
    const perfectClears = (prev ? prev.perfectClears : 0) + (perfect ? 1 : 0);

    next.dungeonRecords[id] = {
      dungeonId: id,
      clears: clears,
      perfectClears: perfectClears,
      bestPerfect: Boolean(prev && prev.bestPerfect) || perfect,
      lastClearedAt: nowIso()
    };
    next.exp += expGain;
    next.coins += coinGain;
    next.updatedAt = nowIso();
    return next;
  }

  function claimQuestReward(state, questId, rewardExp, rewardCoins) {
    if (typeof questId !== 'string' || questId.trim().length === 0) {
      throw new Error('任务 ID 不能为空');
    }
    const id = questId.trim();
    const expGain = readNonNegativeInt(rewardExp === undefined ? 0 : rewardExp, 'rewardExp', true);
    const coinGain = readNonNegativeInt(rewardCoins === undefined ? 0 : rewardCoins, 'rewardCoins', true);

    const next = cloneState(state);
    if (next.claimedQuestIds.includes(id)) {
      throw new Error(`任务「${id}」的奖励已领取，请勿重复领取`);
    }
    next.claimedQuestIds.push(id);
    next.exp += expGain;
    next.coins += coinGain;
    next.updatedAt = nowIso();
    return next;
  }

  function resolveFrameCost(frameId, explicitCost) {
    if (explicitCost !== undefined) {
      return readNonNegativeInt(explicitCost, 'cost', true);
    }
    if (Array.isArray(ArtQuestRPG.CERTIFICATE_FRAMES)) {
      const found = ArtQuestRPG.CERTIFICATE_FRAMES.find(function (item) { return item.id === frameId; });
      if (found) {
        return readNonNegativeInt(found.cost, 'cost', true);
      }
    }
    throw new Error(`未提供画框「${frameId}」的解锁费用`);
  }

  function unlockOrEquipFrame(state, frameId, cost) {
    if (typeof frameId !== 'string' || frameId.trim().length === 0) {
      throw new Error('画框 ID 不能为空');
    }
    const id = frameId.trim();
    const next = cloneState(state);

    if (next.unlockedFrames.includes(id)) {
      next.equippedFrame = id;
      next.updatedAt = nowIso();
      return next;
    }

    const numericCost = resolveFrameCost(id, cost);
    if (next.coins < numericCost) {
      throw new Error(`虚拟金币不足：解锁画框需要 ${numericCost} 枚，当前仅有 ${next.coins} 枚`);
    }

    next.coins -= numericCost;
    next.unlockedFrames.push(id);
    next.equippedFrame = id;
    next.updatedAt = nowIso();
    return next;
  }

  function exchangePostGradCoins(state, availableActivityPoints) {
    const next = cloneState(state);
    if (next.clearedIds.length < CORE_GRAD_LEVEL_ID) {
      throw new Error(`尚未完成核心 ${CORE_GRAD_LEVEL_ID} 关毕业（当前已通关 ${next.clearedIds.length} 关），毕业后方可试行兑换虚拟游戏金币`);
    }

    const poolRaw = availableActivityPoints === undefined
      ? Math.max(0, next.exp - next.exchangedPoints)
      : Number(availableActivityPoints);
    if (!Number.isFinite(poolRaw) || poolRaw < 0) {
      throw new Error('可用活跃分数值无效，须为非负数字');
    }
    const pool = Math.floor(poolRaw);
    if (pool < POST_GRAD_COST_POINTS) {
      throw new Error(`可用活跃分不足 ${POST_GRAD_COST_POINTS} 分，暂无法兑换（当前仅有 ${pool} 分）`);
    }

    next.exchangedPoints += POST_GRAD_COST_POINTS;
    next.coins += POST_GRAD_REWARD_COINS;
    next.updatedAt = nowIso();
    return next;
  }

  function claimDailyCheckIn(state, dateKey, rewardCoins, rewardExp) {
    const key = assertValidDateKey(dateKey);
    const coins = readNonNegativeInt(rewardCoins === undefined ? 0 : rewardCoins, 'rewardCoins', true);
    const exp = readNonNegativeInt(rewardExp === undefined ? 0 : rewardExp, 'rewardExp', true);
    const next = cloneState(state);
    if (next.checkInDates.includes(key)) {
      throw new Error(`日期 ${key} 已签到，请勿重复领取`);
    }
    next.checkInDates.push(key);
    next.checkInDates.sort();
    next.coins += coins;
    next.exp += exp;
    next.updatedAt = nowIso();
    return next;
  }

  function recordDailyChallengeClear(state, dateKey, rewardCoins, rewardExp) {
    const key = assertValidDateKey(dateKey);
    const coins = readNonNegativeInt(rewardCoins === undefined ? 0 : rewardCoins, 'rewardCoins', true);
    const exp = readNonNegativeInt(rewardExp === undefined ? 0 : rewardExp, 'rewardExp', true);
    const next = cloneState(state);
    if (next.dailyChallengeClears.includes(key)) {
      throw new Error(`日期 ${key} 的每日挑战已领取奖励，请勿重复记录`);
    }
    next.dailyChallengeClears.push(key);
    next.dailyChallengeClears.sort();
    next.coins += coins;
    next.exp += exp;
    next.updatedAt = nowIso();
    return next;
  }

  function recordShareReward(state, bonusCoins, bonusExp) {
    const coins = readNonNegativeInt(bonusCoins === undefined ? 0 : bonusCoins, 'bonusCoins', true);
    const exp = readNonNegativeInt(bonusExp === undefined ? 0 : bonusExp, 'bonusExp', true);
    const next = cloneState(state);
    next.shareCount += 1;
    // 首次分享发放奖励，后续分享仍累计 shareCount 防止刷币
    if (!next.firstShareRewarded) {
      next.firstShareRewarded = true;
      next.coins += coins;
      next.exp += exp;
    }
    next.updatedAt = nowIso();
    return next;
  }

  function claimVeteranGift(state, bonusCoins, bonusExp) {
    const coins = readNonNegativeInt(bonusCoins === undefined ? 0 : bonusCoins, 'bonusCoins', true);
    const exp = readNonNegativeInt(bonusExp === undefined ? 0 : bonusExp, 'bonusExp', true);
    const next = cloneState(state);
    if (next.clearedIds.length < CORE_GRAD_LEVEL_ID) {
      throw new Error(`需通关至少 ${CORE_GRAD_LEVEL_ID} 关方可领取老玩家开荒礼盒（当前已通关 ${next.clearedIds.length} 关）`);
    }
    if (next.veteranGiftClaimed) {
      throw new Error('老玩家开荒礼盒已领取，请勿重复领取');
    }
    next.veteranGiftClaimed = true;
    next.coins += coins;
    next.exp += exp;
    next.updatedAt = nowIso();
    return next;
  }

  function claimMilestoneReward(state, milestoneId, requiredCleared, rewardCoins, rewardExp) {
    const validId = (typeof milestoneId === 'string' && milestoneId.trim().length > 0) ||
      (typeof milestoneId === 'number' && Number.isInteger(milestoneId) && milestoneId >= 0);
    if (!validId) {
      throw new Error(`里程碑 ID 无效：${String(milestoneId)}`);
    }
    const id = String(milestoneId).trim();
    const required = readNonNegativeInt(requiredCleared, 'requiredCleared', true);
    if (required < 1) {
      throw new Error(`里程碑通关数门槛必须至少为 1（当前 ${required}）`);
    }
    const coins = readNonNegativeInt(rewardCoins === undefined ? 0 : rewardCoins, 'rewardCoins', true);
    const exp = readNonNegativeInt(rewardExp === undefined ? 0 : rewardExp, 'rewardExp', true);
    const next = cloneState(state);
    if (next.clearedIds.length < required) {
      throw new Error(`尚未达成里程碑「${id}」（需通关 ${required} 关，当前已通关 ${next.clearedIds.length} 关）`);
    }
    if (next.claimedMilestoneIds.includes(id)) {
      throw new Error(`里程碑「${id}」奖励已领取，请勿重复领取`);
    }
    next.claimedMilestoneIds.push(id);
    next.coins += coins;
    next.exp += exp;
    next.updatedAt = nowIso();
    return next;
  }

  function exportSaveJson(state) {
    const normalized = validateAndNormalizeState(state, { strict: false });
    const payload = {
      appId: EXPORT_APP_ID,
      version: SCHEMA_VERSION,
      exportedAt: nowIso(),
      data: normalized
    };
    return JSON.stringify(payload, null, 2);
  }

  function importSaveJson(jsonText) {
    if (typeof jsonText !== 'string' || jsonText.trim().length === 0) {
      throw new Error('导入失败：存档 JSON 内容为空');
    }
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (error) {
      throw new Error(`导入失败：JSON 格式无效（${formatErrorMessage(error)}）`);
    }
    if (!isPlainObject(parsed)) {
      throw new Error('导入失败：存档根节点必须为 JSON 对象');
    }
    if (parsed.appId !== EXPORT_APP_ID) {
      throw new Error(`导入失败：应用标识不匹配（期望 ${EXPORT_APP_ID}，实际 ${String(parsed.appId)}）`);
    }
    if (parsed.version !== SCHEMA_VERSION) {
      throw new Error(`导入失败：存档版本不兼容（期望 ${SCHEMA_VERSION}，实际 ${String(parsed.version)}）`);
    }
    if (!isPlainObject(parsed.data)) {
      throw new Error('导入失败：缺少有效的存档数据字段 data');
    }
    return validateAndNormalizeState(parsed.data, { strict: true });
  }

  ArtQuestRPG.Storage = Object.freeze({
    STORAGE_KEY: STORAGE_KEY,
    EXPORT_APP_ID: EXPORT_APP_ID,
    SCHEMA_VERSION: SCHEMA_VERSION,
    MIN_LEVEL_ID: MIN_LEVEL_ID,
    MAX_LEVEL_ID: MAX_LEVEL_ID,
    CORE_GRAD_LEVEL_ID: CORE_GRAD_LEVEL_ID,
    POST_GRAD_COST_POINTS: POST_GRAD_COST_POINTS,
    POST_GRAD_REWARD_COINS: POST_GRAD_REWARD_COINS,
    REWARDS: REWARDS,
    createEmptyState: createEmptyState,
    validateAndNormalizeState: validateAndNormalizeState,
    loadState: loadState,
    saveState: saveState,
    getStatus: getStatus,
    resetState: resetState,
    computeStars: computeStars,
    recordLevelClear: recordLevelClear,
    recordFailedAttempt: recordFailedAttempt,
    recordDungeonClear: recordDungeonClear,
    claimQuestReward: claimQuestReward,
    unlockOrEquipFrame: unlockOrEquipFrame,
    exchangePostGradCoins: exchangePostGradCoins,
    claimDailyCheckIn: claimDailyCheckIn,
    recordDailyChallengeClear: recordDailyChallengeClear,
    recordShareReward: recordShareReward,
    claimVeteranGift: claimVeteranGift,
    claimMilestoneReward: claimMilestoneReward,
    exportSaveJson: exportSaveJson,
    importSaveJson: importSaveJson
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);

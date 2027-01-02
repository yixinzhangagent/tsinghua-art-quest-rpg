(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG = root.ArtQuestRPG || {};

  const SVG_W = 640;
  const SVG_H = 380;

  const PALETTE = Object.freeze({
    bg: '#F3EFE8',
    bgSoft: '#EAE3D8',
    surface: '#FAF8F4',
    border: '#D6CCBE',
    ink: '#363138',
    inkMuted: '#68606B',
    inkLight: '#8E8690',
    purple: '#756482',
    purpleSoft: '#ECE7F0',
    sage: '#6D857E',
    sageDeep: '#4B665F',
    sageSoft: '#E4EFEA',
    rose: '#B27D70',
    roseDeep: '#8E584B',
    roseSoft: '#F5E7E3',
    blue: '#697D91',
    blueSoft: '#E6EEF4',
    gold: '#B69B74',
    goldBright: '#DFBC7E',
    brick: '#9E6E64',
    brickDark: '#7C5148',
    cream: '#FAF6EE',
    wood: '#9A7C62',
    woodDark: '#6E5540'
  });

  // ---------------------------------------------------------------------------
  // 数值、色彩、WCAG 对比度与 SVG 工具
  // ---------------------------------------------------------------------------

  function clamp(val, min, max) {
    const n = Number(val);
    if (!Number.isFinite(n)) {
      return min;
    }
    return Math.max(min, Math.min(max, n));
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function wrapHue(h) {
    const n = Number(h);
    if (!Number.isFinite(n)) {
      return 0;
    }
    return ((n % 360) + 360) % 360;
  }

  function hueDistance(a, b) {
    const d = Math.abs(wrapHue(a) - wrapHue(b));
    return d > 180 ? 360 - d : d;
  }

  function fmt(val, digits) {
    const n = Number(val);
    if (!Number.isFinite(n)) {
      return '0';
    }
    const p = digits === undefined ? 1 : digits;
    const rounded = Number(n.toFixed(p));
    return String(rounded === 0 ? 0 : rounded);
  }

  function escapeXml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeId(prefix) {
    return String(prefix || 'bs').replace(/[^a-zA-Z0-9_-]/g, '_');
  }

  function hslToRgb(h, s, l) {
    const hue = wrapHue(h) / 360;
    const sat = clamp(s, 0, 100) / 100;
    const lig = clamp(l, 0, 100) / 100;

    if (sat === 0) {
      const gray = Math.round(lig * 255);
      return { r: gray, g: gray, b: gray };
    }
    const q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat;
    const p = 2 * lig - q;
    const channel = function (t) {
      let x = t;
      if (x < 0) x += 1;
      if (x > 1) x -= 1;
      if (x < 1 / 6) return p + (q - p) * 6 * x;
      if (x < 1 / 2) return q;
      if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
      return p;
    };
    return {
      r: Math.round(channel(hue + 1 / 3) * 255),
      g: Math.round(channel(hue) * 255),
      b: Math.round(channel(hue - 1 / 3) * 255)
    };
  }

  function rgbToHex(rgb) {
    const toHex = function (v) {
      const clamped = clamp(Math.round(v), 0, 255);
      return clamped.toString(16).padStart(2, '0');
    };
    return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
  }

  function hslToHex(h, s, l) {
    return rgbToHex(hslToRgb(h, s, l));
  }

  function hexToRgb(hex) {
    const clean = String(hex || '#000000').replace('#', '');
    if (clean.length !== 6) {
      return { r: 128, g: 128, b: 128 };
    }
    const n = parseInt(clean, 16);
    if (!Number.isFinite(n)) {
      return { r: 128, g: 128, b: 128 };
    }
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function lerpHex(hexA, hexB, t) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    return rgbToHex({
      r: lerp(a.r, b.r, t),
      g: lerp(a.g, b.g, t),
      b: lerp(a.b, b.b, t)
    });
  }

  function relativeLuminance(rgb) {
    const linear = function (ch) {
      const s = clamp(ch, 0, 255) / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * linear(rgb.r) + 0.7152 * linear(rgb.g) + 0.0722 * linear(rgb.b);
  }

  function wcagContrast(rgbA, rgbB) {
    const l1 = relativeLuminance(rgbA);
    const l2 = relativeLuminance(rgbB);
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return (bright + 0.05) / (dark + 0.05);
  }

  function svgShell(inner, ariaLabel, isThumb) {
    const roleAttr = isThumb ? 'aria-hidden="true"' : `role="img" aria-label="${escapeXml(ariaLabel || '互动审美画布')}"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SVG_W} ${SVG_H}" width="100%" height="100%" class="bs-svg" ${roleAttr}>${inner}</svg>`;
  }

  function pillBadge(x, y, text, bgColor, fgColor, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const h = o.height || 26;
    const padX = o.padX || 12;
    const estW = Math.max(o.minWidth || 44, String(text).length * (fs * 0.88) + padX * 2);
    const rx = h / 2;
    const strokeAttr = o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.strokeWidth || 1.2}"` : '';
    const leftX = o.anchor === 'left' ? x : (o.anchor === 'right' ? x - estW : x - estW / 2);
    const cx = leftX + estW / 2;
    return `<g><rect x="${fmt(leftX)}" y="${fmt(y)}" width="${fmt(estW)}" height="${fmt(h)}" rx="${fmt(rx)}" fill="${bgColor}"${strokeAttr}/><text x="${fmt(cx)}" y="${fmt(y + h / 2 + fs * 0.36)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${fgColor}">${escapeXml(text)}</text></g>`;
  }

  function playSfx(name) {
    const sfx = ArtQuestRPG.Sound;
    if (sfx && typeof sfx[name] === 'function') {
      sfx[name]();
    }
  }

  // ---------------------------------------------------------------------------
  // 关卡尝试读写与核心判定（纯函数）
  // ---------------------------------------------------------------------------

  function readMinDiffThreshold(rule) {
    if (!rule) {
      return 0;
    }
    const keys = ['minDiff', 'min', 'minDelta', 'minGap', 'threshold', 'value'];
    for (let i = 0; i < keys.length; i += 1) {
      const candidate = Number(rule[keys[i]]);
      if (Number.isFinite(candidate)) {
        return candidate;
      }
    }
    return 40;
  }

  function getInitialAttempt(level) {
    if (!level || !level.mechanicConfig) {
      throw new Error('getInitialAttempt 需要有效的关卡对象');
    }
    const cfg = level.mechanicConfig;
    if (level.mechanicType === 'color_tuner') {
      const values = {};
      for (let i = 0; i < cfg.controls.length; i += 1) {
        const ctrl = cfg.controls[i];
        values[ctrl.id] = ctrl.initial;
      }
      return { values: values };
    }
    if (level.mechanicType === 'composition_frame') {
      const firstWrong = cfg.spots.find(function (s) { return !s.isCorrect; }) || cfg.spots[0];
      return { selectedSpotId: firstWrong ? firstWrong.id : null };
    }
    if (level.mechanicType === 'visual_choice') {
      return { selectedCardId: null };
    }
    if (level.mechanicType === 'makeover_workshop') {
      const selections = {};
      for (let i = 0; i < cfg.aspects.length; i += 1) {
        const aspect = cfg.aspects[i];
        selections[aspect.id] = aspect.initialOptionId;
      }
      return { selections: selections, compareOriginal: false };
    }
    throw new Error(`未知关卡机制: ${level.mechanicType}`);
  }

  function getPassingAttempt(level) {
    if (!level || !level.mechanicConfig) {
      throw new Error('getPassingAttempt 需要有效的关卡对象');
    }
    const cfg = level.mechanicConfig;
    if (level.mechanicType === 'color_tuner') {
      const values = {};
      const sample = cfg.samplePassValues || {};
      const ctrlMap = new Map();
      for (let i = 0; i < cfg.controls.length; i += 1) {
        const ctrl = cfg.controls[i];
        ctrlMap.set(ctrl.id, ctrl);
        const sVal = Number(sample[ctrl.id]);
        values[ctrl.id] = Number.isFinite(sVal) ? clamp(sVal, ctrl.min, ctrl.max) : ctrl.initial;
      }
      const ranges = (cfg.targetRule && cfg.targetRule.ranges) || [];
      for (let i = 0; i < ranges.length; i += 1) {
        const r = ranges[i];
        const ctrl = ctrlMap.get(r.controlId);
        if (!ctrl) continue;
        const cur = Number(values[r.controlId]);
        const rMin = Number.isFinite(Number(r.min)) ? Number(r.min) : ctrl.min;
        const rMax = Number.isFinite(Number(r.max)) ? Number(r.max) : ctrl.max;
        if (!Number.isFinite(cur) || cur < rMin || cur > rMax) {
          values[r.controlId] = Math.round((rMin + rMax) / 2);
        }
      }
      const diff = cfg.targetRule && cfg.targetRule.minDiff;
      if (diff) {
        const req = readMinDiffThreshold(diff);
        const hiCtrl = ctrlMap.get(diff.higherId);
        const loCtrl = ctrlMap.get(diff.lowerId);
        if (hiCtrl && loCtrl && Number(values[diff.higherId]) - Number(values[diff.lowerId]) < req) {
          values[diff.higherId] = hiCtrl.max;
          values[diff.lowerId] = clamp(hiCtrl.max - req, loCtrl.min, loCtrl.max);
        }
      }
      return { values: values };
    }
    if (level.mechanicType === 'composition_frame') {
      const goodSpot = cfg.spots.find(function (s) { return s.isCorrect === true; }) || cfg.spots[0];
      return { selectedSpotId: goodSpot.id };
    }
    if (level.mechanicType === 'visual_choice') {
      const goodCard = cfg.cards.find(function (c) { return c.isCorrect === true; }) || cfg.cards[0];
      return { selectedCardId: goodCard.id };
    }
    if (level.mechanicType === 'makeover_workshop') {
      const selections = {};
      for (let i = 0; i < cfg.aspects.length; i += 1) {
        const aspect = cfg.aspects[i];
        const bestOpt = aspect.options.find(function (o) { return o.isBest === true; }) || aspect.options[0];
        selections[aspect.id] = bestOpt.id;
      }
      return { selections: selections, compareOriginal: false };
    }
    throw new Error(`未知关卡机制: ${level.mechanicType}`);
  }

  function evaluateColorTuner(level, attempt) {
    const cfg = level.mechanicConfig;
    const values = (attempt && attempt.values) || {};
    const ranges = (cfg.targetRule && cfg.targetRule.ranges) || [];

    for (let i = 0; i < ranges.length; i += 1) {
      const r = ranges[i];
      const v = Number(values[r.controlId]);
      if (!Number.isFinite(v)) {
        return { passed: false, headline: '先调一调', feedback: '拖动滑块把参数调到合适位置。' };
      }
      if (Number.isFinite(Number(r.min)) && v < Number(r.min)) {
        return { passed: false, headline: '还差一点', feedback: r.lowFeedback };
      }
      if (Number.isFinite(Number(r.max)) && v > Number(r.max)) {
        return { passed: false, headline: '过头一点', feedback: r.highFeedback };
      }
    }

    const diff = cfg.targetRule && cfg.targetRule.minDiff;
    if (diff) {
      const hi = Number(values[diff.higherId]);
      const lo = Number(values[diff.lowerId]);
      const req = readMinDiffThreshold(diff);
      if (!Number.isFinite(hi) || !Number.isFinite(lo) || hi - lo < req) {
        return { passed: false, headline: '对比不足', feedback: diff.failFeedback };
      }
    }

    const presetPassText = {
      tea_vs_ice: '暖意融冰，热茶感正正好！',
      morandi_poster: '柔和高级灰，耐看又有气质！',
      subway_sign_contrast: '对比度拉满，远看也清晰！'
    };
    return {
      passed: true,
      headline: '破盾成功',
      feedback: presetPassText[cfg.scenePreset] || '色彩与层次到位，击破迷障！'
    };
  }

  function evaluateAttempt(level, attempt) {
    if (!level || !level.mechanicConfig) {
      return { passed: false, headline: '数据异常', feedback: '未找到有效关卡数据。' };
    }
    const cfg = level.mechanicConfig;
    const att = attempt || getInitialAttempt(level);

    if (level.mechanicType === 'color_tuner') {
      return evaluateColorTuner(level, att);
    }

    if (level.mechanicType === 'composition_frame') {
      const spot = cfg.spots.find(function (s) { return s.id === att.selectedSpotId; });
      if (!spot) {
        return { passed: false, headline: '请选位置', feedback: '点画面圆点或下方按钮选一个落点。' };
      }
      return {
        passed: Boolean(spot.isCorrect),
        headline: spot.isCorrect ? '取景绝佳' : '再挪一点',
        feedback: spot.feedback
      };
    }

    if (level.mechanicType === 'visual_choice') {
      const card = cfg.cards.find(function (c) { return c.id === att.selectedCardId; });
      if (!card) {
        return { passed: false, headline: '请选卡片', feedback: '从四张图里选一张最舒服的。' };
      }
      return {
        passed: Boolean(card.isCorrect),
        headline: card.isCorrect ? '眼光真棒' : '再比一比',
        feedback: card.feedback
      };
    }

    if (level.mechanicType === 'makeover_workshop') {
      const sels = att.selections || {};
      for (let i = 0; i < cfg.aspects.length; i += 1) {
        const aspect = cfg.aspects[i];
        const opt = aspect.options.find(function (o) { return o.id === sels[aspect.id]; });
        if (!opt) {
          return { passed: false, headline: '还没改完', feedback: `给「${aspect.label}」挑一个方案吧。` };
        }
        if (!opt.isBest) {
          return { passed: false, headline: `${aspect.label}待优化`, feedback: opt.feedback };
        }
      }
      return { passed: true, headline: '焕然一新', feedback: '所有细节都到位，美感拉满！' };
    }

    return { passed: false, headline: '未知类型', feedback: '暂不支持该玩法判定。' };
  }

  // ---------------------------------------------------------------------------
  // 语义参数解析（适配任意合理命名，确保滑块/卡片/改造项实时精准响应）
  // ---------------------------------------------------------------------------

  function readSliderValue(level, attempt, aliases, fallbackIndex, fallbackVal) {
    const cfg = level && level.mechanicConfig;
    const vals = (attempt && attempt.values) || {};
    const controls = (cfg && Array.isArray(cfg.controls)) ? cfg.controls : [];

    for (let i = 0; i < aliases.length; i += 1) {
      const key = aliases[i];
      if (Object.prototype.hasOwnProperty.call(vals, key) && Number.isFinite(Number(vals[key]))) {
        return Number(vals[key]);
      }
    }
    const lowerAliases = aliases.map(function (a) { return a.toLowerCase(); });
    for (let i = 0; i < controls.length; i += 1) {
      const ctrl = controls[i];
      const hay = `${ctrl.id} ${ctrl.label}`.toLowerCase();
      for (let j = 0; j < lowerAliases.length; j += 1) {
        if (hay.indexOf(lowerAliases[j]) !== -1 && Number.isFinite(Number(vals[ctrl.id]))) {
          return Number(vals[ctrl.id]);
        }
      }
    }
    if (fallbackIndex !== null && controls[fallbackIndex]) {
      const cid = controls[fallbackIndex].id;
      if (Number.isFinite(Number(vals[cid]))) {
        return Number(vals[cid]);
      }
      return Number(controls[fallbackIndex].initial);
    }
    return fallbackVal;
  }

  function resolveHintVisible(options) {
    if (!options) return false;
    return Boolean(options.showHints || options.hintVisible || options.hintsVisible || Number(options.hintLevel) > 0);
  }

  function resolveCardArchetype(card, index, totalCards, rules) {
    if (!card) {
      return 'best';
    }
    const token = `${card.visualVariant || ''} ${card.id || ''} ${card.title || ''}`.toLowerCase();
    for (let i = 0; i < rules.length; i += 1) {
      const r = rules[i];
      for (let j = 0; j < r.keys.length; j += 1) {
        if (token.indexOf(r.keys[j]) !== -1) {
          return r.type;
        }
      }
    }
    if (card.isCorrect) {
      return 'best';
    }
    const flaws = ['flaw1', 'flaw2', 'flaw3'];
    return flaws[index % Math.min(flaws.length, Math.max(1, totalCards))];
  }

  function getSelectedCard(level, attempt, options) {
    const cards = (level && level.mechanicConfig && level.mechanicConfig.cards) || [];
    if (options && options.variantOverride) {
      const byVar = cards.find(function (c) { return c.visualVariant === options.variantOverride; });
      if (byVar) return { card: byVar, index: cards.indexOf(byVar) };
      return { card: { visualVariant: options.variantOverride, title: '', isCorrect: false }, index: 0 };
    }
    if (attempt && attempt.selectedCardId) {
      const found = cards.find(function (c) { return c.id === attempt.selectedCardId; });
      if (found) return { card: found, index: cards.indexOf(found) };
    }
    return null;
  }

  function resolveAspectState(aspect, attempt, compareOriginal, keywordMap) {
    if (!aspect || !Array.isArray(aspect.options)) {
      return 'bad';
    }
    const sels = (attempt && attempt.selections) || {};
    const targetId = compareOriginal ? aspect.initialOptionId : (sels[aspect.id] || aspect.initialOptionId);
    const opt = aspect.options.find(function (o) { return o.id === targetId; }) || aspect.options[0];
    if (!opt) {
      return 'bad';
    }
    const token = `${opt.id || ''} ${opt.label || ''}`.toLowerCase();
    if (keywordMap) {
      for (let i = 0; i < keywordMap.length; i += 1) {
        const entry = keywordMap[i];
        for (let j = 0; j < entry.keys.length; j += 1) {
          if (token.indexOf(entry.keys[j]) !== -1) {
            return entry.state;
          }
        }
      }
    }
    if (opt.isBest) return 'best';
    if (opt.id === aspect.initialOptionId) return 'bad';
    return 'mid';
  }

  function findAspect(level, index, aliases) {
    const aspects = (level && level.mechanicConfig && level.mechanicConfig.aspects) || [];
    const lower = (aliases || []).map(function (a) { return a.toLowerCase(); });
    for (let i = 0; i < aspects.length; i += 1) {
      const hay = `${aspects[i].id} ${aspects[i].label}`.toLowerCase();
      for (let j = 0; j < lower.length; j += 1) {
        if (hay.indexOf(lower[j]) !== -1) {
          return aspects[i];
        }
      }
    }
    return aspects[index] || null;
  }

  function isCompareOriginal(attempt, options) {
    return Boolean((options && options.compareOriginal) || (attempt && attempt.compareOriginal));
  }

  function renderSpotLayer(level, attempt, options, accentColor) {
    const spots = (level && level.mechanicConfig && level.mechanicConfig.spots) || [];
    const selectedId = attempt && attempt.selectedSpotId;
    const showHints = resolveHintVisible(options);
    const parts = [];

    for (let i = 0; i < spots.length; i += 1) {
      const spot = spots[i];
      const cx = (clamp(spot.xPercent, 6, 94) / 100) * SVG_W;
      const cy = (clamp(spot.yPercent, 8, 92) / 100) * SVG_H;
      const isSelected = spot.id === selectedId;
      const isHintGold = showHints && spot.isCorrect;

      parts.push(`<g class="bs-spot" data-spot-id="${escapeXml(spot.id)}" role="button" tabindex="0" aria-label="${i + 1} ${escapeXml(spot.label)}" style="cursor:pointer;">`);
      if (isHintGold) {
        parts.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="34" fill="#F0C97D" fill-opacity="0.28" stroke="#E4AE56" stroke-width="2.4" stroke-dasharray="5 3"/>`);
      }
      if (isSelected) {
        parts.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="26" fill="${accentColor || PALETTE.goldBright}" fill-opacity="0.26"/>`);
      }
      // r=30 隐形大触控热区（手机手指轻松点中）
      parts.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="30" fill="#FFFFFF" fill-opacity="0.001"/>`);
      parts.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${isSelected ? 18 : 16}" fill="${isSelected ? (spot.isCorrect ? '#5F8478' : '#A9695D') : 'rgba(54,49,56,0.74)'}" stroke="#FAF8F4" stroke-width="2.6"/>`);
      parts.push(`<text x="${fmt(cx)}" y="${fmt(cy + 5.5)}" text-anchor="middle" font-size="14.5" font-weight="800" fill="#FAF8F4">${i + 1}</text>`);
      parts.push('</g>');
    }
    return parts.join('');
  }

  // ---------------------------------------------------------------------------
  // 20 个互动教学场景渲染器（viewBox 640×380）
  // ---------------------------------------------------------------------------

  // L1：全新重设计 · 校园热茶亭破冰（含融冰水滴、温度计、暖茶小猫与甜点光晕）
  function renderTeaVsIce(level, attempt, options, idPfx) {
    const hue = wrapHue(readSliderValue(level, attempt, ['hue', 'temp', 'temperature', '色相', '色温'], 0, 205));
    const sat = clamp(readSliderValue(level, attempt, ['saturation', 'sat', 'chroma', '饱和'], 1, 72), 0, 100);
    const light = clamp(readSliderValue(level, attempt, ['lightness', 'light', 'bright', '明度'], null, 52), 20, 82);

    const dWarm = hueDistance(hue, 34);
    const dCool = hueDistance(hue, 205);
    const warmth = clamp(dCool / Math.max(1, dWarm + dCool), 0, 1);
    const coldness = 1 - warmth;
    const isTooVivid = sat > 76;
    const isSweetSpot = hue >= 16 && hue <= 52 && sat >= 42 && sat <= 76;

    const skyTop = lerpHex('#BDDAE8', '#EDE0CC', warmth);
    const skyBot = lerpHex('#E3EFF4', '#F8F0E3', warmth);
    const groundCol = lerpHex('#CDD9E0', '#DDD3C3', warmth);
    const roofCol = lerpHex('#566F82', '#6F5852', warmth);
    const signColor = hslToHex(hue, sat, clamp(light, 38, 62));
    const signText = light > 66 || (hue > 38 && hue < 190 && light > 52) ? '#3A302C' : '#FAF7F2';
    const lanternGlow = lerp(0.1, 0.88, warmth);
    const lanternBody = lerpHex('#B4CBD9', '#EBB86D', warmth);
    const teaColor = lerpHex('#9EC2D6', '#BE6E38', warmth);
    const steamOp = clamp((warmth - 0.25) / 0.65, 0, 1);
    const iceOp = clamp((coldness - 0.2) / 0.7, 0, 1);

    const icicles = [];
    if (iceOp > 0.04) {
      const xs = [180, 208, 240, 272, 304, 336, 368, 400, 432, 460];
      for (let i = 0; i < xs.length; i += 1) {
        const len = (18 + (i % 3) * 14) * iceOp;
        icicles.push(`<polygon points="${xs[i] - 6},134 ${xs[i] + 6},134 ${xs[i]},${fmt(134 + len)}" fill="#D7EEF7" fill-opacity="${fmt(0.88 * iceOp, 2)}" stroke="#8EB7CC" stroke-width="0.9"/>`);
      }
    }

    // 融冰水滴过渡（冷暖交替时冰凌化水）
    const meltDrops = [];
    if (warmth > 0.22 && warmth < 0.85) {
      const dropXs = [214, 286, 362, 424];
      for (let i = 0; i < dropXs.length; i += 1) {
        const dy = 166 + (i % 2) * 18;
        meltDrops.push(`<path d="M${dropXs[i]},${dy - 7} Q${dropXs[i] + 4.5},${dy} ${dropXs[i]},${dy + 3} Q${dropXs[i] - 4.5},${dy} ${dropXs[i]},${dy - 7} Z" fill="#A9CFE2" fill-opacity="0.82"/>`);
      }
    }

    const flakes = [];
    if (iceOp > 0.08) {
      const pts = [[88, 72], [134, 152], [516, 84], [552, 168], [104, 246], [534, 250], [218, 66], [430, 58]];
      for (let i = 0; i < pts.length; i += 1) {
        const r = i % 2 === 0 ? 5.5 : 4;
        flakes.push(`<g transform="translate(${pts[i][0]} ${pts[i][1]})" opacity="${fmt(iceOp * 0.85, 2)}"><line x1="${-r}" y1="0" x2="${r}" y2="0" stroke="#FAFDFE" stroke-width="1.8" stroke-linecap="round"/><line x1="0" y1="${-r}" x2="0" y2="${r}" stroke="#FAFDFE" stroke-width="1.8" stroke-linecap="round"/></g>`);
      }
    }

    const warmPetals = [];
    if (steamOp > 0.1) {
      const pts = [[96, 88], [150, 178], [500, 118], [546, 206], [468, 72]];
      for (let i = 0; i < pts.length; i += 1) {
        warmPetals.push(`<ellipse cx="${pts[i][0]}" cy="${pts[i][1]}" rx="6" ry="3" transform="rotate(${i * 35} ${pts[i][0]} ${pts[i][1]})" fill="#DFAE77" fill-opacity="${fmt(steamOp * 0.65, 2)}"/>`);
      }
    }

    // 甜点共鸣琥珀光环 vs 高饱和刺眼警戒环
    const sweetAura = isSweetSpot
      ? `<circle cx="320" cy="272" r="76" fill="url(#${idPfx}-sweet)"/><rect x="234" y="138" width="172" height="58" rx="14" fill="none" stroke="#E5BC74" stroke-width="3" opacity="0.88"/>`
      : '';
    const neonRing = isTooVivid
      ? `<rect x="234" y="138" width="172" height="58" rx="14" fill="none" stroke="${hslToHex(hue, 98, 52)}" stroke-width="5" stroke-dasharray="10 6" opacity="0.92"/><rect x="228" y="132" width="184" height="70" rx="18" fill="none" stroke="#FFEB70" stroke-width="2" opacity="0.72"/>`
      : '';

    const steamPaths = steamOp > 0.05
      ? `<g fill="none" stroke="#FAF2E4" stroke-width="3.6" stroke-linecap="round" opacity="${fmt(steamOp * 0.88, 2)}"><path d="M300,264 Q290,242 304,224 Q316,208 302,194"/><path d="M322,260 Q312,236 326,218 Q338,202 324,186"/><path d="M344,264 Q334,244 346,228 Q356,214 344,200"/></g>`
      : `<g fill="none" stroke="#D7EEF7" stroke-width="2.5" stroke-dasharray="4 4" opacity="${fmt(iceOp * 0.85, 2)}"><path d="M298,268 Q304,250 296,236"/><path d="M322,266 Q330,246 322,230"/><path d="M346,268 Q340,250 348,236"/></g>`;

    // 亭柱左侧迷你舒适温度计
    const meterFillH = Math.round(lerp(14, 72, warmth));
    const meterColor = isTooVivid ? '#D15B4F' : (isSweetSpot ? '#D49A52' : lerpHex('#6EA3C2', '#D49A52', warmth));
    const thermoSvg = [
      '<g transform="translate(132 198)">',
      '<rect x="0" y="0" width="22" height="90" rx="11" fill="#FAF8F4" fill-opacity="0.88" stroke="#9D9288" stroke-width="1.4"/>',
      '<rect x="7" y="10" width="8" height="72" rx="4" fill="#E6DFD6"/>',
      `<rect x="7" y="${fmt(82 - meterFillH)}" width="8" height="${meterFillH}" rx="4" fill="${meterColor}"/>`,
      `<circle cx="11" cy="79" r="7" fill="${meterColor}" stroke="#FAF8F4" stroke-width="1.2"/>`,
      '</g>'
    ].join('');

    // 右侧木台旁校园橘白小猫（寒冷发抖 / 刺眼炸毛 / 温暖笑眼）
    let catSvg = '';
    if (isTooVivid) {
      catSvg = [
        '<g transform="translate(496 296)">',
        '<ellipse cx="0" cy="18" rx="28" ry="6" fill="#3D3439" fill-opacity="0.18"/>',
        '<polygon points="-24,6 -28,-16 -12,-6" fill="#D5956B" stroke="#4D3E38" stroke-width="1.4"/>',
        '<polygon points="24,6 28,-16 12,-6" fill="#D5956B" stroke="#4D3E38" stroke-width="1.4"/>',
        '<ellipse cx="0" cy="4" rx="24" ry="18" fill="#E3AD82" stroke="#4D3E38" stroke-width="1.5"/>',
        '<ellipse cx="0" cy="10" rx="14" ry="10" fill="#FAF6EE"/>',
        '<path d="M-12,0 L-5,4 M-5,0 L-12,4 M5,0 L12,4 M12,0 L5,4" stroke="#4D3E38" stroke-width="2" stroke-linecap="round"/>',
        '<path d="M-5,10 Q0,7 5,10" fill="none" stroke="#4D3E38" stroke-width="1.8" stroke-linecap="round"/>',
        '<path d="M26,-12 L34,-18 M28,-4 L38,-6" stroke="#C9594D" stroke-width="2" stroke-linecap="round"/>',
        '</g>'
      ].join('');
    } else if (warmth <= 0.48) {
      catSvg = [
        '<g transform="translate(496 298)">',
        '<ellipse cx="0" cy="16" rx="24" ry="5.5" fill="#3D3439" fill-opacity="0.16"/>',
        '<ellipse cx="0" cy="6" rx="19" ry="14" fill="#D8B39A" stroke="#536878" stroke-width="1.4"/>',
        '<polygon points="-14,-4 -16,-16 -5,-9" fill="#D8B39A" stroke="#536878" stroke-width="1.2"/>',
        '<polygon points="14,-4 16,-16 5,-9" fill="#D8B39A" stroke="#536878" stroke-width="1.2"/>',
        '<circle cx="-6" cy="2" r="2.2" fill="#465866"/><circle cx="6" cy="2" r="2.2" fill="#465866"/>',
        '<path d="M-4,9 L0,7 L4,9" fill="none" stroke="#465866" stroke-width="1.5" stroke-linecap="round"/>',
        '<path d="M-26,-2 Q-31,4 -26,10 M26,-2 Q31,4 26,10" fill="none" stroke="#85AEC4" stroke-width="1.8" stroke-linecap="round"/>',
        '</g>'
      ].join('');
    } else {
      const heartSvg = isSweetSpot
        ? '<path d="M22,-18 C22,-23 28,-25 30,-20 C32,-25 38,-23 38,-18 C38,-13 30,-9 30,-9 C30,-9 22,-13 22,-18 Z" fill="#D18879"/>'
        : '';
      catSvg = [
        '<g transform="translate(496 296)">',
        '<ellipse cx="0" cy="18" rx="30" ry="6" fill="#3D3439" fill-opacity="0.18"/>',
        '<path d="M20,10 Q38,14 34,0 Q32,-6 26,-2" fill="none" stroke="#C98A5C" stroke-width="6" stroke-linecap="round"/>',
        '<ellipse cx="0" cy="6" rx="25" ry="15" fill="#E3AD82" stroke="#5A463B" stroke-width="1.4"/>',
        '<ellipse cx="0" cy="11" rx="14" ry="8" fill="#FAF6EE"/>',
        '<polygon points="-16,-5 -20,-19 -6,-10" fill="#E3AD82" stroke="#5A463B" stroke-width="1.4"/>',
        '<polygon points="16,-5 20,-19 6,-10" fill="#E3AD82" stroke="#5A463B" stroke-width="1.4"/>',
        '<path d="M-12,2 Q-8,-3 -4,2 M4,2 Q8,-3 12,2" fill="none" stroke="#4D3E38" stroke-width="2" stroke-linecap="round"/>',
        '<path d="M-4,8 Q0,12 4,8" fill="none" stroke="#4D3E38" stroke-width="1.6" stroke-linecap="round"/>',
        '<circle cx="-13" cy="6" r="2.6" fill="#D88E7C" fill-opacity="0.65"/><circle cx="13" cy="6" r="2.6" fill="#D88E7C" fill-opacity="0.65"/>',
        heartSvg,
        '</g>'
      ].join('');
    }

    const windowSilhouette = warmth > 0.52
      ? '<g fill="#A68265" fill-opacity="0.34"><circle cx="294" cy="232" r="10"/><path d="M278,278 Q294,244 310,278 Z"/><circle cx="348" cy="234" r="9"/><path d="M334,278 Q348,246 362,278 Z"/></g>'
      : '';

    const rightBadge = isTooVivid
      ? pillBadge(620, 18, '太艳刺眼', '#B94E48', '#FAF8F4', { anchor: 'right', fontSize: 12.5, height: 26 })
      : (isSweetSpot
        ? pillBadge(620, 18, '暖意融冰', '#6D5438', '#FAF8F4', { anchor: 'right', fontSize: 12.5, height: 26, stroke: '#E5BC74', strokeWidth: 1.5 })
        : (warmth > 0.72
          ? pillBadge(620, 18, '暖意融冰', '#8E6240', '#FAF8F4', { anchor: 'right', fontSize: 12.5, height: 26 })
          : pillBadge(620, 18, '冰冷发寒', '#55768C', '#FAF8F4', { anchor: 'right', fontSize: 12.5, height: 26 })));

    const inner = [
      `<defs><linearGradient id="${idPfx}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient>`,
      `<radialGradient id="${idPfx}-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#F6C873" stop-opacity="${fmt(lanternGlow, 2)}"/><stop offset="100%" stop-color="#F6C873" stop-opacity="0"/></radialGradient>`,
      `<radialGradient id="${idPfx}-sweet" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#F5CF82" stop-opacity="0.48"/><stop offset="100%" stop-color="#F5CF82" stop-opacity="0"/></radialGradient></defs>`,
      `<rect width="${SVG_W}" height="${SVG_H}" fill="url(#${idPfx}-sky)"/>`,
      `<circle cx="516" cy="76" r="32" fill="${lerpHex('#DCECF4', '#F4D59B', warmth)}" fill-opacity="0.82"/>`,
      // 远景山影与校园树冠
      `<path d="M0,290 Q120,210 260,268 T520,248 Q590,236 640,268 L640,380 L0,380 Z" fill="${lerpHex('#ADC3D1', '#C8BDA8', warmth)}" fill-opacity="0.48"/>`,
      `<circle cx="88" cy="240" r="46" fill="${lerpHex('#90ABB8', '#899A88', warmth)}"/><circle cx="558" cy="236" r="52" fill="${lerpHex('#90ABB8', '#B79F7A', warmth)}"/>`,
      `<rect x="0" y="308" width="${SVG_W}" height="72" fill="${groundCol}"/>`,
      // 热茶亭木构主体
      `<rect x="196" y="138" width="248" height="176" fill="${lerpHex('#DFE8EE', '#F1E8DA', warmth)}"/>`,
      `<rect x="196" y="138" width="16" height="176" fill="${lerpHex('#697E8E', '#836355', warmth)}"/>`,
      `<rect x="428" y="138" width="16" height="176" fill="${lerpHex('#697E8E', '#836355', warmth)}"/>`,
      // 亭子窗格与温暖人影
      `<rect x="224" y="196" width="192" height="84" fill="${lerpHex('#C4D6E1', '#E6D6BE', warmth)}" fill-opacity="0.58"/>`,
      windowSilhouette,
      `<line x1="272" y1="196" x2="272" y2="280" stroke="${lerpHex('#91A9B8', '#B89B7C', warmth)}" stroke-width="2"/>`,
      `<line x1="368" y1="196" x2="368" y2="280" stroke="${lerpHex('#91A9B8', '#B89B7C', warmth)}" stroke-width="2"/>`,
      // 亭檐与飞角
      `<path d="M138,136 Q216,104 320,82 Q424,104 502,136 L484,146 L156,146 Z" fill="${roofCol}" stroke="#3F3639" stroke-width="1.6"/>`,
      `<rect x="164" y="134" width="312" height="10" rx="3" fill="${lerpHex('#87A1B3', '#A78469', warmth)}"/>`,
      // 两侧暖灯笼
      `<circle cx="192" cy="184" r="44" fill="url(#${idPfx}-glow)"/>`,
      `<circle cx="448" cy="184" r="44" fill="url(#${idPfx}-glow)"/>`,
      `<line x1="192" y1="144" x2="192" y2="162" stroke="#5A4B45" stroke-width="2"/>`,
      `<line x1="448" y1="144" x2="448" y2="162" stroke="#5A4B45" stroke-width="2"/>`,
      `<ellipse cx="192" cy="184" rx="18" ry="22" fill="${lanternBody}" stroke="#5A4B45" stroke-width="1.5"/>`,
      `<ellipse cx="448" cy="184" rx="18" ry="22" fill="${lanternBody}" stroke="#5A4B45" stroke-width="1.5"/>`,
      `<rect x="184" y="160" width="16" height="5" rx="2" fill="#5A4B45"/><rect x="440" y="160" width="16" height="5" rx="2" fill="#5A4B45"/>`,
      // 冰凌 / 融冰水滴 / 暖风落叶
      icicles.join(''),
      meltDrops.join(''),
      flakes.join(''),
      warmPetals.join(''),
      // 舒适温度计
      thermoSvg,
      // 甜点光环 / 招牌与荧光过艳警示环
      sweetAura,
      neonRing,
      `<rect x="242" y="146" width="156" height="42" rx="9" fill="${signColor}" stroke="#FAF6EE" stroke-width="2.2"/>`,
      `<text x="320" y="173" text-anchor="middle" font-size="20" font-weight="800" letter-spacing="4" fill="${signText}">校园热茶</text>`,
      // 木质茶台与瓷杯
      `<rect x="180" y="284" width="280" height="28" rx="4" fill="${lerpHex('#7C91A1', '#8F6A52', warmth)}" stroke="#4D3E38" stroke-width="1.4"/>`,
      `<rect x="248" y="302" width="144" height="10" rx="5" fill="#463C38" fill-opacity="0.18"/>`,
      steamPaths,
      `<ellipse cx="320" cy="300" rx="44" ry="8" fill="#E9E2D7" stroke="#A69888" stroke-width="1.4"/>`,
      `<path d="M286,272 L354,272 L346,298 Q320,304 294,298 Z" fill="#FAF6EE" stroke="#9A8E82" stroke-width="1.6"/>`,
      `<path d="M352,276 Q368,278 364,290 Q360,298 347,295" fill="none" stroke="#FAF6EE" stroke-width="4.5" stroke-linecap="round"/>`,
      `<ellipse cx="320" cy="272" rx="34" ry="7" fill="${teaColor}" stroke="#FAF6EE" stroke-width="1.5"/>`,
      // 校园橘白小猫
      catSvg,
      // 极简角标读数
      pillBadge(20, 18, `色相 ${Math.round(hue)}° · 饱和 ${Math.round(sat)}%`, 'rgba(54,49,56,0.74)', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }),
      rightBadge
    ].join('');

    return svgShell(inner, '校园热茶亭破冰调色画布', Boolean(options && options.isThumbnail));
  }

  // L2：全新重设计 · 手机极简九宫格取景
  function renderTravelPortraitThirds(level, attempt, options, idPfx) {
    const spots = (level && level.mechanicConfig && level.mechanicConfig.spots) || [];
    const selectedId = attempt && attempt.selectedSpotId;
    const activeSpot = spots.find(function (s) { return s.id === selectedId; }) || spots[0] || { xPercent: 50, yPercent: 50 };
    const px = (clamp(activeSpot.xPercent, 10, 90) / 100) * SVG_W;
    const py = (clamp(activeSpot.yPercent, 14, 88) / 100) * SVG_H;
    const showHints = resolveHintVisible(options);

    const gX1 = SVG_W / 3;
    const gX2 = (SVG_W * 2) / 3;
    const gY1 = SVG_H / 3;
    const gY2 = (SVG_H * 2) / 3;

    const glowPoints = showHints
      ? [
          `<circle cx="${fmt(gX1)}" cy="${fmt(gY1)}" r="22" fill="#F0C775" fill-opacity="0.28" stroke="#E8B454" stroke-width="2"/>`,
          `<circle cx="${fmt(gX2)}" cy="${fmt(gY1)}" r="22" fill="#F0C775" fill-opacity="0.28" stroke="#E8B454" stroke-width="2"/>`,
          `<circle cx="${fmt(gX1)}" cy="${fmt(gY2)}" r="22" fill="#F0C775" fill-opacity="0.28" stroke="#E8B454" stroke-width="2"/>`,
          `<circle cx="${fmt(gX2)}" cy="${fmt(gY2)}" r="22" fill="#F0C775" fill-opacity="0.28" stroke="#E8B454" stroke-width="2"/>`
        ].join('')
      : '';

    const inner = [
      `<defs><linearGradient id="${idPfx}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C8D6E0"/><stop offset="68%" stop-color="#E5E1DB"/><stop offset="100%" stop-color="#F1EAE0"/></linearGradient></defs>`,
      `<rect width="${SVG_W}" height="${SVG_H}" fill="url(#${idPfx}-sky)"/>`,
      `<ellipse cx="146" cy="74" rx="64" ry="18" fill="#FAF8F4" fill-opacity="0.72"/>`,
      `<ellipse cx="520" cy="60" rx="52" ry="15" fill="#FAF8F4" fill-opacity="0.62"/>`,
      // 远处柔雾树影
      `<circle cx="76" cy="222" r="56" fill="#8C9F96"/><circle cx="136" cy="238" r="38" fill="#A4B4A9"/>`,
      `<circle cx="584" cy="218" r="54" fill="#8B9D93"/>`,
      // 美院风红砖门廊背景（偏左呼应视觉节奏）
      `<rect x="116" y="138" width="210" height="148" fill="#9E7369" stroke="#78524A" stroke-width="1.4"/>`,
      `<rect x="104" y="128" width="234" height="12" rx="2" fill="#DFD7CA"/>`,
      `<path d="M180,286 L180,194 Q221,158 262,194 L262,286 Z" fill="#5D4E56"/>`,
      `<rect x="134" y="168" width="28" height="44" rx="2" fill="#E3DDD3"/><rect x="280" y="168" width="28" height="44" rx="2" fill="#E3DDD3"/>`,
      // 右侧浅石色校园观景露台与矮栏杆（自然承托右上交点人物，消除悬空感）
      '<rect x="344" y="178" width="296" height="108" fill="#DED6CB" stroke="#BEB4A6" stroke-width="1.2"/>',
      '<rect x="344" y="178" width="296" height="14" fill="#EAE3D8" stroke="#C7BEB0" stroke-width="1"/>',
      '<rect x="344" y="192" width="296" height="6" fill="#C9BFAF" fill-opacity="0.55"/>',
      '<line x1="344" y1="226" x2="640" y2="226" stroke="#C6BBB0" stroke-opacity="0.6" stroke-width="1.2"/>',
      '<line x1="344" y1="258" x2="640" y2="258" stroke="#C6BBB0" stroke-opacity="0.6" stroke-width="1.2"/>',
      '<line x1="346" y1="158" x2="640" y2="158" stroke="#B7ADA0" stroke-width="2.4"/>',
      '<line x1="364" y1="158" x2="364" y2="178" stroke="#B7ADA0" stroke-width="2"/>',
      '<line x1="414" y1="158" x2="414" y2="178" stroke="#B7ADA0" stroke-width="2"/>',
      '<line x1="464" y1="158" x2="464" y2="178" stroke="#B7ADA0" stroke-width="2"/>',
      '<line x1="514" y1="158" x2="514" y2="178" stroke="#B7ADA0" stroke-width="2"/>',
      '<line x1="564" y1="158" x2="564" y2="178" stroke="#B7ADA0" stroke-width="2"/>',
      '<line x1="614" y1="158" x2="614" y2="178" stroke="#B7ADA0" stroke-width="2"/>',
      // 地面广场与石砖
      `<rect x="0" y="286" width="${SVG_W}" height="94" fill="#D4CBC0"/>`,
      `<rect x="0" y="286" width="${SVG_W}" height="10" fill="#DFD6CB"/>`,
      // 柔和的相机九宫格辅助线
      `<g stroke="#FAF8F4" stroke-opacity="0.78" stroke-width="1.6" stroke-dasharray="6 4">`,
      `<line x1="${fmt(gX1)}" y1="0" x2="${fmt(gX1)}" y2="${SVG_H}"/>`,
      `<line x1="${fmt(gX2)}" y1="0" x2="${fmt(gX2)}" y2="${SVG_H}"/>`,
      `<line x1="0" y1="${fmt(gY1)}" x2="${SVG_W}" y2="${fmt(gY1)}"/>`,
      `<line x1="0" y1="${fmt(gY2)}" x2="${SVG_W}" y2="${fmt(gY2)}"/>`,
      '</g>',
      glowPoints,
      // 人物剪影平滑落位
      `<g transform="translate(${fmt(px)} ${fmt(py)})">`,
      '<ellipse cx="0" cy="56" rx="24" ry="7" fill="#3D3439" fill-opacity="0.22"/>',
      '<path d="M-20,52 L-16,12 Q0,2 16,12 L20,52 Z" fill="#5D4E68" stroke="#FAF8F4" stroke-width="1.8"/>',
      '<path d="M-12,12 Q0,22 12,12 L10,20 Q0,28 -10,20 Z" fill="#CFA187"/>',
      '<circle cx="0" cy="-14" r="15" fill="#463C4B" stroke="#FAF8F4" stroke-width="1.8"/>',
      '<circle cx="-5" cy="-16" r="1.8" fill="#FAF8F4"/><circle cx="5" cy="-16" r="1.8" fill="#FAF8F4"/>',
      '<path d="M-16,18 L-28,36 L-22,40 L-10,26 Z" fill="#6F8A82"/>',
      '</g>',
      // 相机取景框四角与三分十字准星（绝不使用 r="30" 以免影响触控热区计数断言）
      '<g fill="none" stroke="#FAF8F4" stroke-width="3" stroke-opacity="0.9" stroke-linecap="round">',
      '<path d="M18,40 L18,18 L40,18"/><path d="M600,18 L622,18 L622,40"/>',
      '<path d="M18,340 L18,362 L40,362"/><path d="M600,362 L622,362 L622,340"/>',
      '</g>',
      `<g stroke="#FAF8F4" stroke-opacity="0.72" stroke-width="1.6" stroke-linecap="round">`,
      `<line x1="${fmt(gX1 - 8)}" y1="${fmt(gY1)}" x2="${fmt(gX1 + 8)}" y2="${fmt(gY1)}"/><line x1="${fmt(gX1)}" y1="${fmt(gY1 - 8)}" x2="${fmt(gX1)}" y2="${fmt(gY1 + 8)}"/>`,
      `<line x1="${fmt(gX2 - 8)}" y1="${fmt(gY1)}" x2="${fmt(gX2 + 8)}" y2="${fmt(gY1)}"/><line x1="${fmt(gX2)}" y1="${fmt(gY1 - 8)}" x2="${fmt(gX2)}" y2="${fmt(gY1 + 8)}"/>`,
      `<line x1="${fmt(gX1 - 8)}" y1="${fmt(gY2)}" x2="${fmt(gX1 + 8)}" y2="${fmt(gY2)}"/><line x1="${fmt(gX1)}" y1="${fmt(gY2 - 8)}" x2="${fmt(gX1)}" y2="${fmt(gY2 + 8)}"/>`,
      `<line x1="${fmt(gX2 - 8)}" y1="${fmt(gY2)}" x2="${fmt(gX2 + 8)}" y2="${fmt(gY2)}"/><line x1="${fmt(gX2)}" y1="${fmt(gY2 - 8)}" x2="${fmt(gX2)}" y2="${fmt(gY2 + 8)}"/>`,
      '</g>',
      // 相机 HUD 状态胶囊
      pillBadge(28, 22, 'REC · 九宫格构图镜', 'rgba(54,49,56,0.72)', '#FAF8F4', { anchor: 'left', fontSize: 11.5, height: 24, padX: 10 }),
      pillBadge(
        612,
        22,
        activeSpot.isCorrect ? '黄金交点 · 舒展透气' : '边角局促 · 点圆点移位',
        activeSpot.isCorrect ? '#4E665F' : '#8F5D51',
        '#FAF8F4',
        { anchor: 'right', fontSize: 11.5, height: 24, padX: 10 }
      ),
      renderSpotLayer(level, attempt, options, PALETTE.goldBright)
    ].join('');

    return svgShell(inner, '旅行人像九宫格取景', Boolean(options && options.isThumbnail));
  }

  // L3：社区海报信息层级（Visual Choice）
  function renderPosterCard(type, idPfx) {
    const frameBg = '#E6DFD4';
    if (type === 'best') {
      return [
        `<rect width="${SVG_W}" height="${SVG_H}" fill="${frameBg}"/>`,
        `<rect x="190" y="24" width="260" height="332" rx="8" fill="#FAF8F4" stroke="#C8BEAF" stroke-width="2"/>`,
        `<rect x="218" y="48" width="90" height="16" rx="8" fill="#756482" fill-opacity="0.18"/>`,
        `<rect x="218" y="76" width="196" height="28" rx="4" fill="#3B3340"/>`,
        `<rect x="218" y="114" width="128" height="12" rx="3" fill="#8D8291"/>`,
        `<rect x="218" y="142" width="204" height="126" rx="10" fill="#E8E1D6"/>`,
        `<circle cx="320" cy="202" r="38" fill="#B27D70"/><path d="M254,268 Q312,216 386,258 L422,268 Z" fill="#6D857E"/>`,
        `<rect x="218" y="286" width="142" height="10" rx="3" fill="#B5AB9E"/>`,
        `<rect x="218" y="308" width="110" height="26" rx="13" fill="#756482"/>`
      ].join('');
    }
    if (type === 'flaw1') {
      // 全一样大，没有主次
      const rows = [];
      for (let i = 0; i < 9; i += 1) {
        rows.push(`<rect x="214" y="${54 + i * 31}" width="${210 - (i % 2) * 20}" height="15" rx="3" fill="#7D757E"/>`);
      }
      return `<rect width="${SVG_W}" height="${SVG_H}" fill="${frameBg}"/><rect x="190" y="24" width="260" height="332" rx="8" fill="#F2EFEA" stroke="#C8BEAF" stroke-width="2"/>${rows.join('')}`;
    }
    if (type === 'flaw2') {
      // 堆满贴纸、刺眼花哨
      return [
        `<rect width="${SVG_W}" height="${SVG_H}" fill="${frameBg}"/>`,
        `<rect x="190" y="24" width="260" height="332" rx="8" fill="#FBE58C" stroke="#C64B4B" stroke-width="4"/>`,
        `<rect x="196" y="36" width="248" height="44" rx="4" fill="#D94E48" transform="rotate(-3 320 58)"/>`,
        `<circle cx="242" cy="146" r="44" fill="#3F78C9"/><circle cx="394" cy="154" r="42" fill="#E36D2B"/>`,
        `<rect x="206" y="128" width="228" height="34" fill="#4BA86B" transform="rotate(6 320 145)"/>`,
        `<polygon points="320,176 340,224 392,224 350,254 366,304 320,274 274,304 290,254 248,224 300,224" fill="#E84E7D"/>`,
        `<rect x="202" y="294" width="236" height="48" fill="#7C44B8" transform="rotate(-2 320 318)"/>`
      ].join('');
    }
    // flaw3: 飘散没对齐
    return [
      `<rect width="${SVG_W}" height="${SVG_H}" fill="${frameBg}"/>`,
      `<rect x="190" y="24" width="260" height="332" rx="8" fill="#FAF8F4" stroke="#C8BEAF" stroke-width="2"/>`,
      `<rect x="210" y="42" width="66" height="10" rx="2" fill="#3B3340" transform="rotate(-12 243 47)"/>`,
      `<rect x="356" y="102" width="76" height="14" rx="2" fill="#B27D70" transform="rotate(14 394 109)"/>`,
      `<circle cx="242" cy="212" r="24" fill="#6D857E"/>`,
      `<rect x="304" y="254" width="124" height="12" rx="2" fill="#8D8291" transform="rotate(-7 366 260)"/>`,
      `<rect x="228" y="314" width="58" height="18" rx="4" fill="#756482" transform="rotate(9 257 323)"/>`
    ].join('');
  }

  // L4：穿搭三色法则（Visual Choice）
  function renderOutfitCard(type) {
    const schemes = {
      best: { bg: '#EFEAE2', coat: '#E9DFCF', top: '#FAF7F2', pants: '#627688', shoes: '#9A6C56', scarf: '#9A6C56', bag: '#9A6C56' },
      flaw1: { bg: '#EFEAE2', coat: '#E04D6B', top: '#F0D53C', pants: '#2F9B6E', shoes: '#7D4CC9', scarf: '#E8762E', bag: '#39A7DB' },
      flaw2: { bg: '#E6E4E1', coat: '#A5A19C', top: '#9E9A95', pants: '#A19D98', shoes: '#9C9893', scarf: '#A6A29D', bag: '#9F9B96' },
      flaw3: { bg: '#EFEAE2', coat: '#D94B43', top: '#2E9E5B', pants: '#D94B43', shoes: '#2E9E5B', scarf: '#E54E45', bag: '#2E9E5B' }
    };
    const s = schemes[type] || schemes.best;
    return [
      `<rect width="${SVG_W}" height="${SVG_H}" fill="${s.bg}"/>`,
      '<ellipse cx="320" cy="342" rx="112" ry="16" fill="#C9C0B3" fill-opacity="0.45"/>',
      // 人物极简穿搭轮廓
      '<circle cx="320" cy="68" r="24" fill="#E3CBB8" stroke="#534643" stroke-width="1.6"/>',
      '<path d="M296,62 Q320,38 344,62" fill="#463C3B"/>',
      `<path d="M262,118 Q320,98 378,118 L392,226 L360,230 L352,152 L352,224 L288,224 L288,152 L280,230 L248,226 Z" fill="${s.coat}" stroke="#534643" stroke-width="1.6"/>`,
      `<rect x="298" y="108" width="44" height="108" rx="6" fill="${s.top}"/>`,
      `<path d="M286,104 Q320,128 354,104 L348,136 Q320,152 292,136 Z" fill="${s.scarf}" stroke="#534643" stroke-width="1.2"/>`,
      `<path d="M286,216 L354,216 L358,318 L326,318 L320,256 L314,318 L282,318 Z" fill="${s.pants}" stroke="#534643" stroke-width="1.6"/>`,
      `<rect x="274" y="318" width="40" height="18" rx="8" fill="${s.shoes}"/>`,
      `<rect x="326" y="318" width="40" height="18" rx="8" fill="${s.shoes}"/>`,
      `<rect x="374" y="218" width="46" height="40" rx="8" fill="${s.bag}" stroke="#534643" stroke-width="1.4"/>`
    ].join('');
  }

  // L8：茶盒留白（Visual Choice）
  function renderTeaBoxCard(type) {
    if (type === 'best') {
      return [
        '<rect width="640" height="380" fill="#ECE6DC"/>',
        '<ellipse cx="320" cy="326" rx="146" ry="18" fill="#8C8073" fill-opacity="0.22"/>',
        '<rect x="200" y="64" width="240" height="252" rx="12" fill="#FAF7F1" stroke="#CEC4B5" stroke-width="2"/>',
        '<rect x="200" y="64" width="240" height="26" rx="10" fill="#EFE8DC"/>',
        '<path d="M248,256 Q296,210 342,244 Q366,228 392,256" fill="none" stroke="#6D857E" stroke-width="3" stroke-linecap="round"/>',
        '<rect x="310" y="132" width="20" height="62" rx="3" fill="#463E3B"/>',
        '<rect x="358" y="170" width="16" height="16" rx="2" fill="#B55B4F"/>',
        '<rect x="284" y="284" width="72" height="5" rx="2.5" fill="#B69B74"/>'
      ].join('');
    }
    if (type === 'flaw1') {
      // 堆满花纹无留白
      const stripes = [];
      for (let i = 0; i < 8; i += 1) {
        stripes.push(`<rect x="212" y="${80 + i * 28}" width="216" height="18" rx="3" fill="${i % 2 === 0 ? '#D45746' : '#E0B44E'}"/>`);
      }
      return `<rect width="640" height="380" fill="#ECE6DC"/><rect x="200" y="64" width="240" height="252" rx="12" fill="#A8382B" stroke="#F0CC64" stroke-width="6"/>${stripes.join('')}<circle cx="320" cy="190" r="54" fill="#F0CC64" stroke="#7A1F18" stroke-width="5"/><circle cx="320" cy="190" r="32" fill="#A8382B"/>`;
    }
    if (type === 'flaw2') {
      // 沉重边框挤满
      return '<rect width="640" height="380" fill="#ECE6DC"/><rect x="200" y="64" width="240" height="252" rx="12" fill="#4F4948" stroke="#2D2726" stroke-width="18"/><circle cx="320" cy="190" r="82" fill="#7D6C65"/><rect x="228" y="92" width="184" height="196" fill="none" stroke="#CBB9A0" stroke-width="10"/>';
    }
    return '<rect width="640" height="380" fill="#ECE6DC"/><rect x="200" y="64" width="240" height="252" rx="12" fill="#FAF7F1" stroke="#CEC4B5" stroke-width="2"/><polygon points="200,118 440,80 440,126 200,164" fill="#C96F5D"/><polygon points="200,224 440,180 440,222 200,266" fill="#688CA0"/><circle cx="268" cy="284" r="24" fill="#D5B060"/><circle cx="378" cy="152" r="22" fill="#6F8C78"/>';
  }

  // L13：图形心理学标志（Visual Choice）
  function renderShapeLogoCard(type, variantToken) {
    const t = String(variantToken || '').toLowerCase();
    let mode = type;
    if (t.indexOf('round') !== -1 || t.indexOf('circle') !== -1 || t.indexOf('soft') !== -1 || t.indexOf('curve') !== -1 || t.indexOf('warm') !== -1) mode = 'round';
    else if (t.indexOf('spike') !== -1 || t.indexOf('sharp') !== -1 || t.indexOf('jagged') !== -1 || t.indexOf('bolt') !== -1) mode = 'sharp';
    else if (t.indexOf('square') !== -1 || t.indexOf('block') !== -1 || t.indexOf('box') !== -1 || t.indexOf('grid') !== -1 || t.indexOf('rigid') !== -1) mode = 'square';
    else if (t.indexOf('triangle') !== -1 || t.indexOf('arrow') !== -1 || t.indexOf('peak') !== -1) mode = 'triangle';
    else if (mode === 'best') mode = 'round';
    else if (mode === 'flaw1') mode = 'sharp';
    else if (mode === 'flaw2') mode = 'square';
    else mode = 'triangle';

    let mark = '';
    if (mode === 'round') {
      mark = '<circle cx="320" cy="184" r="76" fill="#D9A791" fill-opacity="0.35"/><circle cx="294" cy="186" r="46" fill="#C98A74"/><circle cx="348" cy="186" r="46" fill="#8EA79E" fill-opacity="0.88"/><path d="M276,204 Q320,242 364,204" fill="none" stroke="#FAF8F4" stroke-width="7" stroke-linecap="round"/>';
    } else if (mode === 'sharp') {
      mark = '<polygon points="320,86 346,144 416,112 372,172 428,216 356,220 342,286 312,232 252,276 266,208 210,180 278,158" fill="#B5574E" stroke="#3B2B2C" stroke-width="3"/>';
    } else if (mode === 'square') {
      mark = '<rect x="244" y="108" width="152" height="152" fill="#5A636E"/><rect x="272" y="136" width="96" height="96" fill="#EAE5DD"/><rect x="296" y="160" width="48" height="48" fill="#5A636E"/>';
    } else {
      mark = '<polygon points="320,98 412,256 228,256" fill="#6F869B"/><polygon points="320,148 372,240 268,240" fill="#DFC397"/>';
    }
    return `<rect width="640" height="380" fill="#F1ECE4"/><rect x="148" y="42" width="344" height="296" rx="22" fill="#FAF8F4" stroke="#D8CEBF" stroke-width="2"/>${mark}`;
  }

  // L15：二十四节气海报（Visual Choice）
  function renderSolarTermCard(type) {
    if (type === 'best') {
      return [
        '<rect width="640" height="380" fill="#E6DFD5"/>',
        '<rect x="192" y="22" width="256" height="336" rx="6" fill="#F7F1E6" stroke="#C8BCAA" stroke-width="2"/>',
        '<circle cx="348" cy="128" r="46" fill="#E7D1B2"/>',
        '<path d="M192,284 Q276,220 352,262 T448,246 L448,358 L192,358 Z" fill="#8C9F95"/>',
        '<path d="M192,306 Q268,266 346,304 T448,292 L448,358 L192,358 Z" fill="#6E847C"/>',
        '<path d="M234,344 Q256,214 294,142 M268,214 Q312,188 358,176" fill="none" stroke="#4D403C" stroke-width="4" stroke-linecap="round"/>',
        '<circle cx="304" cy="134" r="6" fill="#CE8E80"/><circle cx="354" cy="172" r="5" fill="#CE8E80"/><circle cx="282" cy="164" r="4" fill="#CE8E80"/>',
        '<rect x="224" y="56" width="16" height="82" rx="3" fill="#463B38"/>',
        '<rect x="224" y="150" width="16" height="16" rx="2" fill="#B65B4E"/>'
      ].join('');
    }
    if (type === 'flaw1') {
      return '<rect width="640" height="380" fill="#E6DFD5"/><rect x="192" y="22" width="256" height="336" rx="6" fill="#FF3D47" stroke="#FFE14A" stroke-width="7"/><circle cx="268" cy="124" r="56" fill="#32D74B"/><rect x="228" y="182" width="184" height="60" fill="#FFE14A"/><polygon points="320,250 400,338 240,338" fill="#2E6BFF"/>';
    }
    if (type === 'flaw2') {
      const cells = [];
      for (let r = 0; r < 5; r += 1) {
        for (let c = 0; c < 4; c += 1) {
          cells.push(`<rect x="${212 + c * 56}" y="${48 + r * 58}" width="48" height="48" fill="#9E9790" fill-opacity="${0.4 + ((r + c) % 3) * 0.2}"/>`);
        }
      }
      return `<rect width="640" height="380" fill="#E6DFD5"/><rect x="192" y="22" width="256" height="336" rx="6" fill="#D5CEC6" stroke="#A69D93" stroke-width="2"/>${cells.join('')}`;
    }
    return '<rect width="640" height="380" fill="#E6DFD5"/><rect x="192" y="22" width="256" height="336" rx="6" fill="#F7F1E6" stroke="#C8BCAA" stroke-width="2"/><polygon points="192,24 448,140 448,188 192,72" fill="#8C6B62"/><rect x="222" y="246" width="110" height="16" fill="#5D6F7F" transform="rotate(-18 277 254)"/><circle cx="394" cy="288" r="28" fill="#A98C62"/>';
  }

  // L18：极简燕子符号（Visual Choice）
  function renderSwallowCard(type) {
    if (type === 'best') {
      return [
        '<rect width="640" height="380" fill="#F2EDE5"/>',
        '<rect x="148" y="40" width="344" height="300" rx="18" fill="#FAF8F4" stroke="#D7CEBF" stroke-width="2"/>',
        '<path d="M186,216 Q256,118 338,176 Q398,112 454,132 Q396,192 332,216 Q284,282 214,298 Q254,244 246,214 Z" fill="#3E4E5E"/>',
        '<circle cx="392" cy="148" r="4.5" fill="#FAF8F4"/>',
        '<circle cx="242" cy="108" r="18" fill="#C97260" fill-opacity="0.72"/>'
      ].join('');
    }
    if (type === 'flaw1') {
      const feathers = [];
      for (let i = 0; i < 16; i += 1) {
        feathers.push(`<line x1="${216 + i * 13}" y1="140" x2="${202 + i * 15}" y2="${220 + (i % 3) * 18}" stroke="#59504E" stroke-width="2"/>`);
      }
      return `<rect width="640" height="380" fill="#F2EDE5"/><rect x="148" y="40" width="344" height="300" rx="18" fill="#E4DDD2" stroke="#534946" stroke-width="8"/><rect x="172" y="64" width="296" height="252" fill="none" stroke="#8C7B6E" stroke-width="4" stroke-dasharray="6 4"/><ellipse cx="320" cy="190" rx="110" ry="64" fill="#9E8B7E" stroke="#3D3432" stroke-width="3"/>${feathers.join('')}<circle cx="394" cy="168" r="14" fill="#F5E6A6" stroke="#3D3432" stroke-width="2.5"/>`;
    }
    if (type === 'flaw2') {
      return '<rect width="640" height="380" fill="#F2EDE5"/><rect x="148" y="40" width="344" height="300" rx="18" fill="#FAF8F4" stroke="#D7CEBF" stroke-width="2"/><rect x="248" y="156" width="144" height="68" fill="#5D6B78"/><polygon points="248,156 196,112 248,190" fill="#5D6B78"/><polygon points="392,156 446,112 392,190" fill="#5D6B78"/><rect x="296" y="224" width="48" height="44" fill="#5D6B78"/>';
    }
    return '<rect width="640" height="380" fill="#F2EDE5"/><rect x="148" y="40" width="344" height="300" rx="18" fill="#FAF8F4" stroke="#D7CEBF" stroke-width="2"/><path d="M180,96 Q300,290 460,110 M190,280 Q320,90 450,270 M220,180 Q340,290 440,160" fill="none" stroke="#ABA093" stroke-width="3"/><circle cx="436" cy="280" r="10" fill="#465666"/>';
  }

  // L12：回廊视线引导线（Visual Choice）
  function renderCorridorCard(type, variantToken) {
    const v = String(variantToken || '').toLowerCase();
    let mode = type;
    if (v.indexOf('converg') !== -1 || v.indexOf('path') !== -1) mode = 'best';
    else if (v.indexOf('block') !== -1 || v.indexOf('wall') !== -1) mode = 'wall';
    else if (v.indexOf('tilt') !== -1 || v.indexOf('horizon') !== -1) mode = 'tilt';
    else if (v.indexOf('chaotic') !== -1 || v.indexOf('pole') !== -1) mode = 'poles';

    if (mode === 'best') {
      return [
        '<rect width="640" height="380" fill="#E3DDD3"/>',
        '<polygon points="0,0 246,158 246,246 0,380" fill="#C9BEB0"/>',
        '<polygon points="640,0 394,158 394,246 640,380" fill="#C9BEB0"/>',
        '<rect x="246" y="158" width="148" height="88" fill="#EBD7B8"/>',
        '<polygon points="108,380 282,246 358,246 532,380" fill="#6D857E"/>',
        '<line x1="108" y1="380" x2="320" y2="202" stroke="#FAF8F4" stroke-width="3" stroke-dasharray="10 7"/>',
        '<line x1="532" y1="380" x2="320" y2="202" stroke="#FAF8F4" stroke-width="3" stroke-dasharray="10 7"/>',
        '<circle cx="320" cy="202" r="24" fill="#B27D70" stroke="#FAF8F4" stroke-width="3"/>'
      ].join('');
    }
    if (mode === 'wall') {
      return [
        '<rect width="640" height="380" fill="#E3DDD3"/>',
        '<rect x="82" y="42" width="476" height="296" rx="6" fill="#9E928A" stroke="#6E635C" stroke-width="6"/>',
        '<line x1="82" y1="140" x2="558" y2="140" stroke="#7A6F67" stroke-width="3"/>',
        '<line x1="82" y1="238" x2="558" y2="238" stroke="#7A6F67" stroke-width="3"/>',
        '<rect x="280" y="176" width="80" height="44" rx="8" fill="#5D534D"/>'
      ].join('');
    }
    if (mode === 'tilt') {
      return [
        '<rect width="640" height="380" fill="#E3DDD3"/>',
        '<g transform="rotate(-18 320 190)">',
        '<rect x="-60" y="180" width="760" height="220" fill="#8C9799"/>',
        '<polygon points="100,380 286,180 354,180 540,380" fill="#B27D70"/>',
        '<line x1="-40" y1="180" x2="680" y2="180" stroke="#FAF8F4" stroke-width="4" stroke-dasharray="8 6"/>',
        '</g>'
      ].join('');
    }
    return [
      '<rect width="640" height="380" fill="#E3DDD3"/>',
      '<rect x="0" y="254" width="640" height="126" fill="#C7BEB1"/>',
      '<rect x="116" y="34" width="22" height="316" fill="#5D5558"/>',
      '<rect x="228" y="18" width="26" height="332" fill="#756482" transform="rotate(6 241 184)"/>',
      '<rect x="366" y="28" width="28" height="322" fill="#5D5558" transform="rotate(-5 380 189)"/>',
      '<rect x="492" y="42" width="24" height="308" fill="#8C6B62"/>',
      '<line x1="80" y1="112" x2="560" y2="210" stroke="#A36363" stroke-width="5"/>',
      '<line x1="90" y1="264" x2="560" y2="96" stroke="#697D91" stroke-width="5"/>'
    ].join('');
  }

  // 通用 Visual Choice 渲染入口（支持单张缩略图与主画布 2×2 预览）
  function renderVisualChoicePreset(presetName, level, attempt, options, idPfx) {
    const cards = (level && level.mechanicConfig && level.mechanicConfig.cards) || [];
    const ruleSet = [
      { type: 'best', keys: ['best', 'good', 'clean', 'hierarchy', 'three', 'whitespace', 'minimal', 'calm', 'balance', 'harmon', 'zen', 'poetic', 'clear', 'ordered', 'soft', 'round', 'converg', 'essence'] },
      { type: 'flaw1', keys: ['flat', 'rainbow', 'crowded', 'many', 'dense', 'complex', 'detailed', 'sharp', 'spike', 'loud', 'same', 'clutter', 'busy', 'block', 'over_detailed', 'noisy'] },
      { type: 'flaw2', keys: ['chaos', 'dull', 'mono', 'gray', 'heavy', 'rigid', 'square', 'box', 'stiff', 'dark', 'muddy', 'grid', 'tiny', 'iron', 'dot'] },
      { type: 'flaw3', keys: ['scatter', 'skew', 'split', 'clash', 'neon', 'messy', 'tilt', 'arrow', 'triangle', 'broken', 'corner', 'chaotic'] }
    ];

    const renderSingleByType = function (type, variantToken) {
      if (presetName === 'community_poster_hierarchy') return renderPosterCard(type, idPfx);
      if (presetName === 'outfit_three_colors') return renderOutfitCard(type);
      if (presetName === 'tea_box_whitespace') return renderTeaBoxCard(type);
      if (presetName === 'shape_psychology_logos') return renderShapeLogoCard(type, variantToken);
      if (presetName === 'solar_term_poster') return renderSolarTermCard(type);
      if (presetName === 'corridor_leading_lines') return renderCorridorCard(type, variantToken);
      if (presetName === 'minimal_swallow_symbol') {
        const vt = String(variantToken || '').toLowerCase();
        if (vt.indexOf('essence') !== -1) return renderSwallowCard('best');
        if (vt.indexOf('feather') !== -1 || vt.indexOf('detailed') !== -1) return renderSwallowCard('flaw1');
        if (vt.indexOf('dot') !== -1) return renderSwallowCard('flaw2');
        return renderSwallowCard('flaw3');
      }
      return renderSwallowCard(type);
    };

    const chosen = getSelectedCard(level, attempt, options);
    if (chosen) {
      const arch = resolveCardArchetype(chosen.card, chosen.index, cards.length, ruleSet);
      const body = renderSingleByType(arch, chosen.card.visualVariant);
      const badge = (!options || !options.isThumbnail) && chosen.card.title
        ? pillBadge(20, 18, chosen.card.title, 'rgba(54,49,56,0.78)', '#FAF8F4', { anchor: 'left', fontSize: 13, height: 26 })
        : '';
      return svgShell(body + badge, chosen.card.title || presetName, Boolean(options && options.isThumbnail));
    }

    // 未选中时主画布渲染精致 2×2 预览
    const tiles = [];
    const positions = [[22, 16], [330, 16], [22, 198], [330, 198]];
    for (let i = 0; i < Math.min(4, cards.length); i += 1) {
      const c = cards[i];
      const arch = resolveCardArchetype(c, i, cards.length, ruleSet);
      const inner = renderSingleByType(arch, c.visualVariant);
      const pos = positions[i];
      tiles.push(`<g transform="translate(${pos[0]} ${pos[1]}) scale(0.45 0.44)">${inner}</g>`);
      tiles.push(`<rect x="${pos[0]}" y="${pos[1]}" width="288" height="167" rx="10" fill="none" stroke="#CBBFAE" stroke-width="2"/>`);
      tiles.push(pillBadge(pos[0] + 12, pos[1] + 12, `${i + 1} ${c.title}`, 'rgba(54,49,56,0.76)', '#FAF8F4', { anchor: 'left', fontSize: 11.5, height: 22, padX: 9 }));
    }
    return svgShell(`<rect width="640" height="380" fill="#EAE3D8"/>${tiles.join('')}`, '四选一对比预览', false);
  }

  // L5：书桌角落整理（Makeover Workshop）
  function renderDeskCornerOrder(level, attempt, options, idPfx) {
    const compare = isCompareOriginal(attempt, options);
    const cableSt = resolveAspectState(findAspect(level, 0, ['cable', 'wire', '线']), attempt, compare, [
      { state: 'bad', keys: ['tangle', 'mess', '乱', '缠'] },
      { state: 'mid', keys: ['half', 'clip', '捆', '绑'] },
      { state: 'best', keys: ['hide', 'tray', 'neat', '槽', '藏', '整'] }
    ]);
    const bookSt = resolveAspectState(findAspect(level, 1, ['book', 'shelf', '书']), attempt, compare, [
      { state: 'bad', keys: ['pile', 'mess', '乱', '堆', '倒'] },
      { state: 'mid', keys: ['flat', 'stack', '平', '叠'] },
      { state: 'best', keys: ['row', 'stand', 'end', '立', '齐', '挡'] }
    ]);
    const clutterSt = resolveAspectState(findAspect(level, 2, ['clutter', 'item', 'desk', '杂', '物', '绿', '灯']), attempt, compare, [
      { state: 'bad', keys: ['mess', 'full', '乱', '满', '多'] },
      { state: 'mid', keys: ['move', 'half', '挪', '半'] },
      { state: 'best', keys: ['tray', 'clear', 'plant', 'minimal', '净', '空', '植', '托'] }
    ]);

    const cables = cableSt === 'bad'
      ? '<path d="M188,210 C150,256 264,274 226,320 C196,356 340,340 318,300 C298,266 436,282 406,336" fill="none" stroke="#453C3B" stroke-width="4.5"/><path d="M402,216 C432,272 284,264 364,344" fill="none" stroke="#6E5D5B" stroke-width="3.5"/>'
      : (cableSt === 'mid'
        ? '<path d="M294,218 L294,306 Q294,322 316,322 L386,322" fill="none" stroke="#534946" stroke-width="5"/><circle cx="294" cy="264" r="6" fill="#B27D70"/>'
        : '<rect x="256" y="256" width="128" height="14" rx="7" fill="#D5CBBC" stroke="#ABA090" stroke-width="1.2"/>');

    const books = bookSt === 'bad'
      ? '<g transform="translate(88 184)"><rect x="0" y="48" width="84" height="16" rx="2" fill="#9E7369" transform="rotate(-8 42 56)"/><rect x="12" y="30" width="76" height="16" rx="2" fill="#6D857E" transform="rotate(11 50 38)"/><rect x="-8" y="14" width="68" height="16" rx="2" fill="#B69B74" transform="rotate(-14 26 22)"/></g>'
      : (bookSt === 'mid'
        ? '<g transform="translate(92 190)"><rect x="0" y="44" width="78" height="18" rx="2" fill="#9E7369"/><rect x="4" y="26" width="72" height="18" rx="2" fill="#6D857E"/><rect x="10" y="8" width="60" height="18" rx="2" fill="#B69B74"/></g>'
        : '<g transform="translate(92 178)"><rect x="0" y="12" width="16" height="62" rx="2" fill="#756482"/><rect x="18" y="4" width="18" height="70" rx="2" fill="#6D857E"/><rect x="38" y="16" width="16" height="58" rx="2" fill="#B69B74"/><rect x="56" y="8" width="16" height="66" rx="2" fill="#9E7369"/><rect x="74" y="28" width="8" height="46" rx="2" fill="#5E5654"/></g>');

    const clutter = clutterSt === 'bad'
      ? '<g><rect x="454" y="220" width="26" height="32" rx="4" fill="#CE7366"/><rect x="492" y="226" width="38" height="24" rx="3" fill="#E3C167" transform="rotate(12 511 238)"/><circle cx="546" cy="238" r="14" fill="#6888A8"/><rect x="412" y="230" width="30" height="22" rx="2" fill="#D5A697" transform="rotate(-15 427 241)"/></g>'
      : (clutterSt === 'mid'
        ? '<g><rect x="476" y="224" width="26" height="28" rx="4" fill="#8C9FA6"/><circle cx="524" cy="240" r="11" fill="#C9A286"/></g>'
        : '<g><rect x="470" y="236" width="82" height="16" rx="6" fill="#E8DFD2" stroke="#C4B9A8" stroke-width="1.3"/><rect x="484" y="206" width="24" height="32" rx="5" fill="#FAF6EE" stroke="#BEB3A4" stroke-width="1.2"/><path d="M532,236 L532,208 M532,216 Q518,204 514,194 M532,210 Q546,198 552,190" fill="none" stroke="#6D857E" stroke-width="4" stroke-linecap="round"/></g>');

    const badge = compare ? pillBadge(20, 18, '原貌对比', '#7D5C54', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }) : '';
    const inner = [
      `<rect width="640" height="380" fill="#ECE5DA"/>`,
      `<rect x="64" y="34" width="512" height="156" rx="10" fill="#F8F4ED" stroke="#DDD4C6" stroke-width="2"/>`,
      `<rect x="186" y="54" width="268" height="12" rx="3" fill="#DED4C4"/>`,
      // 显示器
      `<rect x="216" y="102" width="208" height="120" rx="10" fill="#474149" stroke="#C8BFAE" stroke-width="3"/>`,
      `<rect x="228" y="114" width="184" height="96" rx="4" fill="#D5DEE3"/>`,
      `<rect x="304" y="222" width="32" height="24" fill="#C4BBAE"/>`,
      `<rect x="278" y="244" width="84" height="8" rx="4" fill="#B5AB9D"/>`,
      // 书桌台面与桌腿
      `<rect x="48" y="250" width="544" height="24" rx="6" fill="#C7AE8F" stroke="#9C8365" stroke-width="1.5"/>`,
      `<rect x="76" y="274" width="22" height="106" fill="#B09677"/>`,
      `<rect x="542" y="274" width="22" height="106" fill="#B09677"/>`,
      // 台灯
      `<path d="M168,250 L168,148 L216,120" fill="none" stroke="#5E5652" stroke-width="5" stroke-linecap="round"/>`,
      `<polygon points="200,126 232,106 244,126 212,140" fill="#D8B67A"/>`,
      `<rect x="190" y="242" width="260" height="8" rx="4" fill="#8C9E95" fill-opacity="0.6"/>`,
      books,
      clutter,
      cables,
      badge
    ].join('');
    return svgShell(inner, '书桌角落整理改造画布', Boolean(options && options.isThumbnail));
  }

  // L6：客厅 60-30-10 配色（Color Tuner）
  function renderLivingRoom603010(level, attempt, options) {
    const controls = (level && level.mechanicConfig && level.mechanicConfig.controls) || [];
    const vals = (attempt && attempt.values) || {};
    const mainVal = vals.mainShare !== undefined ? Number(vals.mainShare) : (controls[0] ? controls[0].initial : 34);
    const subVal = vals.subShare !== undefined ? Number(vals.subShare) : (controls[1] ? controls[1].initial : 42);
    const accVivid = vals.accentVivid !== undefined ? Number(vals.accentVivid) : (controls[2] ? controls[2].initial : 25);

    const sumMainSub = Math.max(1, mainVal + subVal);
    const rawAcc = Math.max(6, 100 - mainVal - subVal);
    const norm = sumMainSub + rawAcc;
    const mainPct = Math.round((mainVal / norm) * 100);
    const subPct = Math.round((subVal / norm) * 100);
    const accPct = Math.max(4, 100 - mainPct - subPct);

    const mainRatio = clamp((mainVal - 25) / 55, 0, 1);
    const subRatio = clamp((subVal - 10) / 45, 0, 1);
    const vividRatio = clamp((accVivid - 15) / 80, 0, 1);

    const wallCol = lerpHex('#DDD3C4', '#F5F1EB', mainRatio);
    const rugCol = lerpHex('#E4DCCF', '#C7BBAE', subRatio * 0.65);
    const sofaCol = hslToHex(196, 20 + subRatio * 28, 48 - subRatio * 8);
    const sofaShade = hslToHex(196, 20 + subRatio * 28, 36 - subRatio * 7);
    const accentCol = hslToHex(16, 16 + vividRatio * 72, 58 - vividRatio * 6);
    const sofaWidth = Math.round(290 + subRatio * 140);
    const sofaX = Math.round((640 - sofaWidth) / 2);

    const barW = 240;
    const mW = Math.round((mainPct / 100) * barW);
    const sW = Math.round((subPct / 100) * barW);
    const aW = Math.max(12, barW - mW - sW);

    const statusOk = mainVal >= 52 && mainVal <= 68 && subVal >= 24 && subVal <= 36 && accVivid >= 60 && accVivid <= 90;
    const statusText = statusOk ? '黄金比例 60·30·10' : `主${mainVal}% · 辅${subVal}% · 艳${accVivid}%`;

    const inner = [
      `<rect width="640" height="278" fill="${wallCol}"/>`,
      `<rect x="0" y="278" width="640" height="102" fill="#C9B497"/>`,
      `<polygon points="${96 - Math.round(subRatio * 24)},356 ${146 - Math.round(subRatio * 16)},288 ${494 + Math.round(subRatio * 16)},288 ${544 + Math.round(subRatio * 24)},356" fill="${rugCol}" stroke="#B3A593" stroke-width="1.2"/>`,
      // 装饰画
      `<rect x="236" y="54" width="168" height="104" rx="4" fill="#FAF7F1" stroke="#B6A897" stroke-width="4"/>`,
      `<circle cx="304" cy="108" r="${Math.round(18 + vividRatio * 12)}" fill="${accentCol}" fill-opacity="0.9"/>`,
      `<path d="M254,142 Q320,96 386,138 L386,144 L254,144 Z" fill="${sofaCol}" fill-opacity="0.72"/>`,
      // 沙发（随辅色占比变化宽幅与深度）
      `<rect x="${sofaX}" y="182" width="${sofaWidth}" height="90" rx="18" fill="${sofaShade}"/>`,
      `<rect x="${sofaX - 18}" y="218" width="32" height="68" rx="12" fill="${sofaShade}"/>`,
      `<rect x="${sofaX + sofaWidth - 14}" y="218" width="32" height="68" rx="12" fill="${sofaShade}"/>`,
      `<rect x="${sofaX + 12}" y="226" width="${Math.round((sofaWidth - 32) / 2)}" height="58" rx="10" fill="${sofaCol}"/>`,
      `<rect x="${sofaX + 20 + Math.round((sofaWidth - 32) / 2)}" y="226" width="${Math.round((sofaWidth - 32) / 2)}" height="58" rx="10" fill="${sofaCol}"/>`,
      `<rect x="${sofaX + 24}" y="198" width="46" height="42" rx="10" fill="${accentCol}" transform="rotate(-6 ${sofaX + 47} 219)"/>`,
      `<rect x="${sofaX + sofaWidth - 68}" y="200" width="44" height="40" rx="10" fill="${lerpHex('#D8C29D', accentCol, vividRatio)}" transform="rotate(8 ${sofaX + sofaWidth - 46} 220)"/>`,
      // 极简茶几与花瓶
      `<rect x="246" y="304" width="148" height="14" rx="6" fill="#FAF6EE" stroke="#BEB3A4" stroke-width="1.4"/>`,
      `<rect x="266" y="318" width="10" height="24" fill="#7C6451"/><rect x="364" y="318" width="10" height="24" fill="#7C6451"/>`,
      `<ellipse cx="320" cy="292" rx="14" ry="18" fill="${accentCol}"/>`,
      `<path d="M320,274 L314,254 M320,274 L328,256" stroke="#6D857E" stroke-width="3" stroke-linecap="round"/>`,
      // 比例尺与实时状态胶囊
      `<g transform="translate(380 18)"><rect x="0" y="0" width="${barW + 8}" height="22" rx="11" fill="#FAF8F4" stroke="#B9AE9F" stroke-width="1.2"/>`,
      `<rect x="4" y="4" width="${mW}" height="14" rx="7" fill="${wallCol}" stroke="#C9BFA9" stroke-width="0.6"/>`,
      `<rect x="${4 + mW}" y="4" width="${sW}" height="14" fill="${sofaCol}"/>`,
      `<rect x="${4 + mW + sW}" y="4" width="${aW}" height="14" rx="7" fill="${accentCol}"/></g>`,
      pillBadge(20, 18, statusText, statusOk ? '#4E665F' : '#53455F', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 })
    ].join('');
    return svgShell(inner, '客厅 60-30-10 配色实验', Boolean(options && options.isThumbnail));
  }

  // L3：社区市集海报信息层级（Makeover Workshop）
  function renderCommunityPosterMakeover(level, attempt, options) {
    const compare = isCompareOriginal(attempt, options);
    const scaleSt = resolveAspectState(findAspect(level, 0, ['title', 'scale', '字号', '层级']), attempt, compare, [
      { state: 'best', keys: ['clear', 'hierarchy', '大', '清晰', '主次'] },
      { state: 'mid', keys: ['chaotic', 'font', '乱', '花'] },
      { state: 'bad', keys: ['flat', 'same', '一样', '平'] }
    ]);
    const groupSt = resolveAspectState(findAspect(level, 1, ['group', 'info', '分组']), attempt, compare, [
      { state: 'best', keys: ['grouped', 'card', '分', '卡'] },
      { state: 'mid', keys: ['random', 'scatter', '散', '飘'] },
      { state: 'bad', keys: ['wall', 'text', '挤', '堆'] }
    ]);
    const accentSt = resolveAspectState(findAspect(level, 2, ['accent', 'highlight', '重点', '色']), attempt, compare, [
      { state: 'best', keys: ['single', 'focal', '单', '焦', '一'] },
      { state: 'mid', keys: ['no', 'contrast', '无', '淡', '没'] },
      { state: 'bad', keys: ['all', 'red', '全', '红'] }
    ]);

    const titleFill = accentSt === 'bad' ? '#B94A48' : (accentSt === 'mid' ? '#7D757E' : '#363138');
    const tagFill = accentSt === 'best' ? '#B27D70' : (accentSt === 'bad' ? '#B94A48' : '#8D8590');
    const textFill = accentSt === 'bad' ? '#B94A48' : '#68606B';
    const cardBg = groupSt === 'best' ? '#EFEAE2' : 'transparent';

    const titleMarkup = scaleSt === 'best'
      ? `<text x="320" y="102" text-anchor="middle" font-size="30" font-weight="700" fill="${titleFill}">周末手作市集</text><text x="320" y="128" text-anchor="middle" font-size="13" fill="#68606B">老街广场 · 免费入场</text>`
      : (scaleSt === 'mid'
        ? `<text x="278" y="96" font-size="21" font-style="italic" fill="${titleFill}" transform="rotate(-6 278 96)">周末</text><text x="336" y="108" font-size="25" fill="${tagFill}" transform="rotate(8 336 108)">手作市集</text>`
        : `<text x="320" y="94" text-anchor="middle" font-size="14" fill="${titleFill}">周末手作市集 老街广场 免费入场</text>`);

    let infoMarkup = '';
    if (groupSt === 'best') {
      infoMarkup = [
        `<rect x="210" y="160" width="220" height="58" rx="10" fill="${cardBg}" stroke="#CFC6B8" stroke-width="1.2"/>`,
        `<text x="320" y="185" text-anchor="middle" font-size="14" font-weight="700" fill="#363138">时间：周六 14:00-18:00</text>`,
        `<text x="320" y="206" text-anchor="middle" font-size="12.5" fill="${textFill}">地点：北门草坪与廊下</text>`,
        `<rect x="210" y="232" width="220" height="56" rx="10" fill="${cardBg}" stroke="#CFC6B8" stroke-width="1.2"/>`,
        `<text x="320" y="256" text-anchor="middle" font-size="13" fill="${textFill}">陶艺 · 织染 · 植物明信片</text>`,
        `<text x="320" y="276" text-anchor="middle" font-size="12" fill="${textFill}">带一只环保袋领小贴纸</text>`
      ].join('');
    } else if (groupSt === 'mid') {
      infoMarkup = [
        `<text x="220" y="184" font-size="13" fill="${textFill}" transform="rotate(-8 220 184)">周六下午</text>`,
        `<text x="330" y="216" font-size="13" fill="${textFill}" transform="rotate(7 330 216)">北门草坪</text>`,
        `<text x="234" y="266" font-size="13" fill="${textFill}" transform="rotate(5 234 266)">陶艺和织染</text>`,
        `<text x="324" y="294" font-size="12" fill="${textFill}" transform="rotate(-6 324 294)">环保袋领贴纸</text>`
      ].join('');
    } else {
      infoMarkup = [
        `<text x="206" y="166" font-size="13" fill="${textFill}">周六下午两点到六点北门草坪</text>`,
        `<text x="206" y="186" font-size="13" fill="${textFill}">陶艺织染植物明信片免费体验</text>`,
        `<text x="206" y="206" font-size="13" fill="${textFill}">自带环保袋现场可领手绘贴纸</text>`,
        `<text x="206" y="226" font-size="13" fill="${textFill}">欢迎邻里带小朋友一起来逛逛</text>`,
        `<text x="206" y="246" font-size="13" fill="${textFill}">无需预约直接入场记得穿平底鞋</text>`
      ].join('');
    }

    const ctaMarkup = accentSt === 'best'
      ? `<rect x="248" y="306" width="144" height="32" rx="16" fill="${tagFill}"/><text x="320" y="327" text-anchor="middle" font-size="13" font-weight="700" fill="#FAF8F4">周六见 · 免费</text>`
      : `<rect x="248" y="306" width="144" height="32" rx="16" fill="${accentSt === 'bad' ? '#B94A48' : '#E2DCD2'}"/><text x="320" y="327" text-anchor="middle" font-size="13" fill="${accentSt === 'bad' ? '#FFF8F4' : '#7D757E'}">周六见 · 免费</text>`;

    const badge = compare ? pillBadge(20, 18, '原貌对比', '#7D5C54', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }) : '';
    const inner = [
      '<rect width="640" height="380" fill="#E6DFD4"/>',
      '<rect x="184" y="20" width="272" height="340" rx="12" fill="#FAF8F4" stroke="#C8BEAF" stroke-width="2"/>',
      `<rect x="210" y="42" width="84" height="20" rx="10" fill="${tagFill}" fill-opacity="0.2"/><text x="252" y="56" text-anchor="middle" font-size="11" font-weight="600" fill="${tagFill}">社区活动</text>`,
      titleMarkup,
      infoMarkup,
      ctaMarkup,
      badge
    ].join('');
    return svgShell(inner, '社区市集海报改造画布', Boolean(options && options.isThumbnail));
  }

  // L15：秋分节气意境卡（Makeover Workshop）
  function renderSolarTermMakeover(level, attempt, options) {
    const compare = isCompareOriginal(attempt, options);
    const palSt = resolveAspectState(findAspect(level, 0, ['palette', 'mood', '色', '调']), attempt, compare, [
      { state: 'best', keys: ['autumn', 'ochre', 'ink', '秋', '墨', '赭', '雅'] },
      { state: 'mid', keys: ['muddy', 'black', '暗', '黑', '沉'] },
      { state: 'bad', keys: ['cyber', 'neon', '艳', '霓虹', '荧光'] }
    ]);
    const rhySt = resolveAspectState(findAspect(level, 1, ['vertical', 'rhythm', '留白', '排', '韵']), attempt, compare, [
      { state: 'best', keys: ['airy', 'flow', '舒展', '竖', '呼'] },
      { state: 'mid', keys: ['random', 'diagonal', '斜', '乱'] },
      { state: 'bad', keys: ['squeezed', 'center', '挤', '堆'] }
    ]);
    const sealSt = resolveAspectState(findAspect(level, 2, ['seal', 'focal', '印', '章']), attempt, compare, [
      { state: 'best', keys: ['vermilion', 'balance', '朱', '小', '巧'] },
      { state: 'mid', keys: ['missing', 'no', '无', '没', '缺'] },
      { state: 'bad', keys: ['giant', 'big', '大', '巨'] }
    ]);

    const cardBg = palSt === 'best' ? '#F6EFE2' : (palSt === 'mid' ? '#58514C' : '#351D5C');
    const moonCol = palSt === 'best' ? '#E4C79C' : (palSt === 'mid' ? '#8C8175' : '#FF2FA8');
    const hill1 = palSt === 'best' ? '#8F9C8F' : (palSt === 'mid' ? '#3B3632' : '#00E5D1');
    const hill2 = palSt === 'best' ? '#6D7E73' : (palSt === 'mid' ? '#2A2624' : '#3F6BFF');
    const inkCol = palSt === 'best' ? '#3C3330' : '#F4EEF6';

    let textMarkup = '';
    if (rhySt === 'best') {
      textMarkup = `<text x="236" y="88" font-size="24" font-weight="700" fill="${inkCol}">秋</text><text x="236" y="118" font-size="24" font-weight="700" fill="${inkCol}">分</text><text x="236" y="148" font-size="11.5" fill="${inkCol}" fill-opacity="0.72">昼</text><text x="236" y="164" font-size="11.5" fill="${inkCol}" fill-opacity="0.72">夜</text><text x="236" y="180" font-size="11.5" fill="${inkCol}" fill-opacity="0.72">均</text>`;
    } else if (rhySt === 'mid') {
      textMarkup = `<text x="220" y="120" font-size="22" font-weight="700" fill="${inkCol}" transform="rotate(-16 220 120)">秋分昼夜均</text>`;
    } else {
      textMarkup = `<text x="320" y="176" text-anchor="middle" font-size="26" font-weight="700" fill="${inkCol}">秋分秋分秋分</text><text x="320" y="206" text-anchor="middle" font-size="18" fill="${inkCol}">昼夜平分大促销</text>`;
    }

    let sealMarkup = '';
    if (sealSt === 'best') {
      sealMarkup = '<rect x="234" y="198" width="22" height="22" rx="3" fill="#B2594E"/><text x="245" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#FAF4EA">秋</text>';
    } else if (sealSt === 'bad') {
      sealMarkup = '<rect x="256" y="70" width="128" height="128" rx="8" fill="#B94138" fill-opacity="0.86"/><text x="320" y="148" text-anchor="middle" font-size="60" font-weight="700" fill="#FAF4EA">秋</text>';
    }

    const badge = compare ? pillBadge(20, 18, '原貌对比', '#7D5C54', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }) : '';
    const inner = [
      '<rect width="640" height="380" fill="#E6DFD5"/>',
      `<rect x="192" y="20" width="256" height="340" rx="8" fill="${cardBg}" stroke="#C8BCAA" stroke-width="2"/>`,
      `<circle cx="352" cy="118" r="46" fill="${moonCol}"/>`,
      `<path d="M192,282 Q278,220 356,262 T448,244 L448,360 L192,360 Z" fill="${hill1}"/>`,
      `<path d="M192,306 Q268,266 346,304 T448,290 L448,360 L192,360 Z" fill="${hill2}"/>`,
      `<path d="M276,348 Q288,248 318,186 M298,256 Q336,232 372,218" fill="none" stroke="${inkCol}" stroke-width="3" stroke-linecap="round"/>`,
      textMarkup,
      sealMarkup,
      badge
    ].join('');
    return svgShell(inner, '秋分节气意境卡改造画布', Boolean(options && options.isThumbnail));
  }

  // L7：视觉重心平衡（Composition Frame）
  function renderTreeBalanceScale(level, attempt, options, idPfx) {
    const spots = (level && level.mechanicConfig && level.mechanicConfig.spots) || [];
    const active = spots.find(function (s) { return s.id === (attempt && attempt.selectedSpotId); }) || spots[0] || { xPercent: 50, yPercent: 50, isCorrect: false };
    const ox = (clamp(active.xPercent, 10, 90) / 100) * SVG_W;
    const oy = (clamp(active.yPercent, 18, 86) / 100) * SVG_H;
    const tilt = active.isCorrect ? 0 : (ox < 320 ? -9 : (oy < 160 ? -5 : 4));

    const inner = [
      `<defs><linearGradient id="${idPfx}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#CFDADF"/><stop offset="100%" stop-color="#EFE9DF"/></linearGradient></defs>`,
      `<rect width="640" height="380" fill="url(#${idPfx}-sky)"/>`,
      '<path d="M0,264 Q180,214 360,256 T640,240 L640,380 L0,380 Z" fill="#B5C3BB" fill-opacity="0.55"/>',
      '<rect x="0" y="294" width="640" height="86" fill="#D5CCB9"/>',
      '<ellipse cx="420" cy="332" rx="146" ry="20" fill="#A9BDC7" fill-opacity="0.6"/>',
      // 左侧厚重大树（主要视觉重量）
      '<rect x="136" y="182" width="28" height="122" rx="6" fill="#6F574A"/>',
      '<circle cx="150" cy="144" r="68" fill="#617C73"/><circle cx="110" cy="172" r="42" fill="#779186"/><circle cx="192" cy="174" r="44" fill="#516B62"/>',
      // 可移动平衡主体（朱砖凉亭/灯塔石）
      `<g transform="translate(${fmt(ox)} ${fmt(oy)})">`,
      '<ellipse cx="0" cy="26" rx="26" ry="7" fill="#3D3439" fill-opacity="0.22"/>',
      '<path d="M-24,-6 L0,-24 L24,-6 Z" fill="#8C594F" stroke="#FAF8F4" stroke-width="1.4"/>',
      '<rect x="-18" y="-6" width="36" height="28" rx="4" fill="#B56E5D" stroke="#FAF8F4" stroke-width="1.4"/>',
      '<circle cx="0" cy="8" r="6" fill="#F2D7A0"/>',
      '</g>',
      // 底部极简天平示意条
      `<g transform="translate(320 356) rotate(${tilt})"><line x1="-110" y1="0" x2="110" y2="0" stroke="#53494A" stroke-width="3.5" stroke-linecap="round"/><circle cx="-110" cy="0" r="6" fill="#617C73"/><circle cx="110" cy="0" r="6" fill="#B56E5D"/></g>`,
      '<polygon points="320,356 310,374 330,374" fill="#53494A"/>',
      renderSpotLayer(level, attempt, options, PALETTE.goldBright)
    ].join('');
    return svgShell(inner, '大树视觉平衡构图', Boolean(options && options.isThumbnail));
  }

  // L9：餐盘三角构图（Composition Frame）
  function renderDishTrianglePlating(level, attempt, options) {
    const spots = (level && level.mechanicConfig && level.mechanicConfig.spots) || [];
    const active = spots.find(function (s) { return s.id === (attempt && attempt.selectedSpotId); }) || spots[0] || { xPercent: 50, yPercent: 50 };
    const cx = (clamp(active.xPercent, 14, 86) / 100) * SVG_W;
    const cy = (clamp(active.yPercent, 16, 84) / 100) * SVG_H;
    const showHints = resolveHintVisible(options);

    const triGuide = (showHints || active.isCorrect)
      ? `<polygon points="274,154 374,232 ${fmt(cx)},${fmt(cy)}" fill="none" stroke="${active.isCorrect ? '#6D857E' : '#B69B74'}" stroke-width="2" stroke-dasharray="6 4"/>`
      : '';

    const inner = [
      '<rect width="640" height="380" fill="#CEB99D"/>',
      '<rect x="78" y="28" width="484" height="324" rx="18" fill="#E8DFD2" stroke="#C5B6A2" stroke-width="2"/>',
      // 俯视餐具
      '<rect x="116" y="106" width="12" height="168" rx="6" fill="#B8B1A7"/>',
      '<rect x="512" y="106" width="12" height="168" rx="6" fill="#B8B1A7"/>',
      // 大白瓷圆盘
      '<circle cx="320" cy="190" r="144" fill="#FAF7F1" stroke="#D5CBBB" stroke-width="3"/>',
      '<circle cx="320" cy="190" r="112" fill="none" stroke="#E6DDD0" stroke-width="2"/>',
      triGuide,
      // 固定食材 1（烤鱼/煎排主菜）
      '<ellipse cx="274" cy="154" rx="46" ry="26" transform="rotate(-14 274 154)" fill="#A97458" stroke="#7E523D" stroke-width="1.6"/>',
      '<line x1="246" y1="150" x2="298" y2="142" stroke="#DFC0A0" stroke-width="2.6" stroke-linecap="round"/>',
      // 固定食材 2（嫩绿配菜）
      '<circle cx="372" cy="232" r="24" fill="#6F8C76"/><circle cx="394" cy="218" r="16" fill="#89A48D"/>',
      // 移动食材 3（暖红番茄/柑橘点睛）
      `<g transform="translate(${fmt(cx)} ${fmt(cy)})"><circle cx="0" cy="0" r="18" fill="#C96A57" stroke="#FAF7F1" stroke-width="2"/><circle cx="-5" cy="-5" r="4" fill="#E69E8E"/></g>`,
      renderSpotLayer(level, attempt, options, PALETTE.goldBright)
    ].join('');
    return svgShell(inner, '餐盘三角构图摆盘', Boolean(options && options.isThumbnail));
  }

  // L10：极简汇报 PPT 改版（Makeover Workshop）
  function renderCleanSlideRedesign(level, attempt, options) {
    const compare = isCompareOriginal(attempt, options);
    const textSt = resolveAspectState(findAspect(level, 0, ['text', 'density', 'copy', '字', '文', '容']), attempt, compare, [
      { state: 'bad', keys: ['wall', 'full', 'dense', '满', '堆', '长'] },
      { state: 'mid', keys: ['half', 'some', '中', '删'] },
      { state: 'best', keys: ['short', 'key', 'bullet', '精', '短', '少', '提'] }
    ]);
    const chartSt = resolveAspectState(findAspect(level, 1, ['chart', 'visual', 'data', '图', '表']), attempt, compare, [
      { state: 'bad', keys: ['mess', 'rainbow', '3d', '花', '乱', '炫'] },
      { state: 'mid', keys: ['plain', 'raw', '灰', '平'] },
      { state: 'best', keys: ['focus', 'clean', 'bar', '突', '清', '柱', '重'] }
    ]);
    const bgSt = resolveAspectState(findAspect(level, 2, ['bg', 'back', 'layout', '底', '背', '版']), attempt, compare, [
      { state: 'bad', keys: ['busy', 'loud', 'neon', '花', '暗', '乱'] },
      { state: 'mid', keys: ['plain', 'cold', '素', '冷'] },
      { state: 'best', keys: ['clean', 'grid', 'warm', '白', '齐', '留', '净'] }
    ]);

    const slideBg = bgSt === 'best' ? '#FAF8F4' : (bgSt === 'mid' ? '#E4E8EC' : '#4E396E');
    const titleCol = bgSt === 'bad' ? '#FBE36E' : '#3B3240';
    const subCol = bgSt === 'bad' ? '#F09FD2' : '#7E7582';

    const busyBgDeco = bgSt === 'bad'
      ? '<circle cx="110" cy="80" r="64" fill="#FF6B6B" fill-opacity="0.32"/><circle cx="520" cy="290" r="88" fill="#4ECDC4" fill-opacity="0.28"/><polygon points="280,30 340,120 220,120" fill="#FFE66D" fill-opacity="0.25"/>'
      : '';

    const textBlock = textSt === 'bad'
      ? Array.from({ length: 8 }).map(function (_, i) {
          return `<rect x="86" y="${124 + i * 24}" width="${212 - (i % 3) * 14}" height="10" rx="3" fill="${subCol}" fill-opacity="0.72"/>`;
        }).join('')
      : (textSt === 'mid'
        ? Array.from({ length: 4 }).map(function (_, i) {
            return `<rect x="86" y="${138 + i * 36}" width="${186 - i * 16}" height="13" rx="4" fill="${subCol}"/>`;
          }).join('')
        : `<g><circle cx="94" cy="148" r="6" fill="#B27D70"/><rect x="112" y="141" width="150" height="14" rx="4" fill="${titleCol}"/><circle cx="94" cy="196" r="6" fill="#6D857E"/><rect x="112" y="189" width="128" height="14" rx="4" fill="${titleCol}"/><circle cx="94" cy="244" r="6" fill="#697D91"/><rect x="112" y="237" width="160" height="14" rx="4" fill="${titleCol}"/></g>`);

    const chartBlock = chartSt === 'bad'
      ? '<g transform="translate(360 128)"><rect x="0" y="72" width="28" height="108" fill="#E84E4E"/><rect x="38" y="34" width="28" height="146" fill="#32C859"/><rect x="76" y="96" width="28" height="84" fill="#F2C83B"/><rect x="114" y="18" width="28" height="162" fill="#3A78E8"/><rect x="152" y="60" width="28" height="120" fill="#B84AD9"/></g>'
      : (chartSt === 'mid'
        ? '<g transform="translate(360 128)"><rect x="0" y="92" width="32" height="88" rx="4" fill="#A6ADB3"/><rect x="46" y="54" width="32" height="126" rx="4" fill="#A6ADB3"/><rect x="92" y="102" width="32" height="78" rx="4" fill="#A6ADB3"/><rect x="138" y="32" width="32" height="148" rx="4" fill="#A6ADB3"/></g>'
        : '<g transform="translate(360 128)"><line x1="-10" y1="180" x2="184" y2="180" stroke="#C8BEB0" stroke-width="2"/><rect x="0" y="108" width="34" height="72" rx="6" fill="#D5CFC7"/><rect x="48" y="74" width="34" height="106" rx="6" fill="#C4C9CC"/><rect x="96" y="122" width="34" height="58" rx="6" fill="#D5CFC7"/><rect x="144" y="24" width="34" height="156" rx="6" fill="#6D857E"/><circle cx="161" cy="10" r="6" fill="#B27D70"/></g>');

    const badge = compare ? pillBadge(20, 18, '原貌对比', '#7D5C54', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }) : '';
    const inner = [
      '<rect width="640" height="380" fill="#DCD4C8"/>',
      `<rect x="48" y="32" width="544" height="316" rx="12" fill="${slideBg}" stroke="#B8AE9F" stroke-width="3"/>`,
      busyBgDeco,
      `<rect x="86" y="64" width="236" height="28" rx="5" fill="${titleCol}"/>`,
      `<rect x="86" y="100" width="124" height="6" rx="3" fill="${bgSt === 'bad' ? '#F09FD2' : '#B27D70'}"/>`,
      textBlock,
      chartBlock,
      badge
    ].join('');
    return svgShell(inner, '极简汇报 PPT 改版画布', Boolean(options && options.isThumbnail));
  }

  // L11：莫兰迪灰调海报（Color Tuner · hue + saturation + lightness 实时生效）
  function renderMorandiPoster(level, attempt, options) {
    const hue = wrapHue(readSliderValue(level, attempt, ['hue', 'color', '色相'], 0, 165));
    const sat = clamp(readSliderValue(level, attempt, ['saturation', 'sat', 'chroma', '饱和'], 1, 78), 0, 100);
    const light = clamp(readSliderValue(level, attempt, ['lightness', 'light', 'bright', '明度'], 2, 46), 12, 92);

    const wallTone = hslToHex(hue, clamp(sat * 0.28, 6, 36), clamp(light + 24, 58, 94));
    const mainShape = hslToHex(hue, sat, light);
    const accentShape = hslToHex(hue + 28, clamp(sat * 0.85, 8, 95), clamp(light + 10, 22, 86));
    const archTone = hslToHex(hue - 24, clamp(sat * 0.55, 6, 75), clamp(light + 18, 34, 90));
    const isHarsh = sat > 46;

    const inner = [
      '<rect width="640" height="380" fill="#EAE3D8"/>',
      `<rect x="176" y="20" width="288" height="340" rx="10" fill="${wallTone}" stroke="#CFC5B6" stroke-width="2.5"/>`,
      // 莫兰迪几何静物构图
      `<path d="M214,296 L214,132 A106,106 0 0 1 426,132 L426,296 Z" fill="${archTone}"/>`,
      `<circle cx="378" cy="144" r="46" fill="${accentShape}"/>`,
      `<path d="M214,242 Q284,186 352,232 T426,222 L426,296 L214,296 Z" fill="${mainShape}"/>`,
      // 陶瓶剪影与枝叶
      `<path d="M294,296 Q278,248 300,226 L300,196 L328,196 L328,226 Q350,248 334,296 Z" fill="#FAF6EE" stroke="#9F9485" stroke-width="1.4"/>`,
      `<path d="M314,196 L310,148 M314,174 L334,154 M312,164 L292,150" fill="none" stroke="${hslToHex(hue + 14, clamp(sat * 0.7, 10, 50), clamp(light - 8, 20, 62))}" stroke-width="3.2" stroke-linecap="round"/>`,
      // 底部画展文字条
      `<rect x="214" y="314" width="128" height="10" rx="3" fill="${light < 48 ? '#3A343B' : '#574F58'}"/>`,
      `<rect x="214" y="330" width="76" height="6" rx="3" fill="#8C8388"/>`,
      // 数值与告警标签
      pillBadge(20, 18, `H ${Math.round(hue)}° · S ${Math.round(sat)}% · L ${Math.round(light)}%`, 'rgba(54,49,56,0.76)', '#FAF8F4', { anchor: 'left', fontSize: 12, height: 26 }),
      isHarsh
        ? pillBadge(620, 18, '太艳 · 降饱和', '#B5534B', '#FAF8F4', { anchor: 'right', fontSize: 12, height: 26 })
        : (light < 42
          ? pillBadge(620, 18, '偏暗发闷', '#5B5360', '#FAF8F4', { anchor: 'right', fontSize: 12, height: 26 })
          : pillBadge(620, 18, '柔和灰调', '#5C776E', '#FAF8F4', { anchor: 'right', fontSize: 12, height: 26 }))
    ].join('');
    return svgShell(inner, '莫兰迪灰调海报调色画布', Boolean(options && options.isThumbnail));
  }

  // L12：廊道引导线（Composition Frame）
  function renderCorridorLeadingLines(level, attempt, options, idPfx) {
    const spots = (level && level.mechanicConfig && level.mechanicConfig.spots) || [];
    const active = spots.find(function (s) { return s.id === (attempt && attempt.selectedSpotId); }) || spots[0] || { xPercent: 50, yPercent: 50 };
    const px = (clamp(active.xPercent, 10, 90) / 100) * SVG_W;
    const py = (clamp(active.yPercent, 16, 88) / 100) * SVG_H;
    const showHints = resolveHintVisible(options);

    const inner = [
      `<defs><linearGradient id="${idPfx}-light" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F5E7CE"/><stop offset="100%" stop-color="#D9D2C8"/></linearGradient></defs>`,
      '<rect width="640" height="380" fill="#8C6D64"/>',
      // 透视墙面与地面
      '<polygon points="0,0 248,144 248,236 0,380" fill="#9E7369"/>',
      '<polygon points="640,0 392,144 392,236 640,380" fill="#936A60"/>',
      '<polygon points="0,0 640,0 392,144 248,144" fill="#CFC4B6"/>',
      '<polygon points="0,380 640,380 392,236 248,236" fill="#DDD5C9"/>',
      // 廊道尽头温暖天光
      `<rect x="248" y="144" width="144" height="92" rx="4" fill="url(#${idPfx}-light)"/>`,
      // 两侧透视柱子与拱门节奏
      '<path d="M90,328 L90,82 Q130,68 158,108 L158,288 Z" fill="#EFE7DA" fill-opacity="0.34"/>',
      '<path d="M550,328 L550,82 Q510,68 482,108 L482,288 Z" fill="#EFE7DA" fill-opacity="0.34"/>',
      // 强汇聚引导线
      `<g stroke="${showHints ? '#E8B85C' : '#FAF6EE'}" stroke-opacity="${showHints ? '0.92' : '0.48'}" stroke-width="${showHints ? '2.4' : '1.4'}" stroke-dasharray="6 4">`,
      '<line x1="0" y1="380" x2="320" y2="190"/><line x1="640" y1="380" x2="320" y2="190"/>',
      '<line x1="160" y1="380" x2="320" y2="190"/><line x1="480" y1="380" x2="320" y2="190"/>',
      '<line x1="0" y1="0" x2="320" y2="190"/><line x1="640" y1="0" x2="320" y2="190"/>',
      '</g>',
      // 人物剪影
      `<g transform="translate(${fmt(px)} ${fmt(py)})"><ellipse cx="0" cy="36" rx="16" ry="5" fill="#3D3439" fill-opacity="0.25"/><rect x="-10" y="0" width="20" height="34" rx="6" fill="#4E4654"/><circle cx="0" cy="-12" r="10" fill="#4E4654"/><path d="M-24,-18 Q0,-36 24,-18 Z" fill="#C97F6B"/></g>`,
      renderSpotLayer(level, attempt, options, PALETTE.goldBright)
    ].join('');
    return svgShell(inner, '透视廊道引导线构图', Boolean(options && options.isThumbnail));
  }

  // L14：居家三层布光（Makeover Workshop）
  function renderHomeThreeLayerLighting(level, attempt, options, idPfx) {
    const compare = isCompareOriginal(attempt, options);
    const ambientSt = resolveAspectState(findAspect(level, 0, ['ambient', 'main', 'ceiling', '主', '顶', '环境']), attempt, compare, [
      { state: 'bad', keys: ['harsh', 'cold', 'white', '惨', '冷', '刺'] },
      { state: 'mid', keys: ['off', 'dim', '暗', '关'] },
      { state: 'best', keys: ['warm', 'soft', '柔', '暖', '淡'] }
    ]);
    const taskSt = resolveAspectState(findAspect(level, 1, ['task', 'read', 'floor', '功', '阅', '落']), attempt, compare, [
      { state: 'bad', keys: ['none', 'off', '无', '关'] },
      { state: 'mid', keys: ['glare', 'cold', '刺', '冷', '亮'] },
      { state: 'best', keys: ['warm', 'lamp', 'soft', '暖', '柔', '落', '台'] }
    ]);
    const accentSt = resolveAspectState(findAspect(level, 2, ['accent', 'mood', 'wall', '氛', '洗', '画']), attempt, compare, [
      { state: 'bad', keys: ['none', 'off', '无', '关'] },
      { state: 'mid', keys: ['neon', 'purple', 'disco', '紫', '彩', '艳'] },
      { state: 'best', keys: ['warm', 'wash', 'art', '暖', '柔', '洗', '画'] }
    ]);

    const roomBg = ambientSt === 'best' ? '#4B4440' : (ambientSt === 'mid' ? '#2B2830' : '#DCE4EB');
    const wallTop = ambientSt === 'best' ? '#5E534B' : (ambientSt === 'mid' ? '#36323B' : '#E7EEF2');
    const floorCol = ambientSt === 'bad' ? '#BCC6CE' : '#3C342F';

    const taskGlow = taskSt === 'best'
      ? `<polygon points="154,160 66,342 254,342" fill="url(#${idPfx}-task)"/>`
      : (taskSt === 'mid' ? `<polygon points="154,160 58,342 260,342" fill="#E8F6FF" fill-opacity="0.48"/>` : '');

    const accentGlow = accentSt === 'best'
      ? `<ellipse cx="388" cy="128" rx="98" ry="64" fill="url(#${idPfx}-accent)"/>`
      : (accentSt === 'mid' ? `<ellipse cx="388" cy="128" rx="108" ry="70" fill="#B548FF" fill-opacity="0.48"/>` : '');

    const ceilingLamp = ambientSt === 'bad'
      ? '<rect x="234" y="18" width="172" height="14" rx="4" fill="#FFFFFF"/><rect x="210" y="32" width="220" height="32" fill="#FFFFFF" fill-opacity="0.28"/>'
      : (ambientSt === 'best'
        ? '<rect x="260" y="18" width="120" height="10" rx="5" fill="#F2D7A4"/><ellipse cx="320" cy="40" rx="140" ry="38" fill="#F2D7A4" fill-opacity="0.18"/>'
        : '<rect x="274" y="18" width="92" height="8" rx="4" fill="#5D565C"/>');

    const badge = compare ? pillBadge(20, 18, '原貌对比', '#7D5C54', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }) : '';
    const inner = [
      `<defs><linearGradient id="${idPfx}-task" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F7D694" stop-opacity="0.62"/><stop offset="100%" stop-color="#F7D694" stop-opacity="0.04"/></linearGradient>`,
      `<radialGradient id="${idPfx}-accent" cx="50%" cy="46%" r="55%"><stop offset="0%" stop-color="#F7CC84" stop-opacity="0.58"/><stop offset="100%" stop-color="#F7CC84" stop-opacity="0"/></radialGradient></defs>`,
      `<rect width="640" height="278" fill="${wallTop}"/>`,
      `<rect x="0" y="278" width="640" height="102" fill="${floorCol}"/>`,
      ceilingLamp,
      accentGlow,
      // 墙面装饰画
      '<rect x="316" y="76" width="144" height="96" rx="4" fill="#F0E9DE" stroke="#6E6057" stroke-width="4"/>',
      '<circle cx="372" cy="124" r="24" fill="#B27D70"/><path d="M332,158 Q384,116 444,154 L444,158 L332,158 Z" fill="#6D857E"/>',
      // 落地灯
      '<line x1="154" y1="168" x2="154" y2="306" stroke="#7A6D63" stroke-width="4"/>',
      '<ellipse cx="154" cy="306" rx="28" ry="6" fill="#5A4F48"/>',
      `<polygon points="132,168 176,168 168,140 140,140" fill="${taskSt === 'best' ? '#F3D293' : (taskSt === 'mid' ? '#EEF7FC' : '#7D746F')}"/>`,
      taskGlow,
      // 沙发剪影
      `<rect x="218" y="216" width="290" height="78" rx="16" fill="${roomBg === '#DCE4EB' ? '#7F91A1' : '#586964'}"/>`,
      '<rect x="234" y="252" width="258" height="44" rx="10" fill="#6D857E" fill-opacity="0.82"/>',
      badge
    ].join('');
    return svgShell(inner, '居家三层布光改造画布', Boolean(options && options.isThumbnail));
  }

  // L16：地铁指示牌对比度（Color Tuner · 真实 WCAG 相对亮度对比度计算）
  function renderSubwaySignContrast(level, attempt, options) {
    const bgLight = clamp(readSliderValue(level, attempt, ['bglight', 'bg', 'back', '底', '背'], 0, 52), 4, 98);
    const textLight = clamp(readSliderValue(level, attempt, ['textlight', 'fglight', 'text', 'fg', '字', '文'], 1, 68), 4, 98);
    const guideHue = wrapHue(readSliderValue(level, attempt, ['guidehue', 'hue', 'line', 'guide', '导', '色相', '线'], 2, 210));

    const bgRgb = hslToRgb(guideHue, 14, bgLight);
    const fgRgb = hslToRgb(guideHue, 8, textLight);
    const bgHex = rgbToHex(bgRgb);
    const fgHex = rgbToHex(fgRgb);
    const guideHex = hslToHex(guideHue, 68, 48);
    const ratio = wcagContrast(bgRgb, fgRgb);
    const grade = ratio >= 7 ? 'AAA 清晰' : (ratio >= 4.5 ? 'AA 达标' : '过低');
    const gradeColor = ratio >= 4.5 ? '#4E7A69' : '#B94E48';

    const inner = [
      // 地铁站墙面
      '<rect width="640" height="380" fill="#DDE0E3"/>',
      '<rect x="0" y="276" width="640" height="104" fill="#C4C8CC"/>',
      '<g stroke="#CFD3D6" stroke-width="1.2"><line x1="160" y1="0" x2="160" y2="276"/><line x1="320" y1="0" x2="320" y2="276"/><line x1="480" y1="0" x2="480" y2="276"/></g>',
      // 吊杆
      '<rect x="148" y="0" width="12" height="94" fill="#5A6168"/><rect x="480" y="0" width="12" height="94" fill="#5A6168"/>',
      // 指示灯箱
      `<rect x="78" y="92" width="484" height="148" rx="14" fill="${bgHex}" stroke="#444A52" stroke-width="5"/>`,
      `<rect x="78" y="92" width="484" height="22" rx="10" fill="${guideHex}"/>`,
      `<rect x="78" y="106" width="484" height="8" fill="${guideHex}"/>`,
      // 引导箭头、出口标示与文字（实时使用前景明度）
      `<circle cx="152" cy="176" r="32" fill="${guideHex}"/>`,
      `<text x="152" y="187" text-anchor="middle" font-size="30" font-weight="800" fill="#FAF8F4">A</text>`,
      `<text x="210" y="176" font-size="40" font-weight="800" fill="${fgHex}">出口</text>`,
      `<text x="212" y="206" font-size="16" font-weight="600" letter-spacing="3" fill="${fgHex}" fill-opacity="0.9">EXIT · ↑</text>`,
      `<path d="M472,176 L516,176 M498,154 L520,176 L498,198" fill="none" stroke="${fgHex}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
      // 底部 WCAG 对比度实时仪表条
      pillBadge(320, 294, `对比度 ${fmt(ratio, 1)}:1 · ${grade}`, gradeColor, '#FAF8F4', { fontSize: 14, height: 34, padX: 20 }),
      pillBadge(20, 18, `底 ${Math.round(bgLight)}% · 字 ${Math.round(textLight)}%`, 'rgba(54,49,56,0.76)', '#FAF8F4', { anchor: 'left', fontSize: 12, height: 26 }),
      pillBadge(620, 18, `导视 H ${Math.round(guideHue)}°`, guideHex, '#FAF8F4', { anchor: 'right', fontSize: 12, height: 26 })
    ].join('');
    return svgShell(inner, '地铁指示牌明度对比画布', Boolean(options && options.isThumbnail));
  }

  // L17：框景纵深层次（Composition Frame）
  function renderWindowFrameDepth(level, attempt, options, idPfx) {
    const spots = (level && level.mechanicConfig && level.mechanicConfig.spots) || [];
    const active = spots.find(function (s) { return s.id === (attempt && attempt.selectedSpotId); }) || spots[0] || { xPercent: 50, yPercent: 50 };
    const cx = (clamp(active.xPercent, 10, 90) / 100) * SVG_W;
    const cy = (clamp(active.yPercent, 14, 88) / 100) * SVG_H;

    const inner = [
      `<defs><linearGradient id="${idPfx}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4E0E5"/><stop offset="100%" stop-color="#F2EAE0"/></linearGradient></defs>`,
      // 窗外远景
      `<rect x="112" y="28" width="416" height="324" fill="url(#${idPfx}-sky)"/>`,
      '<path d="M112,248 Q220,168 334,218 T528,196 L528,352 L112,352 Z" fill="#9EB2AA"/>',
      '<path d="M112,286 Q246,232 390,276 T528,256 L528,352 L112,352 Z" fill="#708A80"/>',
      // 远山小亭剪影
      '<polygon points="366,184 398,162 430,184" fill="#5B6963"/>',
      '<rect x="378" y="184" width="40" height="24" fill="#EFE9DE"/>',
      // 中景竹枝
      '<path d="M156,348 Q166,214 196,94 M192,188 Q232,162 256,158" fill="none" stroke="#536E64" stroke-width="5" stroke-linecap="round"/>',
      '<ellipse cx="242" cy="154" rx="22" ry="7" transform="rotate(-18 242 154)" fill="#6D8C7E"/>',
      '<ellipse cx="222" cy="176" rx="18" ry="6" transform="rotate(14 222 176)" fill="#6D8C7E"/>',
      // 前景深色拱窗框（遮挡四周形成框景）
      '<path d="M0,0 L640,0 L640,380 L0,380 Z M172,42 Q320,12 468,42 L488,336 L152,336 Z" fill="#4E423E" fill-rule="evenodd"/>',
      '<path d="M172,42 Q320,12 468,42 L488,336 L152,336 Z" fill="none" stroke="#B69B74" stroke-width="6"/>',
      // 移动焦点（一盏暖灯笼 / 花枝）
      `<g transform="translate(${fmt(cx)} ${fmt(cy)})"><circle cx="0" cy="0" r="22" fill="#F0C77B" fill-opacity="0.34"/><ellipse cx="0" cy="0" rx="12" ry="15" fill="#C9715D" stroke="#FAF6EE" stroke-width="1.6"/></g>`,
      renderSpotLayer(level, attempt, options, PALETTE.goldBright)
    ].join('');
    return svgShell(inner, '窗框纵深构图画布', Boolean(options && options.isThumbnail));
  }

  // L19：街角微更新（Makeover Workshop）
  function renderStreetCornerRenewal(level, attempt, options) {
    const compare = isCompareOriginal(attempt, options);
    const signSt = resolveAspectState(findAspect(level, 0, ['sign', 'board', '招', '牌', '店']), attempt, compare, [
      { state: 'bad', keys: ['chaos', 'loud', 'mess', '艳', '乱', '大'] },
      { state: 'mid', keys: ['plain', 'small', '灰', '素'] },
      { state: 'best', keys: ['unify', 'clean', 'warm', '统', '雅', '简', '暖'] }
    ]);
    const wallSt = resolveAspectState(findAspect(level, 1, ['wall', 'facade', 'color', '墙', '面', '色']), attempt, compare, [
      { state: 'bad', keys: ['dirty', 'gray', 'old', '灰', '脏', '破'] },
      { state: 'mid', keys: ['bright', 'white', '惨', '刺'] },
      { state: 'best', keys: ['warm', 'brick', 'cream', '米', '暖', '砖', '柔'] }
    ]);
    const greenSt = resolveAspectState(findAspect(level, 2, ['green', 'plant', 'seat', 'bench', '绿', '椅', '座', '植']), attempt, compare, [
      { state: 'bad', keys: ['none', 'mess', '无', '堆', '杂'] },
      { state: 'mid', keys: ['pot', 'small', '单', '少'] },
      { state: 'best', keys: ['bench', 'lush', 'cafe', '木', '椅', '茂', '坐'] }
    ]);

    const wallCol = wallSt === 'best' ? '#EFE8DC' : (wallSt === 'mid' ? '#F8F9FA' : '#9B9691');
    const awningCol = signSt === 'best' ? '#6D857E' : (signSt === 'mid' ? '#7E868C' : '#D94B43');
    const signElem = signSt === 'best'
      ? '<rect x="156" y="96" width="328" height="44" rx="8" fill="#4E423F" stroke="#C9AE82" stroke-width="2"/><rect x="242" y="112" width="156" height="12" rx="4" fill="#FAF6EE"/>'
      : (signSt === 'mid'
        ? '<rect x="176" y="98" width="288" height="40" rx="4" fill="#7D8388"/><rect x="256" y="112" width="128" height="12" rx="2" fill="#E6E9EB"/>'
        : '<rect x="108" y="84" width="160" height="58" fill="#FF3B30"/><rect x="276" y="76" width="170" height="64" fill="#FFCC00"/><rect x="454" y="88" width="84" height="52" fill="#007AFF"/>');

    const streetFurn = greenSt === 'best'
      ? '<g><rect x="118" y="256" width="52" height="36" rx="8" fill="#A97B63"/><circle cx="144" cy="232" r="28" fill="#688578"/><rect x="252" y="268" width="136" height="14" rx="4" fill="#9E7659"/><rect x="266" y="282" width="10" height="22" fill="#6E523D"/><rect x="364" y="282" width="10" height="22" fill="#6E523D"/><rect x="470" y="256" width="52" height="36" rx="8" fill="#A97B63"/><circle cx="496" cy="230" r="30" fill="#738F82"/></g>'
      : (greenSt === 'mid'
        ? '<g><rect x="136" y="262" width="38" height="30" rx="6" fill="#A97B63"/><circle cx="155" cy="242" r="18" fill="#7E9689"/></g>'
        : '<g><rect x="118" y="254" width="46" height="40" fill="#70757A"/><rect x="468" y="262" width="60" height="32" fill="#8C6E58"/></g>');

    const badge = compare ? pillBadge(20, 18, '原貌对比', '#7D5C54', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }) : '';
    const inner = [
      '<rect width="640" height="380" fill="#D5DEE3"/>',
      `<rect x="78" y="64" width="484" height="236" rx="8" fill="${wallCol}" stroke="#B8AFA2" stroke-width="2"/>`,
      signElem,
      `<polygon points="108,166 532,166 548,202 92,202" fill="${awningCol}"/>`,
      '<rect x="164" y="202" width="128" height="90" rx="4" fill="#DCE4E8" stroke="#6E645D" stroke-width="3"/>',
      '<rect x="348" y="202" width="128" height="90" rx="4" fill="#DCE4E8" stroke="#6E645D" stroke-width="3"/>',
      '<rect x="0" y="294" width="640" height="86" fill="#C9C0B5"/>',
      streetFurn,
      badge
    ].join('');
    return svgShell(inner, '街角微更新改造画布', Boolean(options && options.isThumbnail));
  }

  // L20：毕业展策展收官（Makeover Workshop）
  function renderGraduationExhibition(level, attempt, options, idPfx) {
    const compare = isCompareOriginal(attempt, options);
    const spaceSt = resolveAspectState(findAspect(level, 0, ['space', 'layout', 'hang', '距', '布', '排', '间']), attempt, compare, [
      { state: 'bad', keys: ['crowd', 'mess', 'skew', '挤', '乱', '歪'] },
      { state: 'mid', keys: ['tight', 'flat', '偏', '密'] },
      { state: 'best', keys: ['museum', 'even', 'eye', '匀', '视', '齐', '疏', '展'] }
    ]);
    const lightSt = resolveAspectState(findAspect(level, 1, ['light', 'spot', '灯', '光', '射']), attempt, compare, [
      { state: 'bad', keys: ['harsh', 'dark', 'flat', '昏', '暗', '惨', '平'] },
      { state: 'mid', keys: ['half', 'plain', '偏', '普'] },
      { state: 'best', keys: ['spot', 'focus', 'warm', '聚', '重', '暖', '洗'] }
    ]);
    const wallSt = resolveAspectState(findAspect(level, 2, ['wall', 'color', 'theme', '墙', '色', '台', '主']), attempt, compare, [
      { state: 'bad', keys: ['loud', 'chaos', '花', '艳', '乱'] },
      { state: 'mid', keys: ['cold', 'raw', '冷', '灰'] },
      { state: 'best', keys: ['morandi', 'calm', 'warm', '柔', '雅', '暖', '米', '统'] }
    ]);

    const wallCol = wallSt === 'best' ? '#EFEAE1' : (wallSt === 'mid' ? '#D6DCE0' : '#B55B54');
    const floorCol = wallSt === 'best' ? '#D7CCBC' : '#BDB6AE';
    const spotsSvg = lightSt === 'best'
      ? `<g opacity="0.58"><polygon points="164,26 88,244 240,244" fill="url(#${idPfx}-beam)"/><polygon points="320,26 244,244 396,244" fill="url(#${idPfx}-beam)"/><polygon points="476,26 400,244 552,244" fill="url(#${idPfx}-beam)"/></g>`
      : (lightSt === 'mid' ? '<rect x="0" y="0" width="640" height="278" fill="#FAF8F4" fill-opacity="0.16"/>' : '<rect x="0" y="0" width="640" height="278" fill="#2A262B" fill-opacity="0.28"/>');

    let worksSvg = '';
    if (spaceSt === 'best') {
      worksSvg = [
        '<rect x="110" y="102" width="108" height="128" rx="4" fill="#FAF8F4" stroke="#B6A897" stroke-width="4"/><circle cx="164" cy="164" r="32" fill="#756482"/>',
        '<rect x="266" y="96" width="108" height="136" rx="4" fill="#FAF8F4" stroke="#B6A897" stroke-width="4"/><path d="M286,204 Q320,132 354,196 L354,206 L286,206 Z" fill="#6D857E"/>',
        '<rect x="422" y="102" width="108" height="128" rx="4" fill="#FAF8F4" stroke="#B6A897" stroke-width="4"/><rect x="448" y="132" width="56" height="68" rx="6" fill="#B27D70"/>'
      ].join('');
    } else if (spaceSt === 'mid') {
      worksSvg = [
        '<rect x="148" y="102" width="106" height="124" rx="4" fill="#FAF8F4" stroke="#B6A897" stroke-width="3"/><circle cx="201" cy="164" r="28" fill="#756482"/>',
        '<rect x="268" y="114" width="106" height="124" rx="4" fill="#FAF8F4" stroke="#B6A897" stroke-width="3"/><rect x="294" y="146" width="54" height="58" fill="#6D857E"/>',
        '<rect x="388" y="98" width="106" height="124" rx="4" fill="#FAF8F4" stroke="#B6A897" stroke-width="3"/><rect x="412" y="128" width="56" height="56" fill="#B27D70"/>'
      ].join('');
    } else {
      worksSvg = [
        '<rect x="164" y="88" width="102" height="118" fill="#FAF8F4" stroke="#8C7B6E" stroke-width="3" transform="rotate(-7 215 147)"/><circle cx="215" cy="147" r="28" fill="#756482"/>',
        '<rect x="242" y="118" width="110" height="114" fill="#FAF8F4" stroke="#8C7B6E" stroke-width="3" transform="rotate(6 297 175)"/><rect x="274" y="144" width="48" height="54" fill="#6D857E"/>',
        '<rect x="342" y="84" width="104" height="118" fill="#FAF8F4" stroke="#8C7B6E" stroke-width="3" transform="rotate(-5 394 143)"/><rect x="368" y="118" width="52" height="50" fill="#B27D70"/>'
      ].join('');
    }

    const badge = compare ? pillBadge(20, 18, '原貌对比', '#7D5C54', '#FAF8F4', { anchor: 'left', fontSize: 12.5, height: 26 }) : '';
    const inner = [
      `<defs><linearGradient id="${idPfx}-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F7E3B4" stop-opacity="0.72"/><stop offset="100%" stop-color="#F7E3B4" stop-opacity="0"/></linearGradient></defs>`,
      `<rect width="640" height="278" fill="${wallCol}"/>`,
      `<rect x="0" y="278" width="640" height="102" fill="${floorCol}"/>`,
      // 天顶导轨灯
      '<rect x="76" y="18" width="488" height="8" rx="4" fill="#463E42"/>',
      '<circle cx="164" cy="26" r="6" fill="#F2D7A4"/><circle cx="320" cy="26" r="6" fill="#F2D7A4"/><circle cx="476" cy="26" r="6" fill="#F2D7A4"/>',
      spotsSvg,
      // 展览主题墙标
      '<rect x="256" y="48" width="128" height="24" rx="12" fill="#53455F" fill-opacity="0.88"/>',
      '<text x="320" y="64" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="1.5" fill="#F7F1E5">毕业展厅</text>',
      worksSvg,
      // 中央展台与抽象雕塑
      '<rect x="282" y="256" width="76" height="62" rx="4" fill="#FAF8F4" stroke="#C5BBAE" stroke-width="2"/>',
      '<path d="M306,256 Q320,214 334,256 Z" fill="#C4A573"/>',
      badge
    ].join('');
    return svgShell(inner, '毕业展策展收官画布', Boolean(options && options.isThumbnail));
  }

  // ---------------------------------------------------------------------------
  // 总渲染调度
  // ---------------------------------------------------------------------------

  const PRESET_RENDERERS = {
    tea_vs_ice: renderTeaVsIce,
    travel_portrait_thirds: renderTravelPortraitThirds,
    community_poster_hierarchy: renderCommunityPosterMakeover,
    outfit_three_colors: function (l, a, o, p) { return renderVisualChoicePreset('outfit_three_colors', l, a, o, p); },
    desk_corner_order: renderDeskCornerOrder,
    living_room_60_30_10: renderLivingRoom603010,
    tree_balance_scale: renderTreeBalanceScale,
    tea_box_whitespace: function (l, a, o, p) { return renderVisualChoicePreset('tea_box_whitespace', l, a, o, p); },
    dish_triangle_plating: renderDishTrianglePlating,
    clean_slide_redesign: renderCleanSlideRedesign,
    morandi_poster: renderMorandiPoster,
    corridor_leading_lines: function (l, a, o, p) { return renderVisualChoicePreset('corridor_leading_lines', l, a, o, p); },
    shape_psychology_logos: function (l, a, o, p) { return renderVisualChoicePreset('shape_psychology_logos', l, a, o, p); },
    home_three_layer_lighting: renderHomeThreeLayerLighting,
    solar_term_poster: renderSolarTermMakeover,
    subway_sign_contrast: renderSubwaySignContrast,
    window_frame_depth: renderWindowFrameDepth,
    minimal_swallow_symbol: function (l, a, o, p) { return renderVisualChoicePreset('minimal_swallow_symbol', l, a, o, p); },
    street_corner_renewal: renderStreetCornerRenewal,
    graduation_exhibition_curation: renderGraduationExhibition
  };

  function renderSceneSvg(level, attempt, options) {
    if (!level || !level.mechanicConfig) {
      return svgShell('<rect width="640" height="380" fill="#EAE3D8"/>', '空白画布', false);
    }
    const opts = options || {};
    const preset = level.mechanicConfig.scenePreset;
    const renderer = PRESET_RENDERERS[preset];
    if (!renderer) {
      throw new Error(`未注册的 scenePreset: ${preset}`);
    }
    const suffix = opts.variantOverride ? `-${safeId(opts.variantOverride)}` : '-main';
    const idPfx = safeId(`bs-${level.id || 0}-${preset}${suffix}`);
    return renderer(level, attempt || getInitialAttempt(level), opts, idPfx);
  }

  // ---------------------------------------------------------------------------
  // DOM 交互控件挂载（触控友好 ≥44px + 联动音效 + 拖动不丢焦点）
  // ---------------------------------------------------------------------------

  function cloneAttempt(att) {
    return {
      values: att.values ? Object.assign({}, att.values) : undefined,
      selectedSpotId: att.selectedSpotId,
      selectedCardId: att.selectedCardId,
      selections: att.selections ? Object.assign({}, att.selections) : undefined,
      compareOriginal: Boolean(att.compareOriginal)
    };
  }

  function formatControlValue(ctrl, val) {
    const unit = ctrl.unit || (String(ctrl.id).toLowerCase().indexOf('hue') !== -1 ? '°' : '%');
    return `${Math.round(Number(val))}${unit}`;
  }

  function buildSliderSpectrumGradient(ctrl) {
    const key = `${ctrl.id || ''} ${ctrl.label || ''}`.toLowerCase();
    if (key.indexOf('hue') !== -1 || key.indexOf('色温') !== -1 || key.indexOf('色相') !== -1) {
      return 'linear-gradient(90deg, #C76F5C 0%, #D99B5E 16%, #CFB985 30%, #8CA297 56%, #7496AC 78%, #5D7E9D 100%)';
    }
    if (key.indexOf('sat') !== -1 || key.indexOf('柔和') !== -1 || key.indexOf('饱和') !== -1 || key.indexOf('鲜度') !== -1) {
      return 'linear-gradient(90deg, #B8B2AA 0%, #C6B19A 28%, #D19E67 56%, #E3783A 84%, #EA5440 100%)';
    }
    if (key.indexOf('light') !== -1 || key.indexOf('明度') !== -1) {
      return 'linear-gradient(90deg, #3D3840 0%, #7C737E 42%, #C9C1B8 78%, #FAF7F1 100%)';
    }
    return 'linear-gradient(90deg, #D9CFC2 0%, #B8ACA0 50%, #8E7F9C 100%)';
  }

  function findRangeRule(cfg, controlId) {
    const ranges = (cfg && cfg.targetRule && cfg.targetRule.ranges) || [];
    for (let i = 0; i < ranges.length; i += 1) {
      if (ranges[i].controlId === controlId) {
        return ranges[i];
      }
    }
    return null;
  }

  function getSliderStateLabel(ctrl, rangeRule, val) {
    if (!rangeRule) {
      return { ok: false, text: '' };
    }
    const v = Number(val);
    const hasMin = Number.isFinite(Number(rangeRule.min));
    const hasMax = Number.isFinite(Number(rangeRule.max));
    if (hasMin && v < Number(rangeRule.min)) {
      const id = String(ctrl.id || '').toLowerCase();
      if (id.indexOf('hue') !== -1) return { ok: false, text: '偏红' };
      if (id.indexOf('sat') !== -1) return { ok: false, text: '太灰' };
      return { ok: false, text: '偏低' };
    }
    if (hasMax && v > Number(rangeRule.max)) {
      const id = String(ctrl.id || '').toLowerCase();
      if (id.indexOf('hue') !== -1) return { ok: false, text: '偏冷' };
      if (id.indexOf('sat') !== -1) return { ok: false, text: '过艳' };
      return { ok: false, text: '偏高' };
    }
    return { ok: true, text: '✓ 恰当' };
  }

  function mount(containerEl, level, state, callbacks) {
    if (!containerEl) {
      throw new Error('BattleStage.mount 缺少 containerEl');
    }
    if (!level || !level.mechanicConfig) {
      throw new Error('BattleStage.mount 缺少有效 level');
    }
    const cb = callbacks || {};
    let curState = state || {};
    let attempt = cloneAttempt(curState.attempt || getInitialAttempt(level));
    const cfg = level.mechanicConfig;

    containerEl.innerHTML = '';
    const rootWrap = document.createElement('div');
    rootWrap.className = 'bs-root';
    rootWrap.dataset.mechanic = level.mechanicType;

    const stageWrap = document.createElement('div');
    stageWrap.className = 'bs-stage';
    rootWrap.appendChild(stageWrap);

    const ctrlWrap = document.createElement('div');
    ctrlWrap.className = 'bs-controls';
    rootWrap.appendChild(ctrlWrap);

    containerEl.appendChild(rootWrap);

    function currentRenderOptions() {
      return {
        showHints: Boolean(curState.showHints || curState.hintsUsed > 0 || curState.hintLevel > 0),
        hintLevel: Number(curState.hintLevel || curState.hintsUsed || 0),
        compareOriginal: Boolean(attempt.compareOriginal)
      };
    }

    function updateStageOnly() {
      stageWrap.innerHTML = renderSceneSvg(level, attempt, currentRenderOptions());
    }

    function emitChange(source) {
      if (typeof cb.onAttemptChange === 'function') {
        cb.onAttemptChange(cloneAttempt(attempt), { source: source || 'user' });
      }
    }

    // 1. 滑块调色（光谱轨道 + 甜点区间带 + input 时绝不销毁 input 元素，避免丢焦点）
    if (level.mechanicType === 'color_tuner') {
      const sliderRefs = new Map();
      const slidersBox = document.createElement('div');
      slidersBox.className = 'bs-sliders';

      let coachEl = null;
      if (level.id === 1) {
        coachEl = document.createElement('div');
        coachEl.className = 'bs-l1-coach';
        coachEl.textContent = '👆 向左拖动第1条融冰，再将第2条调至柔金区间';
        slidersBox.appendChild(coachEl);
      }

      const updateSweetBandsVisibility = function () {
        const reveal = level.id === 1 || Boolean(curState.showHints || curState.hintsUsed > 0 || curState.hintLevel > 0);
        sliderRefs.forEach(function (ref) {
          if (ref.bandEl) {
            ref.bandEl.classList.toggle('is-highlighted', reveal);
          }
        });
      };

      const syncSliderVisualState = function (ref, val) {
        const status = getSliderStateLabel(ref.ctrl, ref.rangeRule, val);
        ref.valSpan.textContent = formatControlValue(ref.ctrl, val);
        if (ref.stateSpan) {
          ref.stateSpan.textContent = status.text;
          ref.stateSpan.classList.toggle('is-ok', status.ok);
          ref.stateSpan.hidden = !status.text;
        }
        ref.row.classList.toggle('is-in-zone', status.ok);
      };

      for (let i = 0; i < cfg.controls.length; i += 1) {
        const ctrl = cfg.controls[i];
        const rangeRule = findRangeRule(cfg, ctrl.id);
        const row = document.createElement('div');
        row.className = 'bs-slider-row';

        const header = document.createElement('div');
        header.className = 'bs-slider-head';
        const label = document.createElement('label');
        label.htmlFor = `bs-range-${level.id}-${ctrl.id}`;
        label.textContent = ctrl.label;
        const headRight = document.createElement('div');
        headRight.className = 'bs-slider-right';
        const stateSpan = document.createElement('span');
        stateSpan.className = 'bs-slider-state';
        const valSpan = document.createElement('span');
        valSpan.className = 'bs-slider-val';
        const initVal = Number.isFinite(Number(attempt.values[ctrl.id])) ? Number(attempt.values[ctrl.id]) : ctrl.initial;
        headRight.appendChild(stateSpan);
        headRight.appendChild(valSpan);
        header.appendChild(label);
        header.appendChild(headRight);

        const trackWrap = document.createElement('div');
        trackWrap.className = 'bs-track-wrap';

        let bandEl = null;
        if (rangeRule && Number.isFinite(Number(rangeRule.min)) && Number.isFinite(Number(rangeRule.max))) {
          const span = Math.max(1, ctrl.max - ctrl.min);
          const leftPct = clamp(((Number(rangeRule.min) - ctrl.min) / span) * 100, 0, 100);
          const rightPct = clamp(((Number(rangeRule.max) - ctrl.min) / span) * 100, leftPct, 100);
          bandEl = document.createElement('span');
          bandEl.className = 'bs-sweet-band';
          bandEl.style.left = `${fmt(leftPct, 1)}%`;
          bandEl.style.width = `${fmt(Math.max(4, rightPct - leftPct), 1)}%`;
          bandEl.setAttribute('aria-hidden', 'true');
          trackWrap.appendChild(bandEl);
        }

        const input = document.createElement('input');
        input.type = 'range';
        input.id = label.htmlFor;
        input.className = 'bs-range rpg-touch';
        input.style.background = buildSliderSpectrumGradient(ctrl);
        input.min = String(ctrl.min);
        input.max = String(ctrl.max);
        input.step = String(ctrl.step || 1);
        input.value = String(initVal);
        trackWrap.appendChild(input);

        const ref = { row: row, input: input, valSpan: valSpan, stateSpan: stateSpan, bandEl: bandEl, ctrl: ctrl, rangeRule: rangeRule };
        syncSliderVisualState(ref, initVal);

        input.addEventListener('input', function () {
          if (coachEl) {
            coachEl.hidden = true;
          }
          attempt.values[ctrl.id] = Number(input.value);
          syncSliderVisualState(ref, input.value);
          playSfx('playSliderTick');
          updateStageOnly();
          emitChange('slider');
        });

        sliderRefs.set(ctrl.id, ref);
        row.appendChild(header);
        row.appendChild(trackWrap);
        slidersBox.appendChild(row);
      }

      updateSweetBandsVisibility();

      const quickBar = document.createElement('div');
      quickBar.className = 'bs-quick-bar';

      const applyPresetValues = function (presetObj, source) {
        if (coachEl) {
          coachEl.hidden = true;
        }
        sliderRefs.forEach(function (ref, cid) {
          const nextVal = Number(presetObj[cid]);
          if (Number.isFinite(nextVal)) {
            attempt.values[cid] = clamp(nextVal, ref.ctrl.min, ref.ctrl.max);
            ref.input.value = String(attempt.values[cid]);
            syncSliderVisualState(ref, attempt.values[cid]);
          }
        });
        playSfx('playTap');
        updateStageOnly();
        emitChange(source);
      };

      const failBtn = document.createElement('button');
      failBtn.type = 'button';
      failBtn.className = 'bs-pill-btn rpg-touch';
      failBtn.textContent = level.id === 1 ? '⚡ 看刺眼反例' : '看反例';
      failBtn.addEventListener('click', function () {
        applyPresetValues(cfg.sampleFailValues || {}, 'counter_example');
      });

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'bs-pill-btn rpg-touch';
      resetBtn.textContent = '↺ 重置初态';
      resetBtn.addEventListener('click', function () {
        applyPresetValues(getInitialAttempt(level).values, 'reset');
      });

      quickBar.appendChild(failBtn);
      quickBar.appendChild(resetBtn);
      ctrlWrap.appendChild(slidersBox);
      ctrlWrap.appendChild(quickBar);
      updateStageOnly();

      return {
        update: function (nextState) {
          curState = nextState || curState;
          if (curState.attempt && curState.attempt.values) {
            sliderRefs.forEach(function (ref, cid) {
              const nv = Number(curState.attempt.values[cid]);
              if (Number.isFinite(nv)) {
                attempt.values[cid] = nv;
                ref.input.value = String(nv);
                syncSliderVisualState(ref, nv);
              }
            });
          }
          updateSweetBandsVisibility();
          updateStageOnly();
        },
        destroy: function () {
          containerEl.innerHTML = '';
        }
      };
    }

    // 2. 九宫格/位置点选
    if (level.mechanicType === 'composition_frame') {
      const grid = document.createElement('div');
      grid.className = 'bs-spot-grid';
      const btnMap = new Map();

      function syncSpots() {
        btnMap.forEach(function (btn, sid) {
          const active = sid === attempt.selectedSpotId;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateStageOnly();
      }

      function selectSpot(spotId) {
        if (!spotId) return;
        attempt.selectedSpotId = spotId;
        playSfx('playTap');
        syncSpots();
        emitChange('spot');
      }

      for (let i = 0; i < cfg.spots.length; i += 1) {
        const spot = cfg.spots[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bs-spot-btn rpg-touch';
        btn.dataset.spotId = spot.id;
        btn.textContent = `${i + 1} ${spot.label}`;
        btn.addEventListener('click', function () {
          selectSpot(spot.id);
        });
        btnMap.set(spot.id, btn);
        grid.appendChild(btn);
      }

      stageWrap.addEventListener('click', function (ev) {
        const target = ev.target && ev.target.closest ? ev.target.closest('[data-spot-id]') : null;
        if (target && target.getAttribute) {
          selectSpot(target.getAttribute('data-spot-id'));
        }
      });

      ctrlWrap.appendChild(grid);
      syncSpots();

      return {
        update: function (nextState) {
          curState = nextState || curState;
          if (curState.attempt) {
            attempt = cloneAttempt(curState.attempt);
          }
          syncSpots();
        },
        destroy: function () {
          containerEl.innerHTML = '';
        }
      };
    }

    // 3. 四选一视觉卡片（2×2 大图短标）
    if (level.mechanicType === 'visual_choice') {
      const cardGrid = document.createElement('div');
      cardGrid.className = 'bs-card-grid';
      const cardBtnMap = new Map();

      function syncCards() {
        cardBtnMap.forEach(function (btn, cid) {
          const active = cid === attempt.selectedCardId;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateStageOnly();
      }

      for (let i = 0; i < cfg.cards.length; i += 1) {
        const card = cfg.cards[i];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bs-choice-card rpg-touch';
        btn.dataset.cardId = card.id;

        const thumb = document.createElement('div');
        thumb.className = 'bs-choice-thumb';
        thumb.innerHTML = renderSceneSvg(level, attempt, {
          variantOverride: card.visualVariant,
          isThumbnail: true
        });

        const title = document.createElement('span');
        title.className = 'bs-choice-title';
        title.textContent = card.title;

        btn.appendChild(thumb);
        btn.appendChild(title);
        btn.addEventListener('click', function () {
          attempt.selectedCardId = card.id;
          playSfx('playTap');
          syncCards();
          emitChange('card');
        });

        cardBtnMap.set(card.id, btn);
        cardGrid.appendChild(btn);
      }

      ctrlWrap.appendChild(cardGrid);
      syncCards();

      return {
        update: function (nextState) {
          curState = nextState || curState;
          if (curState.attempt) {
            attempt = cloneAttempt(curState.attempt);
          }
          syncCards();
        },
        destroy: function () {
          containerEl.innerHTML = '';
        }
      };
    }

    // 4. 改造工坊（顶部 1 个精简看原貌开关 + 每维度 3 颗短词胶囊）
    const compareBar = document.createElement('div');
    compareBar.className = 'bs-compare-bar';
    const compareBtn = document.createElement('button');
    compareBtn.type = 'button';
    compareBtn.className = 'bs-compare-btn rpg-touch';

    const aspectsBox = document.createElement('div');
    aspectsBox.className = 'bs-aspects';
    const optionBtns = [];

    function syncWorkshop() {
      const cmp = Boolean(attempt.compareOriginal);
      compareBtn.classList.toggle('is-active', cmp);
      compareBtn.setAttribute('aria-pressed', cmp ? 'true' : 'false');
      compareBtn.textContent = cmp ? '回改后' : '看原貌';

      for (let i = 0; i < optionBtns.length; i += 1) {
        const entry = optionBtns[i];
        const active = !cmp && attempt.selections[entry.aspectId] === entry.optId;
        entry.btn.classList.toggle('is-active', active);
        entry.btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      }
      updateStageOnly();
    }

    compareBtn.addEventListener('click', function () {
      attempt.compareOriginal = !attempt.compareOriginal;
      playSfx('playTap');
      syncWorkshop();
      emitChange('compare');
    });
    compareBar.appendChild(compareBtn);
    ctrlWrap.appendChild(compareBar);

    for (let i = 0; i < cfg.aspects.length; i += 1) {
      const aspect = cfg.aspects[i];
      const row = document.createElement('div');
      row.className = 'bs-aspect-row';

      const lbl = document.createElement('span');
      lbl.className = 'bs-aspect-label';
      lbl.textContent = aspect.label;
      row.appendChild(lbl);

      const pills = document.createElement('div');
      pills.className = 'bs-aspect-pills';

      for (let j = 0; j < aspect.options.length; j += 1) {
        const opt = aspect.options[j];
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'bs-aspect-pill rpg-touch';
        pill.textContent = opt.label;
        pill.addEventListener('click', function () {
          attempt.compareOriginal = false;
          attempt.selections[aspect.id] = opt.id;
          playSfx('playTap');
          syncWorkshop();
          emitChange('aspect');
        });
        optionBtns.push({ aspectId: aspect.id, optId: opt.id, btn: pill });
        pills.appendChild(pill);
      }

      row.appendChild(pills);
      aspectsBox.appendChild(row);
    }

    ctrlWrap.appendChild(aspectsBox);
    syncWorkshop();

    return {
      update: function (nextState) {
        curState = nextState || curState;
        if (curState.attempt) {
          attempt = cloneAttempt(curState.attempt);
        }
        syncWorkshop();
      },
      destroy: function () {
        containerEl.innerHTML = '';
      }
    };
  }

  // 实时审美共鸣检测（color_tuner 展示甜点封印进度；其他机制绝不提前剧透正确选项）
  function inspectResonance(level, attempt) {
    if (!level || !level.mechanicConfig) {
      return { mode: 'unknown', matchedCount: 0, totalCount: 0, seals: [], allLocked: false, ready: false, summaryText: '' };
    }
    const cfg = level.mechanicConfig;
    const att = attempt || getInitialAttempt(level);

    if (level.mechanicType === 'color_tuner') {
      const vals = att.values || {};
      const ranges = (cfg.targetRule && cfg.targetRule.ranges) || [];
      const ctrlMap = new Map();
      for (let i = 0; i < cfg.controls.length; i += 1) {
        ctrlMap.set(cfg.controls[i].id, cfg.controls[i]);
      }
      const seals = [];
      let matchedCount = 0;
      for (let i = 0; i < ranges.length; i += 1) {
        const r = ranges[i];
        const ctrl = ctrlMap.get(r.controlId);
        const v = Number(vals[r.controlId]);
        const inMin = !Number.isFinite(Number(r.min)) || v >= Number(r.min);
        const inMax = !Number.isFinite(Number(r.max)) || v <= Number(r.max);
        const locked = Number.isFinite(v) && inMin && inMax;
        if (locked) {
          matchedCount += 1;
        }
        seals.push({
          id: r.controlId,
          label: ctrl ? ctrl.label : r.controlId,
          locked: locked
        });
      }
      const diff = cfg.targetRule && cfg.targetRule.minDiff;
      if (diff) {
        const hi = Number(vals[diff.higherId]);
        const lo = Number(vals[diff.lowerId]);
        const req = readMinDiffThreshold(diff);
        const locked = Number.isFinite(hi) && Number.isFinite(lo) && (hi - lo >= req);
        if (locked) {
          matchedCount += 1;
        }
        seals.push({
          id: 'min_diff',
          label: `对比≥${req}`,
          locked: locked
        });
      }
      const totalCount = seals.length;
      const allLocked = totalCount > 0 && matchedCount === totalCount;
      let summaryText = `已锁定 ${matchedCount}/${totalCount} 枚审美封印`;
      if (allLocked) {
        summaryText = totalCount === 2 ? '✦ 双重审美共鸣满格 · 可一击必杀！' : '✦ 审美共鸣满格 · 可一击必杀！';
      } else if (matchedCount === 0) {
        summaryText = '拖动滑块锁定全部审美封印';
      }
      return {
        mode: 'tuner',
        matchedCount: matchedCount,
        totalCount: totalCount,
        seals: seals,
        allLocked: allLocked,
        ready: true,
        summaryText: summaryText
      };
    }

    if (level.mechanicType === 'composition_frame') {
      const selected = cfg.spots.find(function (s) { return s.id === att.selectedSpotId; });
      return {
        mode: 'choice',
        matchedCount: selected ? 1 : 0,
        totalCount: 1,
        seals: [],
        allLocked: false,
        ready: Boolean(selected),
        summaryText: selected ? `🎯 已锁定「${selected.label}」· 点击发动审美破障` : '👆 请先点选画面圆点锁定取景位置'
      };
    }

    if (level.mechanicType === 'visual_choice') {
      const selected = cfg.cards.find(function (c) { return c.id === att.selectedCardId; });
      return {
        mode: 'choice',
        matchedCount: selected ? 1 : 0,
        totalCount: 1,
        seals: [],
        allLocked: false,
        ready: Boolean(selected),
        summaryText: selected ? `🎯 已选定「${selected.title}」· 点击发动审美破障` : '👀 请先点选 1 张方案卡锁定目标'
      };
    }

    const sels = att.selections || {};
    let changedCount = 0;
    for (let i = 0; i < cfg.aspects.length; i += 1) {
      const asp = cfg.aspects[i];
      if (sels[asp.id] && sels[asp.id] !== asp.initialOptionId) {
        changedCount += 1;
      }
    }
    return {
      mode: 'workshop',
      matchedCount: changedCount,
      totalCount: cfg.aspects.length,
      seals: [],
      allLocked: false,
      ready: changedCount > 0,
      summaryText: changedCount === 0
        ? `🛠️ 请至少调整 1 项方案（共 ${cfg.aspects.length} 项）`
        : `🛠️ 已调校 ${changedCount}/${cfg.aspects.length} 项改造方案 · 可随时出招`
    };
  }

  // 实时眼力原理解析（让玩家在拖动滑块与尝试过程中明明白白学美育）
  function inspectLiveInsight(level, attempt) {
    if (!level || !level.mechanicConfig) {
      return '';
    }
    const cfg = level.mechanicConfig;
    const att = attempt || getInitialAttempt(level);

    if (level.id === 1 && level.mechanicType === 'color_tuner') {
      const vals = att.values || {};
      const hue = Number(vals.hue);
      const sat = Number(vals.saturation);
      if (hue > 52) {
        return '❄️ 蓝青色温让人联想到冰雪，往左移向暖橙琥珀色';
      }
      if (hue < 16) {
        return '🔥 偏红容易显得燥热，往右微调到温润的琥珀茶色';
      }
      if (sat > 76) {
        return '⚡ 色温暖了，但高饱和荧光色太刺眼，把第2条往左收柔和';
      }
      if (sat < 42) {
        return '🌫️ 饱和度太低发灰像凉白开，往右补一点琥珀暖意';
      }
      return '✨ 暖琥珀色温 + 适中柔和度 = 温暖高级不刺眼！';
    }

    if (level.mechanicType === 'color_tuner') {
      const evalRes = evaluateColorTuner(level, att);
      return evalRes.passed ? `✨ ${evalRes.feedback}` : `💡 眼力诊脉：${evalRes.feedback}`;
    }

    if (level.mechanicType === 'composition_frame') {
      return '📐 把主角落在三分线交点上，视线顺畅且留白透气';
    }
    if (level.mechanicType === 'visual_choice') {
      return '👀 眯起眼睛看第一眼印象，耐看方案通常更克制有秩序';
    }
    return '🛠️ 改完后可随时点「看原貌」对比改造前后的惊艳变化';
  }

  ArtQuestRPG.BattleStage = {
    getInitialAttempt: getInitialAttempt,
    getPassingAttempt: getPassingAttempt,
    evaluateAttempt: evaluateAttempt,
    inspectResonance: inspectResonance,
    inspectLiveInsight: inspectLiveInsight,
    renderSceneSvg: renderSceneSvg,
    mount: mount
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

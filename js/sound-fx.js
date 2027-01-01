(function (root) {
  'use strict';

  const ArtQuestRPG = root.ArtQuestRPG = root.ArtQuestRPG || {};

  let audioCtx = null;
  let enabled = true;
  let unlocked = false;
  let playCount = 0;
  let lastEvent = '';
  let lastError = '';
  let lastTickMs = 0;

  function getCtor() {
    if (typeof root === 'undefined' || root === null) {
      return null;
    }
    return root.AudioContext || root.webkitAudioContext || null;
  }

  function isSupported() {
    return typeof getCtor() === 'function';
  }

  function ensureContext() {
    if (!isSupported()) {
      lastError = '当前环境不支持 Web Audio API';
      return null;
    }
    if (audioCtx !== null) {
      return audioCtx;
    }
    const Ctor = getCtor();
    try {
      audioCtx = new Ctor();
      lastError = '';
      return audioCtx;
    } catch (err) {
      lastError = `创建音频上下文失败：${err && err.message ? err.message : String(err)}`;
      return null;
    }
  }

  function resumeQuietly(ctx) {
    if (!ctx || ctx.state !== 'suspended' || typeof ctx.resume !== 'function') {
      return;
    }
    try {
      const p = ctx.resume();
      if (p && typeof p.catch === 'function') {
        p.catch(function (err) {
          lastError = `唤醒音频失败：${err && err.message ? err.message : String(err)}`;
        });
      }
    } catch (err) {
      lastError = `唤醒音频异常：${err && err.message ? err.message : String(err)}`;
    }
  }

  function unlock() {
    const ctx = ensureContext();
    if (!ctx) {
      return false;
    }
    resumeQuietly(ctx);
    unlocked = ctx.state === 'running' || ctx.state === 'suspended';
    return true;
  }

  function scheduleNote(ctx, note) {
    const startAt = ctx.currentTime + (note.delay || 0);
    const dur = note.duration || 0.14;
    const peak = note.gain || 0.18;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = note.wave || 'triangle';
    osc.frequency.setValueAtTime(note.freq, startAt);
    if (note.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(note.endFreq, startAt + dur);
    }

    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(peak, startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + dur + 0.02);
  }

  function playSeq(name, notes) {
    if (!enabled) {
      return false;
    }
    const ctx = ensureContext();
    if (!ctx) {
      return false;
    }
    resumeQuietly(ctx);
    try {
      for (let i = 0; i < notes.length; i += 1) {
        scheduleNote(ctx, notes[i]);
      }
      unlocked = true;
      lastEvent = name;
      playCount += 1;
      lastError = '';
      return true;
    } catch (err) {
      lastError = `播放音效 ${name} 失败：${err && err.message ? err.message : String(err)}`;
      return false;
    }
  }

  function playGateOpen() {
    return playSeq('gate_open', [
      { freq: 392.0, duration: 0.18, gain: 0.2, wave: 'triangle', delay: 0 },
      { freq: 493.88, duration: 0.18, gain: 0.2, wave: 'triangle', delay: 0.1 },
      { freq: 587.33, duration: 0.22, gain: 0.22, wave: 'sine', delay: 0.2 },
      { freq: 783.99, duration: 0.4, gain: 0.24, wave: 'sine', delay: 0.31 }
    ]);
  }

  function playTap() {
    return playSeq('tap', [
      { freq: 540, endFreq: 430, duration: 0.06, gain: 0.15, wave: 'triangle' }
    ]);
  }

  function playSliderTick() {
    const now = Date.now();
    if (now - lastTickMs < 70) {
      return false;
    }
    lastTickMs = now;
    return playSeq('tick', [
      { freq: 660, endFreq: 720, duration: 0.038, gain: 0.09, wave: 'sine' }
    ]);
  }

  function playHint() {
    return playSeq('hint', [
      { freq: 587.33, duration: 0.13, gain: 0.17, wave: 'sine', delay: 0 },
      { freq: 880, duration: 0.2, gain: 0.17, wave: 'triangle', delay: 0.08 }
    ]);
  }

  function playResonance() {
    // 审美共鸣满格时的清透双音和弦
    return playSeq('resonance', [
      { freq: 659.25, duration: 0.2, gain: 0.18, wave: 'sine', delay: 0 },
      { freq: 987.77, duration: 0.28, gain: 0.2, wave: 'triangle', delay: 0.06 }
    ]);
  }

  function playShieldBlock() {
    return playSeq('shield_block', [
      { freq: 240, endFreq: 170, duration: 0.14, gain: 0.22, wave: 'sawtooth', delay: 0 },
      { freq: 185, endFreq: 130, duration: 0.18, gain: 0.18, wave: 'triangle', delay: 0.11 }
    ]);
  }

  function playBossDefeat(isFinalDean) {
    // 暴击碎盾低音 + 欢快五音胜利号角
    const notes = [
      { freq: 220, endFreq: 620, duration: 0.09, gain: 0.28, wave: 'sine', delay: 0 },
      { freq: 523.25, duration: 0.15, gain: 0.22, wave: 'triangle', delay: 0.07 },
      { freq: 659.25, duration: 0.15, gain: 0.22, wave: 'triangle', delay: 0.16 },
      { freq: 783.99, duration: 0.18, gain: 0.24, wave: 'triangle', delay: 0.25 },
      { freq: 1046.5, duration: 0.42, gain: 0.26, wave: 'sine', delay: 0.35 }
    ];
    if (isFinalDean) {
      notes.push({ freq: 1318.51, duration: 0.5, gain: 0.25, wave: 'sine', delay: 0.47 });
    }
    return playSeq(isFinalDean ? 'boss_defeat_final' : 'boss_defeat', notes);
  }

  function playCertPop() {
    // “嘣！”一下清脆弹性弹出音效
    return playSeq('cert_pop', [
      { freq: 230, endFreq: 680, duration: 0.09, gain: 0.28, wave: 'sine', delay: 0 },
      { freq: 880, duration: 0.14, gain: 0.2, wave: 'triangle', delay: 0.07 },
      { freq: 1174.66, duration: 0.24, gain: 0.22, wave: 'sine', delay: 0.14 }
    ]);
  }

  function playCoin() {
    return playSeq('coin', [
      { freq: 987.77, duration: 0.09, gain: 0.18, wave: 'sine', delay: 0 },
      { freq: 1318.51, duration: 0.22, gain: 0.2, wave: 'sine', delay: 0.07 }
    ]);
  }

  function isEnabled() {
    return enabled;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    return enabled;
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) {
      unlock();
      playCertPop();
    }
    return enabled;
  }

  function getStatus() {
    return {
      supported: isSupported(),
      enabled: enabled,
      unlocked: unlocked,
      contextState: audioCtx ? audioCtx.state : 'uninitialized',
      lastEvent: lastEvent,
      playCount: playCount,
      lastError: lastError
    };
  }

  if (typeof root !== 'undefined' && root && root.document) {
    const wake = function () {
      if (enabled) {
        unlock();
      }
    };
    root.document.addEventListener('pointerdown', wake, { passive: true });
    root.document.addEventListener('touchstart', wake, { passive: true });
    root.document.addEventListener('keydown', wake, { passive: true });
  }

  ArtQuestRPG.Sound = {
    isSupported: isSupported,
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    toggle: toggle,
    unlock: unlock,
    playGateOpen: playGateOpen,
    playTap: playTap,
    playSliderTick: playSliderTick,
    playHint: playHint,
    playResonance: playResonance,
    playShieldBlock: playShieldBlock,
    playBossDefeat: playBossDefeat,
    playCertPop: playCertPop,
    playCoin: playCoin,
    getStatus: getStatus
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);

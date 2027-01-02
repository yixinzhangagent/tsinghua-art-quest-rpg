(function (root) {
  'use strict';

  const RPG = root.ArtQuestRPG;
  if (!RPG || !RPG.Storage || !RPG.AtlasRank || !RPG.BattleStage || !RPG.Sound || !RPG.Telemetry || !RPG.Share || !RPG.LiveOps) {
    throw new Error('缺少前置模块：请确认 12 个脚本按顺序加载');
  }

  const Storage = RPG.Storage;
  const Atlas = RPG.AtlasRank;
  const Stage = RPG.BattleStage;
  const Sound = RPG.Sound;
  const Telemetry = RPG.Telemetry;
  const Share = RPG.Share;
  const LiveOps = RPG.LiveOps;

  const MAX_LEVEL = RPG.MAX_LEVEL_ID || 200;
  const CORE_GRAD_ID = RPG.CORE_GRAD_LEVEL_ID || 20;
  const MAX_STARS = MAX_LEVEL * 3;
  const SHARE_BONUS_COINS = 30;
  const SHARE_BONUS_EXP = 50;

  const DOMAIN_META = Object.freeze({
    color: { name: '色彩', total: 4 },
    composition: { name: '构图', total: 4 },
    expression: { name: '视觉表达', total: 4 },
    daily: { name: '日常审美', total: 3 },
    history: { name: '院史', total: 2 }
  });

  const appState = {
    save: Storage.loadState(),
    activeTab: 'campus',
    activeChapter: 1,
    activePhase: 1,
    certWallFilter: 'chapter',
    selectedAtlasNodeId: 'color_temp',
    inBattle: false,
    battleLevelId: 1,
    battleAttempt: null,
    battleHintsUsed: 0,
    battleWrongTries: 0,
    battleBossHp: 100,
    battleBossMood: 'idle',
    battleClearedThisRun: false,
    battleWasAllLocked: false,
    battleMount: null,
    certLevelId: 1,
    certRewardExp: 0,
    certRewardCoins: 0,
    certWinningAttempt: null,
    dungeonActiveId: null,
    dungeonRoundIdx: 0,
    dungeonMistakes: 0,
    dungeonFinished: false,
    dungeonFeedback: '',
    dungeonFeedbackHit: false,
    gateAnimOpen: false,
    gateIsReplay: false,
    gateMagicPct: 68,
    gateMagicChimePlayed: false,
    gateMagicDragTracked: false,
    gateAwakenRafId: null,
    shareMode: 'game',
    shareLevelId: null,
    sharePosterUrl: '',
    shareInfo: null,
    incomingChallengeId: null,
    analyticsCloud: null,
    toastTimer: null,
    popTimer: null,
    critFxTimer: null
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function escapeHtml(text) {
    return String(text === null || text === undefined ? '' : text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderStars(count) {
    const safe = Math.max(0, Math.min(3, Number(count) || 0));
    return '★'.repeat(safe) + '☆'.repeat(3 - safe);
  }

  function persist() {
    appState.save = Storage.saveState(appState.save);
  }

  function showToast(message) {
    const el = byId('rpg-toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    if (appState.toastTimer) {
      clearTimeout(appState.toastTimer);
    }
    appState.toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2400);
  }

  function openModal(modalId) {
    const el = byId(modalId);
    if (el) {
      el.hidden = false;
    }
  }

  function closeModal(modalId) {
    const el = byId(modalId);
    if (el) {
      el.hidden = true;
    }
  }

  // ---------------------------------------------------------------------------
  // 顶部状态栏 & 底部导航
  // ---------------------------------------------------------------------------

  function getDisplayRank(clearedCount) {
    if (typeof RPG.getExtendedRankByClearedCount === 'function') {
      return RPG.getExtendedRankByClearedCount(clearedCount);
    }
    return RPG.getRankByClearedCount(clearedCount);
  }

  function getDisplayLevelTargetRank(levelId) {
    if (typeof RPG.getExtendedLevelTargetRank === 'function') {
      return RPG.getExtendedLevelTargetRank(levelId);
    }
    return RPG.getLevelTargetRank(levelId);
  }

  function formatShortRank(rankName) {
    return String(rankName || '小白').replace(/（.*）/, '');
  }

  function renderTopBar() {
    const clearedCount = appState.save.clearedIds.length;
    const rank = getDisplayRank(clearedCount);
    const shortName = formatShortRank(rank.rankName);
    const pct = Math.min(100, Math.round((clearedCount / MAX_LEVEL) * 100));

    byId('hud-rank-badge').textContent = shortName;
    byId('hud-rank-badge').title = rank.rankFullTitle;
    byId('hud-exp-text').textContent = `EXP ${appState.save.exp}`;
    byId('hud-exp-fill').style.width = `${pct}%`;
    const track = byId('hud-exp-fill').parentElement;
    if (track) {
      track.setAttribute('aria-valuenow', String(pct));
    }
    byId('hud-coins').textContent = `🪙${appState.save.coins}`;

    const sndOn = Boolean(appState.save.soundEnabled);
    const sndBtn = byId('btn-sound-toggle');
    sndBtn.textContent = sndOn ? '🔊' : '🔇';
    sndBtn.setAttribute('aria-pressed', sndOn ? 'true' : 'false');

    const streak = Number(appState.save.currentStreak) || 0;
    const streakEl = byId('hud-streak-pill');
    if (streakEl) {
      streakEl.hidden = streak <= 0;
      if (streak > 0) {
        streakEl.textContent = `🔥${streak}`;
      }
    }

    const claimableCount = Atlas.evaluateQuests(appState.save).filter(function (q) { return q.claimable; }).length;
    const navBadge = byId('nav-quest-badge');
    if (navBadge) {
      navBadge.hidden = claimableCount <= 0;
      navBadge.textContent = String(claimableCount);
    }
  }

  function switchTab(tabId) {
    appState.activeTab = tabId;
    appState.inBattle = false;
    byId('view-battle').hidden = true;
    byId('view-hub').hidden = false;

    const panels = document.querySelectorAll('[data-tab-panel]');
    for (let i = 0; i < panels.length; i += 1) {
      const p = panels[i];
      const active = p.getAttribute('data-tab-panel') === tabId;
      p.hidden = !active;
      p.classList.toggle('is-active', active);
    }

    const navBtns = document.querySelectorAll('[data-nav-tab]');
    for (let i = 0; i < navBtns.length; i += 1) {
      const btn = navBtns[i];
      const active = btn.getAttribute('data-nav-tab') === tabId;
      btn.classList.toggle('is-active', active);
      if (active) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    }

    if (tabId === 'campus') renderCampus();
    if (tabId === 'atlas') renderAtlasTab();
    if (tabId === 'rank') renderRankTab();
    if (tabId === 'profile') renderProfileTab();

    if (typeof root.scrollTo === 'function') {
      root.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  // ---------------------------------------------------------------------------
  // Tab 1: 美院闯关
  // ---------------------------------------------------------------------------

  function getNextTargetLevelId() {
    const clearedSet = new Set(appState.save.clearedIds);
    for (let id = 1; id <= MAX_LEVEL; id += 1) {
      if (!clearedSet.has(id)) {
        return id;
      }
    }
    return MAX_LEVEL;
  }

  function countTotalStars() {
    let total = 0;
    const keys = Object.keys(appState.save.levelRecords);
    for (let i = 0; i < keys.length; i += 1) {
      total += Number(appState.save.levelRecords[keys[i]].stars) || 0;
    }
    return total;
  }

  function buildRankRoadmapHtml(clearedCount) {
    const curRank = getDisplayRank(clearedCount);
    if (clearedCount >= MAX_LEVEL) {
      return [
        `<div class="roadmap-head"><span>👑 已登顶【双年总策展人】大满贯</span><span class="roadmap-pct">${MAX_LEVEL} / ${MAX_LEVEL}</span></div>`,
        '<div class="roadmap-bar-track"><div class="roadmap-bar-fill" style="width:100%;"></div></div>',
        `<div class="roadmap-note">可自由刷满 ${MAX_STARS} 星、挑战 5 座秘境副本并收藏 5 款画框</div>`
      ].join('');
    }
    if (clearedCount === 0) {
      return [
        '<div class="roadmap-head"><span>当前：小白 → 连闯 2 关直升【本科一】</span><span class="roadmap-pct">0 / 2</span></div>',
        '<div class="roadmap-bar-track"><div class="roadmap-bar-fill" style="width:8%;"></div></div>',
        '<div class="roadmap-note">第 1 关破冰开眼 · 第 2 关正式升入虚拟清华美院一年级</div>'
      ].join('');
    }
    if (clearedCount === 1) {
      return [
        '<div class="roadmap-head"><span>🔥 临门一脚：再胜第 2 关脱离小白升【本科一】！</span><span class="roadmap-pct">1 / 2</span></div>',
        '<div class="roadmap-bar-track"><div class="roadmap-bar-fill" style="width:52%;"></div></div>',
        '<div class="roadmap-note">已完成破冰首胜 · 立即讨伐死角挤挤怪晋级一年级</div>'
      ].join('');
    }
    const milestones = [
      { target: 6, label: '研究生一', prev: 2 },
      { target: 9, label: '博士候选', prev: 6 },
      { target: 17, label: '虚拟助理教授', prev: 9 },
      { target: 20, label: '虚拟院长（核心毕业）', prev: 17 },
      { target: 40, label: '第2章 · 色彩光影', prev: 20 },
      { target: 60, label: '第3章 · 摄影镜头', prev: 40 },
      { target: 80, label: '第4章 · 平面排版', prev: 60 },
      { target: 100, label: '第5章 · 家居空间', prev: 80 },
      { target: 120, label: '第6章 · 东方器物', prev: 100 },
      { target: 140, label: '第7章 · 穿搭诊断', prev: 120 },
      { target: 160, label: '第8章 · 数字界面', prev: 140 },
      { target: 180, label: '第9章 · 公共艺术', prev: 160 },
      { target: 200, label: '第10章 · 双年总策', prev: 180 }
    ];
    const nextMs = milestones.find(function (m) { return clearedCount < m.target; }) || milestones[milestones.length - 1];
    const nextRank = getDisplayRank(clearedCount + 1);
    const pct = Math.max(6, Math.min(100, Math.round(((clearedCount - nextMs.prev) / (nextMs.target - nextMs.prev)) * 100)));
    const nextShort = formatShortRank(nextRank.rankName);
    const curShort = formatShortRank(curRank.rankName);
    return [
      `<div class="roadmap-head"><span>${escapeHtml(curShort)} → 下一关升【${escapeHtml(nextShort)}】</span><span class="roadmap-pct">${clearedCount} / ${nextMs.target}</span></div>`,
      `<div class="roadmap-bar-track"><div class="roadmap-bar-fill" style="width:${pct}%;"></div></div>`,
      `<div class="roadmap-note">距「${escapeHtml(nextMs.label)}」里程碑还差 ${nextMs.target - clearedCount} 关</div>`
    ].join('');
  }

  function renderLiveOpsCard() {
    const host = byId('liveops-card');
    if (!host) return;
    const checkIn = LiveOps.getCheckInInfo(appState.save);
    const daily = LiveOps.getDailyChallenge(appState.save);
    const vet = LiveOps.getVeteranGiftInfo(appState.save);
    const milestones = LiveOps.evaluateMilestones(appState.save);
    const clearedCount = appState.save.clearedIds.length;
    const msPct = Math.min(100, Math.round((clearedCount / MAX_LEVEL) * 100));

    const vetHtml = vet.eligible && !vet.claimed
      ? [
          '<div class="liveops-veteran-box">',
          '<div class="liveops-veteran-info">',
          `<div class="liveops-veteran-title">🎁 ${escapeHtml(vet.title)}</div>`,
          `<div class="liveops-veteran-desc">老玩家专属 +${vet.rewardCoins}币 / +${vet.rewardExp}EXP，即刻开启大师十卷！</div>`,
          '</div>',
          '<button type="button" class="soft-btn is-gold liveops-compact-btn rpg-touch" id="btn-claim-veteran">立即领取</button>',
          '</div>'
        ].join('')
      : '';

    const cycleHtml = checkIn.cycle.map(function (item) {
      const cls = item.claimed ? ' is-claimed' : (item.isToday ? ' is-today' : '');
      return `<div class="checkin-day-pill${cls}">D${item.day}<strong>${item.claimed ? '✓' : `+${item.coins}`}</strong></div>`;
    }).join('');

    const claimCheckInBtn = checkIn.checkedInToday
      ? '<span class="meta-chip is-sage">今日已签</span>'
      : `<button type="button" class="soft-btn is-primary liveops-compact-btn rpg-touch" id="btn-claim-checkin">签到 +${checkIn.nextReward.coins}币</button>`;

    const dailyLv = RPG.getLevelById(daily.levelId);
    const dailyActionHtml = daily.clearedToday
      ? '<span class="meta-chip is-sage">今日已完成</span>'
      : `<button type="button" class="soft-btn is-gold liveops-compact-btn rpg-touch" id="btn-go-daily" data-daily-level="${daily.levelId}">双倍挑战 →</button>`;

    const visibleMs = milestones.filter(function (m, idx) {
      return m.claimable || (!m.claimed && (idx === 0 || milestones[idx - 1].unlocked));
    }).slice(0, 4);
    const msToShow = visibleMs.length > 0 ? visibleMs : milestones.slice(-4);
    const msChipsHtml = msToShow.map(function (m) {
      if (m.claimable) {
        return `<button type="button" class="milestone-chip is-claimable" data-claim-ms="${escapeHtml(m.id)}">🎁 ${m.requiredCleared}关 +${m.rewardCoins}币</button>`;
      }
      if (m.claimed) {
        return `<span class="milestone-chip is-claimed">✓ ${m.requiredCleared}关</span>`;
      }
      return `<span class="milestone-chip">${m.requiredCleared}关 +${m.rewardCoins}币</span>`;
    }).join('');

    host.innerHTML = [
      '<div class="liveops-head">',
      '<h2 class="liveops-title">画室运营补给</h2>',
      `<span class="meta-chip is-gold">连签 ${checkIn.streakDay} 天</span>`,
      '</div>',
      vetHtml,
      '<div class="liveops-checkin-row">',
      `<div class="liveops-row-head"><span>7天阶梯签到</span>${claimCheckInBtn}</div>`,
      `<div class="checkin-days-grid">${cycleHtml}</div>`,
      '</div>',
      '<div class="liveops-daily-row">',
      '<div class="liveops-daily-info">',
      `<div class="liveops-daily-title">⚡ 今日双倍：第 ${daily.levelId} 关 · ${escapeHtml(dailyLv.title)}</div>`,
      `<div class="liveops-daily-sub">额外悬赏 +${daily.rewardCoins}币 / +${daily.rewardExp}EXP</div>`,
      '</div>',
      dailyActionHtml,
      '</div>',
      '<div class="liveops-milestone-box">',
      `<div class="liveops-row-head"><span>十卷里程碑</span><span class="meta-chip is-purple">${clearedCount} / ${MAX_LEVEL}</span></div>`,
      `<div class="milestone-track"><div class="milestone-track-fill" style="width:${msPct}%;"></div></div>`,
      `<div class="milestone-claim-list">${msChipsHtml}</div>`,
      '</div>'
    ].join('');

    bindLiveOpsButtons(checkIn, daily, vet, milestones);
  }

  function bindLiveOpsButtons(checkIn, daily, vet, milestones) {
    const vetBtn = byId('btn-claim-veteran');
    if (vetBtn) {
      vetBtn.addEventListener('click', function () {
        try {
          appState.save = Storage.claimVeteranGift(appState.save, vet.rewardCoins, vet.rewardExp);
          persist();
          Sound.playCoin();
          Telemetry.track('veteran_gift_claim', { coins: vet.rewardCoins, exp: vet.rewardExp });
          renderTopBar();
          renderCampus();
          showToast(`🎁 已领老玩家开荒礼盒：+${vet.rewardCoins}币 / +${vet.rewardExp}EXP`);
        } catch (err) {
          showToast(err.message);
        }
      });
    }

    const checkInBtn = byId('btn-claim-checkin');
    if (checkInBtn) {
      checkInBtn.addEventListener('click', function () {
        try {
          appState.save = Storage.claimDailyCheckIn(
            appState.save,
            checkIn.todayKey,
            checkIn.nextReward.coins,
            checkIn.nextReward.exp
          );
          persist();
          Sound.playCoin();
          Telemetry.track('checkin_claim', {
            streakDay: checkIn.streakDay + 1,
            coins: checkIn.nextReward.coins,
            exp: checkIn.nextReward.exp
          });
          renderTopBar();
          renderCampus();
          showToast(`✅ 签到成功：+${checkIn.nextReward.coins}币 / +${checkIn.nextReward.exp}EXP`);
        } catch (err) {
          showToast(err.message);
        }
      });
    }

    const dailyBtn = byId('btn-go-daily');
    if (dailyBtn) {
      dailyBtn.addEventListener('click', function () {
        Sound.playTap();
        Telemetry.track('daily_challenge_start', { levelId: daily.levelId });
        startBattle(daily.levelId);
      });
    }

    const msBtns = byId('liveops-card').querySelectorAll('[data-claim-ms]');
    for (let i = 0; i < msBtns.length; i += 1) {
      msBtns[i].addEventListener('click', function () {
        const msId = this.getAttribute('data-claim-ms');
        const ms = milestones.find(function (m) { return m.id === msId; });
        if (!ms) return;
        try {
          appState.save = Storage.claimMilestoneReward(
            appState.save,
            ms.id,
            ms.requiredCleared,
            ms.rewardCoins,
            ms.rewardExp
          );
          persist();
          Sound.playCoin();
          Telemetry.track('milestone_claim', { milestoneId: ms.id, requiredCleared: ms.requiredCleared });
          renderTopBar();
          renderCampus();
          showToast(`🏆 领取「${ms.title}」：+${ms.rewardCoins}币 / +${ms.rewardExp}EXP`);
        } catch (err) {
          showToast(err.message);
        }
      });
    }
  }

  function renderCampus() {
    const clearedCount = appState.save.clearedIds.length;
    const rank = getDisplayRank(clearedCount);
    const totalStars = countTotalStars();
    const nextId = getNextTargetLevelId();
    const allLevels = RPG.getAllLevels();

    byId('campus-gate-hero').innerHTML = RPG.renderAcademyGateSvg({ doorsOpen: true });

    byId('campus-stats-strip').innerHTML = [
      `<span class="hero-stat-chip">职级：${escapeHtml(formatShortRank(rank.rankName))}</span>`,
      `<span class="hero-stat-chip">通关：${clearedCount} / ${MAX_LEVEL}</span>`,
      `<span class="hero-stat-chip">总星：★ ${totalStars} / ${MAX_STARS}</span>`
    ].join('');

    const pillarMeta = [
      { key: 'color', icon: '🎨', label: '色彩' },
      { key: 'composition', icon: '📐', label: '构图' },
      { key: 'expression', icon: '✨', label: '视觉表达' },
      { key: 'daily', icon: '🌿', label: '日常审美' }
    ];
    const skillGrid = byId('campus-skill-grid');
    if (skillGrid) {
      skillGrid.innerHTML = pillarMeta.map(function (pm) {
        const subset = allLevels.filter(function (lv) { return lv.dimension === pm.key; });
        const done = subset.filter(function (lv) { return appState.save.clearedIds.includes(lv.id); }).length;
        const pct = subset.length > 0 ? Math.round((done / subset.length) * 100) : 0;
        return [
          '<div class="skill-pillar">',
          `<div class="skill-pillar-top"><span>${pm.icon} ${pm.label}</span><strong>${done}/${subset.length}</strong></div>`,
          `<div class="skill-pillar-track"><div class="skill-pillar-fill" style="width:${pct}%;"></div></div>`,
          '</div>'
        ].join('');
      }).join('');
    }

    const roadmapEl = byId('campus-rank-roadmap');
    roadmapEl.classList.toggle('is-urgent', clearedCount === 1);
    roadmapEl.classList.toggle('is-dean', clearedCount >= CORE_GRAD_ID);
    roadmapEl.innerHTML = buildRankRoadmapHtml(clearedCount);

    const ctaBtn = byId('btn-continue-battle');
    const isAllCleared = clearedCount >= MAX_LEVEL;
    ctaBtn.hidden = clearedCount < CORE_GRAD_ID;
    if (isAllCleared) {
      ctaBtn.textContent = `🏆 大满贯巡礼：重战第 ${MAX_LEVEL} 关刷星`;
    } else if (clearedCount >= CORE_GRAD_ID) {
      ctaBtn.textContent = `🚀 继续征程：迎战第 ${nextId} 关`;
    }

    renderLiveOpsCard();

    // 当前主战 Boss 聚光卡
    const targetLv = RPG.getLevelById(nextId);
    const spotlightRibbon = clearedCount === 0
      ? '🔥 新生破冰首战 · 约 15 秒直觉通关'
      : (clearedCount === 1
        ? '🎓 升入【本科一】晋级战 · 约 15 秒'
        : (isAllCleared ? '👑 双年总策满星巡礼' : `⚔️ 当前主线讨伐 · 第 ${targetLv.id} 关`));
    const lootLine = isAllCleared
      ? `重战最高 +25 EXP / +5 🪙 · 冲刺 ${MAX_STARS} 星满分`
      : `首通最高 +160 EXP / +25 🪙 · 授「${targetLv.badgeName}」`;
    const spotBtnText = isAllCleared
      ? '重战刷满星'
      : (clearedCount === 0 ? '⚡ 立即调色破冰（第 1 关）' : (clearedCount === 1 ? '🚀 讨伐升本科一（第 2 关）' : `⚔️ 迎战 ${targetLv.bossName}`));

    byId('campus-spotlight-card').innerHTML = [
      `<span class="spotlight-ribbon${clearedCount <= 1 ? ' is-urgent' : ''}">${escapeHtml(spotlightRibbon)}</span>`,
      '<div class="spotlight-main">',
      `<div class="spotlight-avatar is-floating">${RPG.renderMonsterSvg(targetLv.id, isAllCleared ? 'purified' : 'idle', 62)}</div>`,
      '<div class="spotlight-info">',
      `<div class="spotlight-title">第 ${targetLv.id} 关 · ${escapeHtml(targetLv.title)}</div>`,
      `<p class="spotlight-taunt">${escapeHtml(targetLv.bossName)}：“${escapeHtml(targetLv.bossTaunt)}”</p>`,
      `<div class="spotlight-skill-gain">💡 秒懂：${escapeHtml(targetLv.explanation.summary)}</div>`,
      `<div class="spotlight-loot">${escapeHtml(lootLine)}</div>`,
      '</div>',
      '</div>',
      `<button type="button" class="primary-cta spotlight-go-btn rpg-touch" data-spotlight-level="${targetLv.id}">${escapeHtml(spotBtnText)}</button>`
    ].join('');

    const spotBtn = byId('campus-spotlight-card').querySelector('[data-spotlight-level]');
    if (spotBtn) {
      spotBtn.addEventListener('click', function () {
        const lid = Number(this.getAttribute('data-spotlight-level'));
        Sound.playTap();
        startBattle(lid);
      });
    }

    // 十卷章节切换胶囊
    const chapterTabsEl = byId('chapter-tabs');
    if (chapterTabsEl && Array.isArray(RPG.CHAPTERS)) {
      const chHtml = RPG.CHAPTERS.map(function (ch) {
        const doneInCh = appState.save.clearedIds.filter(function (id) {
          return id >= ch.startId && id <= ch.endId;
        }).length;
        const totalInCh = ch.endId - ch.startId + 1;
        const active = ch.id === appState.activeChapter;
        const full = doneInCh >= totalInCh;
        return `<button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}" class="chapter-pill${active ? ' is-active' : ''}${full ? ' is-full' : ''}" data-chapter-id="${ch.id}" title="${escapeHtml(ch.name)}"><span class="chapter-pill-top">${ch.id}卷 ${doneInCh}/${totalInCh}</span><span class="chapter-pill-sub">${escapeHtml(ch.name.slice(0, 4))}</span></button>`;
      }).join('');
      chapterTabsEl.innerHTML = chHtml;
      const chBtns = chapterTabsEl.querySelectorAll('[data-chapter-id]');
      for (let i = 0; i < chBtns.length; i += 1) {
        chBtns[i].addEventListener('click', function () {
          const cid = Number(this.getAttribute('data-chapter-id'));
          appState.activeChapter = cid;
          appState.activePhase = (cid - 1) * 4 + 1;
          Sound.playTap();
          renderCampus();
        });
      }
    }

    // 当前卷对应的 4 期分段切换胶囊
    const phaseStart = (appState.activeChapter - 1) * 4 + 1;
    const phaseEnd = phaseStart + 3;
    if (appState.activePhase < phaseStart || appState.activePhase > phaseEnd) {
      appState.activePhase = phaseStart;
    }
    const chapterPhases = RPG.PHASES.filter(function (p) {
      return p.id >= phaseStart && p.id <= phaseEnd;
    });
    const phaseHtml = chapterPhases.map(function (p) {
      const active = p.id === appState.activePhase;
      const phaseLevels = allLevels.filter(function (lv) { return lv.phase === p.id; });
      const doneInPhase = phaseLevels.filter(function (lv) { return appState.save.clearedIds.includes(lv.id); }).length;
      const full = doneInPhase >= phaseLevels.length && phaseLevels.length > 0;
      const progText = full ? `★ ${doneInPhase}/${phaseLevels.length}` : `${doneInPhase}/${phaseLevels.length}`;
      return `<button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}" class="phase-pill rpg-touch${active ? ' is-active' : ''}${full ? ' is-full' : ''}" data-phase-id="${p.id}"><span>${escapeHtml(p.shortName)}</span><small>${escapeHtml(p.name)}</small><span class="phase-prog">${progText}</span></button>`;
    }).join('');
    byId('phase-tabs').innerHTML = phaseHtml;

    const phaseBtns = byId('phase-tabs').querySelectorAll('[data-phase-id]');
    for (let i = 0; i < phaseBtns.length; i += 1) {
      phaseBtns[i].addEventListener('click', function () {
        appState.activePhase = Number(this.getAttribute('data-phase-id'));
        Sound.playTap();
        renderCampus();
      });
    }

    // 当期 5 只关卡怪
    const levels = allLevels.filter(function (lv) {
      return lv.phase === appState.activePhase;
    });
    const listHtml = levels.map(function (lv) {
      const rec = appState.save.levelRecords[String(lv.id)];
      const cleared = appState.save.clearedIds.includes(lv.id);
      const unlocked = lv.id <= appState.save.highestUnlocked;
      const isCurrent = lv.id === nextId && !cleared;
      const stars = rec ? rec.stars : 0;
      const mood = cleared ? 'purified' : 'idle';
      const dim = RPG.getDimensionMeta(lv.dimension);

      const statusClass = cleared ? ' is-cleared' : (isCurrent ? ' is-current' : (unlocked ? '' : ' is-locked'));
      const btnHtml = !unlocked
        ? '<button type="button" class="boss-card-btn is-locked rpg-touch" disabled>🔒 待解锁</button>'
        : `<button type="button" class="boss-card-btn${cleared ? ' is-replay' : ''} rpg-touch" data-start-level="${lv.id}">${cleared ? '重战刷星' : '⚔️ 讨伐'}</button>`;

      return [
        `<article class="boss-card${statusClass}">`,
        `<div class="boss-card-avatar">${RPG.renderMonsterSvg(lv.id, mood, 48)}</div>`,
        '<div class="boss-card-body">',
        '<div class="boss-card-top">',
        `<span class="lv-num-tag">第${lv.id}关 · ${escapeHtml(dim.name)}</span>`,
        isCurrent ? '<span class="current-flag">当前主战</span>' : '',
        `<span class="boss-card-title">${escapeHtml(lv.title)}</span>`,
        '</div>',
        '<div class="boss-card-sub">',
        `<span>${cleared ? '已净化' : '迷障怪'}：${escapeHtml(lv.bossName)}</span>`,
        `<span class="star-text" aria-label="${stars}星">${renderStars(stars)}</span>`,
        '</div>',
        `<div class="boss-skill-line">💡 ${escapeHtml(lv.explanation.summary)}</div>`,
        '</div>',
        btnHtml,
        '</article>'
      ].join('');
    }).join('');
    byId('level-list').innerHTML = listHtml;

    const startBtns = byId('level-list').querySelectorAll('[data-start-level]');
    for (let i = 0; i < startBtns.length; i += 1) {
      startBtns[i].addEventListener('click', function () {
        const lid = Number(this.getAttribute('data-start-level'));
        Sound.playTap();
        startBattle(lid);
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Tab 2: 图谱副本
  // ---------------------------------------------------------------------------

  function renderAtlasTab() {
    const litIds = Atlas.computeLitNodeIds(appState.save);
    const litSet = new Set(litIds);
    byId('atlas-progress-pill').textContent = `${litIds.length} / 17`;

    // 域满贯徽标
    const domainCounts = { color: 0, composition: 0, expression: 0, daily: 0, history: 0 };
    for (let i = 0; i < Atlas.ATLAS_NODES.length; i += 1) {
      const node = Atlas.ATLAS_NODES[i];
      if (node.status === 'active' && litSet.has(node.id)) {
        domainCounts[node.group] = (domainCounts[node.group] || 0) + 1;
      }
    }
    byId('atlas-domain-badges').innerHTML = Object.keys(DOMAIN_META).map(function (key) {
      const meta = DOMAIN_META[key];
      const cnt = domainCounts[key] || 0;
      const full = cnt >= meta.total;
      return `<span class="domain-badge${full ? ' is-full' : ''}">${full ? '★ ' : ''}${meta.name} ${cnt}/${meta.total}</span>`;
    }).join('');

    // 星图 SVG
    byId('atlas-svg-wrap').innerHTML = Atlas.renderKnowledgeAtlasSvg(appState.save, appState.selectedAtlasNodeId);
    const svgNodes = byId('atlas-svg-wrap').querySelectorAll('[data-node-id]');
    for (let i = 0; i < svgNodes.length; i += 1) {
      svgNodes[i].addEventListener('click', function () {
        const nid = this.getAttribute('data-node-id');
        if (nid) {
          appState.selectedAtlasNodeId = nid;
          Sound.playTap();
          renderAtlasTab();
        }
      });
    }

    // 手机大拇指快捷节点胶囊（同时提供 [data-atlas-node]）
    byId('atlas-node-pills').innerHTML = Atlas.ATLAS_NODES.map(function (node) {
      const isLit = node.status === 'active' && litSet.has(node.id);
      const isSel = node.id === appState.selectedAtlasNodeId;
      const isPend = node.status !== 'active';
      return `<button type="button" class="atlas-chip${isLit ? ' is-lit' : ''}${isSel ? ' is-selected' : ''}${isPend ? ' is-pending' : ''}" data-atlas-node="${escapeHtml(node.id)}">${isLit ? '✦ ' : ''}${escapeHtml(node.shortLabel)}</button>`;
    }).join('');
    const pillBtns = byId('atlas-node-pills').querySelectorAll('[data-atlas-node]');
    for (let i = 0; i < pillBtns.length; i += 1) {
      pillBtns[i].addEventListener('click', function () {
        appState.selectedAtlasNodeId = this.getAttribute('data-atlas-node');
        Sound.playTap();
        renderAtlasTab();
      });
    }

    // 节点详情卡
    const selNode = Atlas.getAtlasNodeById(appState.selectedAtlasNodeId) || Atlas.ATLAS_NODES[0];
    const selLit = selNode.status === 'active' && litSet.has(selNode.id);
    const statusLabel = selNode.status !== 'active' ? '待核实来源' : (selLit ? '已点亮' : '未点亮');
    const chipCls = selNode.status !== 'active' ? '' : (selLit ? ' is-gold' : '');
    byId('atlas-node-detail').innerHTML = [
      `<div class="atlas-detail-title"><span>${escapeHtml(selNode.label)}</span><span class="meta-chip${chipCls}">${statusLabel}</span></div>`,
      `<p class="atlas-detail-summary">${escapeHtml(selNode.summary)}</p>`,
      `<p class="atlas-detail-source">来源：${escapeHtml(selNode.source)}</p>`
    ].join('');

    // 虚拟同窗声明与卡片
    byId('classmate-disclaimer').textContent = Atlas.VIRTUAL_CLASSMATE_DISCLAIMER;
    byId('classmate-cards').innerHTML = Atlas.VIRTUAL_CLASSMATES.map(function (mate) {
      return [
        `<div class="classmate-card" style="background:${mate.softBg}; border-color:${mate.color}55;">`,
        `<div class="classmate-name">${escapeHtml(mate.name)}</div>`,
        `<div class="classmate-role">${escapeHtml(mate.roleLabel)}</div>`,
        `<div style="margin-top:3px;color:var(--ink-muted);">专长：${escapeHtml(mate.specialty)}</div>`,
        '</div>'
      ].join('');
    }).join('');

    // 5 座无限刷副本
    byId('dungeon-list').innerHTML = Atlas.SIDE_DUNGEONS.map(function (d) {
      const rec = appState.save.dungeonRecords[d.id];
      const clears = rec ? rec.clears : 0;
      return [
        '<article class="dungeon-card">',
        `<div class="dungeon-emblem" style="background:${d.monsterColor};">盾</div>`,
        '<div class="dungeon-body">',
        `<div class="dungeon-name">${escapeHtml(d.name)} · ${escapeHtml(d.bossName)}</div>`,
        `<div class="dungeon-sub">已破 ${clears} 次 · 奖 +${d.rewardExp}EXP / +${d.rewardCoins}币</div>`,
        '</div>',
        `<button type="button" class="dungeon-go-btn rpg-touch" data-start-dungeon="${escapeHtml(d.id)}">开战</button>`,
        '</article>'
      ].join('');
    }).join('');

    const dBtns = byId('dungeon-list').querySelectorAll('[data-start-dungeon]');
    for (let i = 0; i < dBtns.length; i += 1) {
      dBtns[i].addEventListener('click', function () {
        const did = this.getAttribute('data-start-dungeon');
        Sound.playTap();
        openDungeon(did);
      });
    }

    // 4 条已核实院史
    byId('history-note').textContent = Atlas.HISTORY_VERIFICATION_NOTE;
    byId('history-list').innerHTML = Atlas.VERIFIED_HISTORY_FACTS.map(function (f) {
      return [
        '<div class="history-item">',
        `<div><span class="history-year">${escapeHtml(f.year)}</span><strong>${escapeHtml(f.title)}</strong></div>`,
        `<div style="margin-top:3px;color:var(--ink);">${escapeHtml(f.summary)}</div>`,
        `<div class="history-src">出处：${escapeHtml(f.source)}</div>`,
        '</div>'
      ].join('');
    }).join('');
  }

  // ---------------------------------------------------------------------------
  // 3 回合破盾副本弹窗
  // ---------------------------------------------------------------------------

  function pickMateForDungeon(dungeon) {
    if (dungeon.dimension === 'color' || dungeon.dimension === 'daily') {
      return Atlas.VIRTUAL_CLASSMATES[0];
    }
    return Atlas.VIRTUAL_CLASSMATES[1];
  }

  function openDungeon(dungeonId) {
    const d = Atlas.getDungeonById(dungeonId);
    if (!d) return;
    appState.dungeonActiveId = dungeonId;
    appState.dungeonRoundIdx = 0;
    appState.dungeonMistakes = 0;
    appState.dungeonFinished = false;
    appState.dungeonFeedback = '';
    appState.dungeonFeedbackHit = false;
    renderDungeonModal();
    openModal('modal-dungeon');
  }

  function renderDungeonModal() {
    const d = Atlas.getDungeonById(appState.dungeonActiveId);
    if (!d) return;
    const mate = pickMateForDungeon(d);
    byId('dungeon-modal-title').textContent = `${d.name} · ${d.bossName}`;

    if (appState.dungeonFinished) {
      const isPerfect = appState.dungeonMistakes === 0;
      const litIds = Atlas.computeLitNodeIds(appState.save);
      const relatedNodes = Atlas.ATLAS_NODES.filter(function (n) {
        return n.unlockDungeonIds.includes(d.id) && litIds.includes(n.id);
      }).map(function (n) { return n.label; }).join('、');

      byId('dungeon-modal-body').innerHTML = [
        '<div class="dungeon-shields"><div class="shield-cell is-broken"></div><div class="shield-cell is-broken"></div><div class="shield-cell is-broken"></div></div>',
        `<div class="dungeon-mate-bubble" style="background:${mate.softBg};"><strong>${escapeHtml(mate.name)}（虚构虚拟同学）：</strong>${escapeHtml(mate.celebrate)}</div>`,
        '<p class="dungeon-prompt" style="text-align:center;">💥 3 盾全破！副本通关！</p>',
        '<div class="cert-reward-row">',
        `<span class="meta-chip is-purple">+${d.rewardExp} EXP</span>`,
        `<span class="meta-chip is-gold">+${d.rewardCoins} 虚拟金币</span>`,
        isPerfect ? '<span class="meta-chip is-sage">完美零失误 +40 排行分</span>' : '<span class="meta-chip">已通关 +80 排行分</span>',
        '</div>',
        relatedNodes ? `<p class="notice-strip" style="text-align:center;">已点亮图谱节点：<strong>${escapeHtml(relatedNodes)}</strong></p>` : '',
        '<div class="cert-btn-row">',
        '<button type="button" class="soft-btn rpg-touch" id="btn-dg-retry">再刷一次</button>',
        '<button type="button" class="primary-cta rpg-touch" id="btn-dg-done">收下战利品</button>',
        '</div>'
      ].join('');

      byId('btn-dg-retry').addEventListener('click', function () {
        openDungeon(d.id);
      });
      byId('btn-dg-done').addEventListener('click', function () {
        closeModal('modal-dungeon');
        renderAtlasTab();
      });
      return;
    }

    const round = d.rounds[appState.dungeonRoundIdx];
    const shieldsHtml = [0, 1, 2].map(function (idx) {
      return `<div class="shield-cell${idx < appState.dungeonRoundIdx ? ' is-broken' : ''}" aria-label="${idx < appState.dungeonRoundIdx ? '已击破护盾' : '剩余护盾'}"></div>`;
    }).join('');

    const optsHtml = round.options.map(function (opt) {
      return `<button type="button" class="dungeon-opt-btn rpg-touch" data-dg-opt="${escapeHtml(opt.id)}">${escapeHtml(opt.label)}</button>`;
    }).join('');

    const fbHtml = appState.dungeonFeedback
      ? `<p class="dungeon-feedback ${appState.dungeonFeedbackHit ? 'is-hit' : 'is-miss'}">${escapeHtml(appState.dungeonFeedback)}</p>`
      : '';

    byId('dungeon-modal-body').innerHTML = [
      `<div class="dungeon-shields">${shieldsHtml}</div>`,
      `<div class="dungeon-mate-bubble" style="background:${mate.softBg};"><strong>${escapeHtml(mate.name)}（虚构虚拟同学）：</strong>${escapeHtml(appState.dungeonRoundIdx === 0 ? mate.greeting : mate.encourage)}</div>`,
      `<div class="meta-chip is-purple" style="display:inline-block;margin-bottom:6px;">${escapeHtml(round.roundTitle)} · ${escapeHtml(round.shieldName)}</div>`,
      `<p class="dungeon-prompt">${escapeHtml(round.prompt)}</p>`,
      `<div class="dungeon-options">${optsHtml}</div>`,
      fbHtml
    ].join('');

    const optBtns = byId('dungeon-modal-body').querySelectorAll('[data-dg-opt]');
    for (let i = 0; i < optBtns.length; i += 1) {
      optBtns[i].addEventListener('click', function () {
        const oid = this.getAttribute('data-dg-opt');
        const picked = round.options.find(function (o) { return o.id === oid; });
        if (!picked) return;
        if (picked.isCorrect) {
          Sound.playHint();
          appState.dungeonFeedbackHit = true;
          appState.dungeonFeedback = picked.feedback;
          appState.dungeonRoundIdx += 1;
          if (appState.dungeonRoundIdx >= d.rounds.length) {
            const isPerfect = appState.dungeonMistakes === 0;
            appState.save = Storage.recordDungeonClear(appState.save, d.id, isPerfect, d.rewardExp, d.rewardCoins);
            persist();
            Telemetry.track('dungeon_clear', { dungeonId: d.id, isPerfect: isPerfect });
            renderTopBar();
            Sound.playBossDefeat(false);
            appState.dungeonFinished = true;
          }
        } else {
          Sound.playShieldBlock();
          appState.dungeonMistakes += 1;
          appState.dungeonFeedbackHit = false;
          appState.dungeonFeedback = `🛡️ 护盾格挡：${picked.feedback}（可重选）`;
        }
        renderDungeonModal();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Tab 3: 任务排行 & 毕业兑币 & 画框装扮坊
  // ---------------------------------------------------------------------------

  function renderRankTab() {
    // A. 任务池
    const quests = Atlas.evaluateQuests(appState.save);
    byId('quest-list').innerHTML = quests.map(function (q) {
      const cls = q.claimable ? ' is-claimable' : (q.claimed ? ' is-claimed' : '');
      let actionHtml = `<span class="quest-btn">${q.progress}/${q.target}</span>`;
      if (q.claimed) {
        actionHtml = '<span class="quest-btn">已领取</span>';
      } else if (q.claimable) {
        actionHtml = `<button type="button" class="quest-btn is-ready rpg-touch" data-claim-quest="${escapeHtml(q.id)}">🎁 领 +${q.rewardExp}EXP +${q.rewardCoins}币</button>`;
      }
      return [
        `<article class="quest-item${cls}">`,
        '<div class="quest-main">',
        `<div class="quest-title"><span>${escapeHtml(q.title)}</span><span class="meta-chip">${escapeHtml(q.category)}</span></div>`,
        `<p class="quest-desc">${escapeHtml(q.desc)}</p>`,
        `<div class="quest-prog">进度：${q.progress} / ${q.target} · 奖励 ${q.rewardExp}EXP / ${q.rewardCoins}币</div>`,
        '</div>',
        actionHtml,
        '</article>'
      ].join('');
    }).join('');

    const claimBtns = byId('quest-list').querySelectorAll('[data-claim-quest]');
    for (let i = 0; i < claimBtns.length; i += 1) {
      claimBtns[i].addEventListener('click', function () {
        const qid = this.getAttribute('data-claim-quest');
        const q = Atlas.getQuestById(qid);
        if (!q) return;
        try {
          appState.save = Storage.claimQuestReward(appState.save, q.id, q.rewardExp, q.rewardCoins);
          persist();
          Sound.playCoin();
          renderTopBar();
          renderRankTab();
          showToast(`已领取「${q.title}」：+${q.rewardExp}EXP +${q.rewardCoins}币`);
        } catch (err) {
          showToast(err.message);
        }
      });
    }

    // B. 离线排行榜
    const board = Atlas.buildLeaderboard(appState.save);
    const bd = board.breakdown;
    byId('ranking-disclaimer').textContent = board.disclaimer;
    byId('score-breakdown').innerHTML = [
      `<div class="score-pill"><span>主线星级分</span><strong>${bd.mainStarScore}</strong></div>`,
      `<div class="score-pill"><span>支线副本分</span><strong>${bd.dungeonScore}</strong></div>`,
      `<div class="score-pill"><span>图谱点亮分</span><strong>${bd.atlasScore}</strong></div>`,
      `<div class="score-pill"><span>任务悬赏分</span><strong>${bd.questScore}</strong></div>`
    ].join('');

    byId('leaderboard-list').innerHTML = board.entries.map(function (entry) {
      return [
        `<div class="lb-row${entry.isPlayer ? ' is-player' : ''}">`,
        `<div class="lb-rank">${entry.rank}</div>`,
        '<div class="lb-body">',
        `<div class="lb-name">${escapeHtml(entry.name)}</div>`,
        `<span class="lb-tag">${escapeHtml(entry.badgeLabel)} · ${escapeHtml(entry.summary)}</span>`,
        '</div>',
        `<div class="lb-score">${entry.totalScore}</div>`,
        '</div>'
      ].join('');
    }).join('');

    // C. 毕业兑币 & 画框装扮坊
    byId('coin-disclaimer').textContent = Atlas.COIN_DISCLAIMER;
    const isGrad = appState.save.clearedIds.length >= CORE_GRAD_ID;
    const availPts = Math.max(0, appState.save.exp - appState.save.exchangedPoints);
    const canExchange = isGrad && availPts >= Storage.POST_GRAD_COST_POINTS;

    byId('postgrad-exchange-box').innerHTML = [
      `<div class="exchange-meta">${isGrad ? '🎓 已满核心 20 关毕业' : `当前已通关 ${appState.save.clearedIds.length}/${CORE_GRAD_ID} 关（满核心 20 关解锁）`} · 可用活跃分：<strong>${availPts}</strong></div>`,
      `<button type="button" class="soft-btn is-gold rpg-touch" id="btn-exchange-coins"${canExchange ? '' : ' disabled'}>每 100 活跃分试行换 10 枚虚拟金币</button>`
    ].join('');

    byId('btn-exchange-coins').addEventListener('click', function () {
      try {
        appState.save = Storage.exchangePostGradCoins(appState.save, availPts);
        persist();
        Sound.playCoin();
        renderTopBar();
        renderRankTab();
        showToast('兑换成功！获得 +10 枚虚拟游戏金币');
      } catch (err) {
        showToast(err.message);
      }
    });

    byId('frame-shop-list').innerHTML = RPG.CERTIFICATE_FRAMES.map(function (frame) {
      const unlocked = appState.save.unlockedFrames.includes(frame.id);
      const equipped = appState.save.equippedFrame === frame.id;
      let btnText = `解锁 (${frame.cost}币)`;
      let btnCls = 'soft-btn is-gold rpg-touch';
      let disabled = appState.save.coins < frame.cost;
      if (equipped) {
        btnText = '使用中';
        btnCls = 'soft-btn rpg-touch';
        disabled = true;
      } else if (unlocked) {
        btnText = '装备';
        btnCls = 'soft-btn is-primary rpg-touch';
        disabled = false;
      }
      return [
        '<div class="frame-item">',
        `<div class="frame-swatch" style="border-color:${frame.border};background:${frame.bg};"></div>`,
        '<div class="frame-body">',
        `<div class="frame-name">${escapeHtml(frame.name)}</div>`,
        `<div class="frame-cost">${frame.cost === 0 ? '默认赠送' : `需 ${frame.cost} 虚拟金币`}</div>`,
        '</div>',
        `<button type="button" class="${btnCls}" data-frame-id="${escapeHtml(frame.id)}"${disabled ? ' disabled' : ''}>${btnText}</button>`,
        '</div>'
      ].join('');
    }).join('');

    const frameBtns = byId('frame-shop-list').querySelectorAll('[data-frame-id]');
    for (let i = 0; i < frameBtns.length; i += 1) {
      frameBtns[i].addEventListener('click', function () {
        const fid = this.getAttribute('data-frame-id');
        try {
          const wasUnlocked = appState.save.unlockedFrames.includes(fid);
          const frameDef = RPG.getFrameTheme(fid);
          appState.save = Storage.unlockOrEquipFrame(appState.save, fid);
          persist();
          if (!wasUnlocked) {
            Telemetry.track('frame_unlock', { frameId: fid, cost: frameDef.cost });
          }
          Sound.playCoin();
          renderTopBar();
          renderRankTab();
          showToast(wasUnlocked ? '已更换证书画框' : '已解锁并装备新画框！');
        } catch (err) {
          showToast(err.message);
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Tab 4: 证书档案
  // ---------------------------------------------------------------------------

  function buildCertWallLevels(allLevels) {
    const filter = appState.certWallFilter;
    if (filter === 'cleared') {
      const clearedSet = new Set(appState.save.clearedIds);
      return allLevels.filter(function (lv) { return clearedSet.has(lv.id); });
    }
    const chId = filter === 'chapter' ? appState.activeChapter : Number(filter);
    const ch = RPG.getChapterById ? RPG.getChapterById(chId) : null;
    if (!ch) {
      return allLevels.slice(0, 20);
    }
    return allLevels.filter(function (lv) { return lv.id >= ch.startId && lv.id <= ch.endId; });
  }

  function renderProfileTab() {
    const clearedCount = appState.save.clearedIds.length;
    const rank = getDisplayRank(clearedCount);
    const frame = RPG.getFrameTheme(appState.save.equippedFrame);
    const totalStars = countTotalStars();

    byId('profile-summary-card').innerHTML = [
      '<div class="profile-hero-top">',
      `<div><div class="profile-rank-title">${escapeHtml(rank.rankFullTitle)}</div><div style="font-size:11.5px;color:var(--ink-muted);">当前画框：${escapeHtml(frame.name)}</div></div>`,
      clearedCount >= CORE_GRAD_ID ? '<button type="button" class="soft-btn is-gold rpg-touch" id="btn-open-dean-wall">院长证</button>' : '',
      '</div>',
      '<div class="profile-stats-grid">',
      `<div class="pstat-box"><div class="pstat-num">${clearedCount}/${MAX_LEVEL}</div><div class="pstat-label">主线通关</div></div>`,
      `<div class="pstat-box"><div class="pstat-num">★ ${totalStars}</div><div class="pstat-label">总星数</div></div>`,
      `<div class="pstat-box"><div class="pstat-num">${appState.save.coins}</div><div class="pstat-label">虚拟金币</div></div>`,
      '</div>'
    ].join('');

    const deanBtn = byId('btn-open-dean-wall');
    if (deanBtn) {
      deanBtn.addEventListener('click', openDeanModal);
    }

    byId('cert-wall-meta').textContent = `${clearedCount} / ${MAX_LEVEL}`;

    const filterEl = byId('cert-wall-filter');
    if (filterEl && Array.isArray(RPG.CHAPTERS)) {
      const filters = [
        { id: 'chapter', label: `当前第${appState.activeChapter}卷` },
        { id: 'cleared', label: `全部已通 (${clearedCount})` }
      ].concat(RPG.CHAPTERS.map(function (ch) {
        return { id: String(ch.id), label: `${ch.id}卷` };
      }));
      filterEl.innerHTML = filters.map(function (f) {
        const active = String(appState.certWallFilter) === f.id;
        return `<button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}" class="cert-filter-pill${active ? ' is-active' : ''}" data-cert-filter="${escapeHtml(f.id)}">${escapeHtml(f.label)}</button>`;
      }).join('');
      const fBtns = filterEl.querySelectorAll('[data-cert-filter]');
      for (let i = 0; i < fBtns.length; i += 1) {
        fBtns[i].addEventListener('click', function () {
          appState.certWallFilter = this.getAttribute('data-cert-filter');
          Sound.playTap();
          renderProfileTab();
        });
      }
    }

    const levels = buildCertWallLevels(RPG.getAllLevels());
    const gridHtml = levels.length === 0
      ? '<p class="notice-strip" style="grid-column:1 / -1;text-align:center;">暂无已通关证书，先去美院闯关点亮第一枚徽章吧！</p>'
      : levels.map(function (lv) {
          const rec = appState.save.levelRecords[String(lv.id)];
          const unlocked = appState.save.clearedIds.includes(lv.id);
          if (!unlocked) {
            return [
              '<div class="cert-tile is-locked">',
              '<div style="font-size:24px;opacity:0.45;">🔒</div>',
              `<div class="cert-tile-title">第 ${lv.id} 关</div>`,
              `<div class="cert-tile-sub">${escapeHtml(lv.title)}</div>`,
              '</div>'
            ].join('');
          }
          return [
            `<button type="button" class="cert-tile is-unlocked rpg-touch" data-open-cert="${lv.id}" style="border-color:${frame.border};background:${frame.bg};">`,
            RPG.renderBadgeSvg(lv.id, 44),
            `<div class="cert-tile-title">第 ${lv.id} 关 · ${escapeHtml(lv.badgeName)}</div>`,
            `<div class="cert-tile-sub"><span class="star-text">${renderStars(rec ? rec.stars : 1)}</span></div>`,
            '</button>'
          ].join('');
        }).join('');
    byId('cert-wall-grid').innerHTML = gridHtml;

    const certBtns = byId('cert-wall-grid').querySelectorAll('[data-open-cert]');
    for (let i = 0; i < certBtns.length; i += 1) {
      certBtns[i].addEventListener('click', function () {
        const lid = Number(this.getAttribute('data-open-cert'));
        openCertModal(lid, 0, 0, true);
      });
    }

    const masterMilestones = Array.isArray(RPG.MASTER_RANK_LADDER)
      ? RPG.MASTER_RANK_LADDER.filter(function (item) {
          return item.clearedCount % 5 === 0 || item.clearedCount === clearedCount || item.clearedCount === MAX_LEVEL;
        })
      : [];
    const ladderItems = RPG.RANK_LADDER.concat(masterMilestones);
    byId('rank-ladder-list').innerHTML = ladderItems.map(function (item) {
      const reached = clearedCount >= item.clearedCount;
      const isCur = clearedCount === item.clearedCount;
      return [
        `<div class="ladder-row${reached ? ' is-reached' : ''}${isCur ? ' is-current' : ''}">`,
        `<span class="ladder-step">${item.clearedCount}关</span>`,
        `<span style="flex:1;">${escapeHtml(item.rankFullTitle)}</span>`,
        `<span>${isCur ? '当前' : (reached ? '✓' : '·')}</span>`,
        '</div>'
      ].join('');
    }).join('');

    const stStatus = Storage.getStatus();
    const warnEl = byId('storage-warning');
    if (stStatus.lastWarning) {
      warnEl.textContent = stStatus.lastWarning;
      warnEl.hidden = false;
    } else {
      warnEl.hidden = true;
    }
  }

  function setProfileToast(msg, isError) {
    const el = byId('profile-status-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('is-err', Boolean(isError));
  }

  // ---------------------------------------------------------------------------
  // 独立打怪战斗视图
  // ---------------------------------------------------------------------------

  function startBattle(levelId) {
    const lv = RPG.getLevelById(levelId);
    appState.inBattle = true;
    appState.battleLevelId = lv.id;
    appState.battleAttempt = Stage.getInitialAttempt(lv);
    appState.battleHintsUsed = 0;
    appState.battleWrongTries = 0;
    appState.battleBossHp = 100;
    appState.battleBossMood = 'idle';
    appState.battleClearedThisRun = false;
    appState.battleWasAllLocked = false;
    appState.activePhase = lv.phase;
    appState.activeChapter = RPG.getChapterByLevelId ? RPG.getChapterByLevelId(lv.id).id : Math.ceil(lv.id / 20);

    const dailyInfo = LiveOps.getDailyChallenge(appState.save);
    Telemetry.track('level_start', {
      levelId: lv.id,
      chapterId: appState.activeChapter,
      isDailyChallenge: dailyInfo.levelId === lv.id
    });

    const critFx = byId('battle-crit-fx');
    if (critFx) {
      critFx.hidden = true;
      critFx.innerHTML = '';
    }

    byId('view-hub').hidden = true;
    byId('view-battle').hidden = false;

    const dim = RPG.getDimensionMeta(lv.dimension);
    byId('battle-level-meta').textContent = `第 ${lv.id} 关 · ${dim.name}`;
    byId('battle-boss-name').textContent = lv.bossName;
    byId('battle-boss-taunt').textContent = lv.bossTaunt;
    byId('battle-task-prompt').textContent = lv.taskPrompt;

    byId('battle-hint-bubble').hidden = true;
    byId('battle-hint-bubble').textContent = '';
    byId('battle-feedback-bubble').hidden = true;
    byId('battle-feedback-bubble').textContent = '';
    byId('battle-feedback-bubble').className = 'battle-feedback-bubble';
    byId('btn-battle-hint').textContent = '💡 提示 (0/2)';
    byId('btn-battle-attack').disabled = false;
    byId('btn-battle-attack').textContent = '⚔️ 发动审美破障';

    syncBossVisual();
    syncBattleResonance();

    if (appState.battleMount && typeof appState.battleMount.destroy === 'function') {
      appState.battleMount.destroy();
    }
    appState.battleMount = Stage.mount(
      byId('battle-stage-mount'),
      lv,
      {
        attempt: appState.battleAttempt,
        showHints: false,
        hintsUsed: 0
      },
      {
        onAttemptChange: function (nextAttempt) {
          appState.battleAttempt = nextAttempt;
          syncBattleResonance();
        }
      }
    );

    if (typeof root.scrollTo === 'function') {
      root.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function syncBattleResonance() {
    if (!appState.inBattle) return;
    const lv = RPG.getLevelById(appState.battleLevelId);
    const res = Stage.inspectResonance(lv, appState.battleAttempt);
    const bar = byId('battle-resonance-bar');
    const bossBar = byId('battle-boss-bar');
    const tauntEl = byId('battle-boss-taunt');
    const atkBtn = byId('btn-battle-attack');

    if (bar) {
      bar.classList.toggle('is-max', Boolean(res.allLocked));
      const insight = typeof Stage.inspectLiveInsight === 'function'
        ? Stage.inspectLiveInsight(lv, appState.battleAttempt)
        : '';
      const insightHtml = insight
        ? `<div class="res-insight-line">${escapeHtml(insight)}</div>`
        : '';
      if (res.mode === 'tuner') {
        const sealsHtml = res.seals.map(function (s) {
          return `<span class="res-seal${s.locked ? ' is-locked' : ''}">${s.locked ? '✦' : '○'} ${escapeHtml(s.label)}</span>`;
        }).join('');
        bar.innerHTML = `<div class="res-seal-row">${sealsHtml}<span>${escapeHtml(res.allLocked ? '共鸣满格！' : `${res.matchedCount}/${res.totalCount}`)}</span></div>${insightHtml}`;
      } else {
        bar.innerHTML = `<div class="res-seal-row"><span>${escapeHtml(res.summaryText)}</span></div>${insightHtml}`;
      }
    }

    if (!appState.battleClearedThisRun) {
      if (res.allLocked && !appState.battleWasAllLocked) {
        Sound.playResonance();
      }
      appState.battleWasAllLocked = Boolean(res.allLocked);

      bossBar.classList.toggle('is-vulnerable', Boolean(res.allLocked));
      if (res.allLocked) {
        tauntEl.textContent = lv.id === 1
          ? '😱 寒冰护盾融化了！别按破障钮！'
          : '😱 审美共鸣满格，护盾即将碎裂！';
        atkBtn.classList.add('is-ultimate');
        atkBtn.textContent = lv.id === 1 ? '💥 共鸣满格 · 一击破冰必杀！' : '💥 共鸣满格 · 发动必杀破障！';
      } else {
        tauntEl.textContent = lv.bossTaunt;
        atkBtn.classList.remove('is-ultimate');
        atkBtn.textContent = '⚔️ 发动审美破障';
      }
    }
  }

  function triggerCritBurstFx() {
    const fx = byId('battle-crit-fx');
    if (!fx) return;
    const sparks = [
      { dx: -112, dy: -66, col: '#DFBC7E' },
      { dx: 118, dy: -54, col: '#9B84AD' },
      { dx: -96, dy: 58, col: '#7EA298' },
      { dx: 102, dy: 64, col: '#C98A77' },
      { dx: -44, dy: -96, col: '#E8CC92' },
      { dx: 52, dy: -92, col: '#FAF4E8' },
      { dx: -136, dy: 4, col: '#B296C2' },
      { dx: 138, dy: 8, col: '#DFBC7E' }
    ].map(function (s) {
      return `<span class="crit-spark" style="--dx:${s.dx}px;--dy:${s.dy}px;background:${s.col};"></span>`;
    }).join('');
    fx.innerHTML = `<div class="crit-slash-beam"></div>${sparks}<div class="crit-dmg-pop">-100 HP 审美暴击！</div>`;
    fx.hidden = false;
    if (appState.critFxTimer) {
      clearTimeout(appState.critFxTimer);
    }
    appState.critFxTimer = setTimeout(function () {
      fx.hidden = true;
      fx.innerHTML = '';
    }, 620);
  }

  function syncBossVisual() {
    const lv = RPG.getLevelById(appState.battleLevelId);
    byId('battle-boss-avatar').innerHTML = RPG.renderMonsterSvg(lv.id, appState.battleBossMood, 44);
    byId('battle-boss-hp-text').textContent = `HP ${appState.battleBossHp}/100`;
    byId('battle-boss-hp-fill').style.width = `${appState.battleBossHp}%`;
    const track = byId('battle-boss-hp-fill').parentElement;
    if (track) {
      track.setAttribute('aria-valuenow', String(appState.battleBossHp));
    }
  }

  function shakeBossBar() {
    const bar = byId('battle-boss-bar');
    bar.classList.remove('is-shake');
    void bar.offsetWidth;
    bar.classList.add('is-shake');
  }

  function handleBattleHint() {
    const lv = RPG.getLevelById(appState.battleLevelId);
    Sound.playHint();
    if (appState.battleHintsUsed < lv.hints.length) {
      appState.battleHintsUsed += 1;
    }
    const idx = Math.max(0, Math.min(lv.hints.length - 1, appState.battleHintsUsed - 1));
    byId('btn-battle-hint').textContent = `💡 提示 (${appState.battleHintsUsed}/2)`;
    const bubble = byId('battle-hint-bubble');
    bubble.textContent = `提示 ${idx + 1}：${lv.hints[idx]}`;
    bubble.hidden = false;

    if (appState.battleMount && typeof appState.battleMount.update === 'function') {
      appState.battleMount.update({
        attempt: appState.battleAttempt,
        showHints: true,
        hintsUsed: appState.battleHintsUsed,
        hintLevel: appState.battleHintsUsed
      });
    }
  }

  function handleBattleAttack() {
    if (appState.battleClearedThisRun) {
      openCertModal(appState.battleLevelId, appState.certRewardExp, appState.certRewardCoins, false);
      return;
    }
    const lv = RPG.getLevelById(appState.battleLevelId);
    const result = Stage.evaluateAttempt(lv, appState.battleAttempt);
    const fb = byId('battle-feedback-bubble');
    fb.hidden = false;

    if (!result.passed) {
      Sound.playShieldBlock();
      const res = Stage.inspectResonance(lv, appState.battleAttempt);
      appState.battleWrongTries += 1;
      appState.battleBossMood = 'hit';
      let partialPrefix = '';
      if (res.mode === 'tuner' && res.matchedCount > 0 && res.totalCount > 0) {
        appState.battleBossHp = Math.min(
          appState.battleBossHp,
          Math.max(30, 100 - Math.round((res.matchedCount / res.totalCount) * 70))
        );
        partialPrefix = `⚡ 已击裂 ${res.matchedCount}/${res.totalCount} 层护盾！`;
      }
      syncBossVisual();
      shakeBossBar();
      appState.save = Storage.recordFailedAttempt(appState.save, lv.id);
      persist();
      Telemetry.track('level_fail', { levelId: lv.id, wrongTries: appState.battleWrongTries });
      fb.className = 'battle-feedback-bubble is-block';
      fb.textContent = partialPrefix
        ? `${partialPrefix}${result.feedback}`
        : `🛡️ 护盾格挡：${result.feedback}`;
      setTimeout(function () {
        if (!appState.battleClearedThisRun && appState.inBattle) {
          appState.battleBossMood = 'idle';
          syncBossVisual();
        }
      }, 420);
      return;
    }

    // 破障暴击通关！
    appState.battleClearedThisRun = true;
    appState.certWinningAttempt = JSON.parse(JSON.stringify(appState.battleAttempt));
    const prevExp = appState.save.exp;
    const prevCoins = appState.save.coins;
    const isReplay = appState.save.clearedIds.includes(lv.id);
    appState.save = Storage.recordLevelClear(
      appState.save,
      lv.id,
      appState.battleHintsUsed,
      appState.battleWrongTries,
      isReplay
    );
    const dailyInfo = LiveOps.getDailyChallenge(appState.save);
    let dailyBonusTriggered = false;
    if (dailyInfo.levelId === lv.id && !dailyInfo.clearedToday) {
      appState.save = Storage.recordDailyChallengeClear(
        appState.save,
        dailyInfo.todayKey,
        dailyInfo.rewardCoins,
        dailyInfo.rewardExp
      );
      dailyBonusTriggered = true;
    }
    persist();
    const gainExp = appState.save.exp - prevExp;
    const gainCoins = appState.save.coins - prevCoins;
    const latestRec = appState.save.levelRecords[String(lv.id)];
    Telemetry.track('level_clear', {
      levelId: lv.id,
      clearedCount: appState.save.clearedIds.length,
      stars: latestRec ? latestRec.stars : 1,
      hintsUsed: appState.battleHintsUsed,
      wrongTries: appState.battleWrongTries,
      isReplay: isReplay,
      dailyBonus: dailyBonusTriggered
    });
    if (dailyBonusTriggered) {
      showToast(`⚡ 今日双倍挑战达成！额外 +${dailyInfo.rewardCoins}币 / +${dailyInfo.rewardExp}EXP`);
    }

    appState.battleBossHp = 0;
    appState.battleBossMood = 'purified';
    byId('battle-boss-bar').classList.remove('is-vulnerable');
    byId('btn-battle-attack').classList.remove('is-ultimate');
    syncBossVisual();
    shakeBossBar();
    renderTopBar();
    triggerCritBurstFx();

    fb.className = 'battle-feedback-bubble is-crit';
    fb.textContent = '💥 审美暴击 -100 HP！';
    byId('btn-battle-attack').disabled = true;

    Sound.playBossDefeat(lv.id === CORE_GRAD_ID || lv.id === MAX_LEVEL);
    if (appState.popTimer) {
      clearTimeout(appState.popTimer);
    }
    appState.popTimer = setTimeout(function () {
      openCertModal(lv.id, gainExp, gainCoins, false);
    }, 520);
  }

  // ---------------------------------------------------------------------------
  // 证书“嘣！”弹窗 & 虚拟院长总策展纪念证
  // ---------------------------------------------------------------------------

  function buildNextLevelHookHtml(levelId) {
    if (levelId >= MAX_LEVEL) {
      return '';
    }
    const nextLv = RPG.getLevelById(levelId + 1);
    const nextRank = getDisplayLevelTargetRank(nextLv.id);
    if (levelId === 1) {
      return [
        '<div class="cert-next-hook-card is-l1-hook">',
        '<div class="cert-rankup-pill">🎓 晋级临门一脚：再胜 1 关正式脱离「小白」！</div>',
        '<div class="cert-leap-strip"><span>小白（审美开眼）</span><span class="leap-arrow">━━▶</span><strong>本科一（虚拟一年级）</strong></div>',
        '<div class="cert-next-preview">',
        `<div class="cert-next-avatar">${RPG.renderMonsterSvg(2, 'idle', 42)}</div>`,
        '<div class="cert-next-info">',
        `<div class="cert-next-title">第 2 关 · ${escapeHtml(nextLv.title)}</div>`,
        `<div class="cert-next-sub">战书：${escapeHtml(nextLv.bossName)} · 📸 点九宫格 15 秒学会神级构图！</div>`,
        '</div>',
        '</div>',
        '</div>'
      ].join('');
    }
    if (levelId === CORE_GRAD_ID) {
      return [
        '<div class="cert-next-hook-card is-l1-hook">',
        '<div class="cert-rankup-pill">🎉 恭喜毕业核心 20 关！已解锁大师九卷（21～200 关）</div>',
        '<div class="cert-leap-strip"><span>虚拟院长</span><span class="leap-arrow">━━▶</span><strong>第2章 · 色彩进阶与光影法则</strong></div>',
        '<div class="cert-next-preview">',
        `<div class="cert-next-avatar">${RPG.renderMonsterSvg(21, 'idle', 42)}</div>`,
        '<div class="cert-next-info">',
        `<div class="cert-next-title">第 21 关 · ${escapeHtml(nextLv.title)}</div>`,
        `<div class="cert-next-sub">前往运营补给还可领取老玩家开荒礼盒！</div>`,
        '</div>',
        '</div>',
        '</div>'
      ].join('');
    }
    const nextShort = formatShortRank(nextRank.rankName);
    return [
      '<div class="cert-next-hook-card">',
      `<div class="cert-rankup-pill">⚔️ 下一战晋升：${escapeHtml(nextRank.rankFullTitle)}</div>`,
      '<div class="cert-next-preview">',
      `<div class="cert-next-avatar">${RPG.renderMonsterSvg(nextLv.id, 'idle', 38)}</div>`,
      '<div class="cert-next-info">',
      `<div class="cert-next-title">第 ${nextLv.id} 关 · ${escapeHtml(nextLv.title)}</div>`,
      `<div class="cert-next-sub">迎战「${escapeHtml(nextLv.bossName)}」 · 晋级${escapeHtml(nextShort)}</div>`,
      '</div>',
      '</div>',
      '</div>'
    ].join('');
  }

  function openCertModal(levelId, rewardExp, rewardCoins, fromArchive) {
    const lv = RPG.getLevelById(levelId);
    const rec = appState.save.levelRecords[String(lv.id)];
    const cert = RPG.buildLevelCertificate(lv, rec, appState.save.equippedFrame);
    appState.certLevelId = lv.id;
    appState.certRewardExp = rewardExp || 0;
    appState.certRewardCoins = rewardCoins || 0;

    const card = byId('cert-card-box');
    card.style.borderColor = cert.frame.border;
    card.style.background = cert.frame.bg;
    card.classList.remove('is-pop');
    void card.offsetWidth;
    card.classList.add('is-pop');

    byId('cert-milestone-banner').textContent = cert.milestoneMessage;

    const rewardsHtml = fromArchive
      ? '<span class="meta-chip is-purple">档案重看纪念证</span>'
      : [
          `<span class="meta-chip is-purple">+${appState.certRewardExp} EXP</span>`,
          `<span class="meta-chip is-gold">+${appState.certRewardCoins} 虚拟金币</span>`,
          cert.stars === 3 ? '<span class="meta-chip is-sage">⚡ 一击开眼满星</span>' : '',
          (Number(appState.save.currentStreak) || 0) > 0 ? `<span class="meta-chip is-rose">🔥 连闯 ${appState.save.currentStreak}</span>` : ''
        ].join('');

    // 通关前后视觉同屏对比卡（明明白白看见自己改出了什么惊艳变化）
    const beforeAttempt = Stage.getInitialAttempt(lv);
    const afterAttempt = (!fromArchive && appState.certWinningAttempt)
      ? appState.certWinningAttempt
      : Stage.getPassingAttempt(lv);
    const compareHtml = [
      '<div class="cert-compare-grid" aria-label="破障前后效果对比">',
      '<div class="cert-compare-item is-before">',
      '<span class="cert-compare-tag">❌ 破障前</span>',
      `<div class="cert-compare-svg">${Stage.renderSceneSvg(lv, beforeAttempt, { isThumbnail: true })}</div>`,
      '</div>',
      '<div class="cert-compare-item is-after">',
      '<span class="cert-compare-tag">✨ 破障后 · 你的作品</span>',
      `<div class="cert-compare-svg">${Stage.renderSceneSvg(lv, afterAttempt, { isThumbnail: true })}</div>`,
      '</div>',
      '</div>'
    ].join('');

    // 通关即领悬赏宝箱（不打断心流，当场爆金币）
    const claimableQuests = fromArchive
      ? []
      : Atlas.evaluateQuests(appState.save).filter(function (q) { return q.claimable; });
    let chestHtml = '';
    if (claimableQuests.length > 0) {
      const totalQExp = claimableQuests.reduce(function (s, q) { return s + q.rewardExp; }, 0);
      const totalQCoins = claimableQuests.reduce(function (s, q) { return s + q.rewardCoins; }, 0);
      const labelTitle = claimableQuests.length === 1
        ? `悬赏达成「${claimableQuests[0].title}」`
        : `达成 ${claimableQuests.length} 项新悬赏`;
      chestHtml = `<button type="button" class="cert-chest-btn rpg-touch" id="btn-cert-claim-chest">🎁 ${escapeHtml(labelTitle)} · 点此开箱领 +${totalQExp} EXP +${totalQCoins} 🪙</button>`;
    }

    const hookHtml = buildNextLevelHookHtml(lv.id);

    byId('cert-modal-body').innerHTML = [
      '<div class="cert-badge-wrap">',
      RPG.renderBadgeSvg(lv.id, 48),
      `<div class="cert-code">${escapeHtml(cert.certificateCode)}</div>`,
      `<h2 class="cert-main-title" id="cert-modal-title">${escapeHtml(cert.certificateTitle)}</h2>`,
      `<div class="star-text" style="font-size:14px;" aria-label="${cert.stars}星">${renderStars(cert.stars)}</div>`,
      `<div class="cert-rank-tag">${escapeHtml(cert.virtualRankTitle)} · ${escapeHtml(cert.knowledgeTitle)}</div>`,
      '</div>',
      `<div class="cert-reward-row">${rewardsHtml}</div>`,
      chestHtml,
      compareHtml,
      '<div class="cert-learn-card">',
      `<p><strong>💡 一句话秒懂：</strong>${escapeHtml(lv.explanation.summary)}</p>`,
      `<p><strong>生活即用：</strong>${escapeHtml(lv.explanation.dailyTip)}</p>`,
      '<details class="studio-details">',
      '<summary class="studio-summary" style="min-height:28px;font-size:11.5px;color:var(--purple-deep);"><span>展开美院小课堂与虚拟声明</span><span>▾</span></summary>',
      `<p style="margin-top:4px;color:var(--ink-muted);font-size:11.5px;">${escapeHtml(lv.explanation.deepNote)}</p>`,
      `<p class="cert-disclaimer-line" style="margin:6px 0 0;">${escapeHtml(RPG.CERT_DISCLAIMER_TEXT)}</p>`,
      '</details>',
      '</div>',
      hookHtml
    ].join('');

    const chestBtn = byId('btn-cert-claim-chest');
    if (chestBtn && claimableQuests.length > 0) {
      chestBtn.addEventListener('click', function () {
        let claimedExp = 0;
        let claimedCoins = 0;
        for (let i = 0; i < claimableQuests.length; i += 1) {
          const q = claimableQuests[i];
          if (!appState.save.claimedQuestIds.includes(q.id)) {
            appState.save = Storage.claimQuestReward(appState.save, q.id, q.rewardExp, q.rewardCoins);
            claimedExp += q.rewardExp;
            claimedCoins += q.rewardCoins;
          }
        }
        persist();
        Sound.playCoin();
        renderTopBar();
        chestBtn.disabled = true;
        chestBtn.classList.add('is-opened');
        chestBtn.textContent = `✨ 宝箱已开启！已入账 +${claimedExp} EXP / +${claimedCoins} 🪙`;
        showToast(`🎁 悬赏宝箱开启：+${claimedExp} EXP +${claimedCoins} 币！`);
      });
    }

    const nextBtn = byId('btn-cert-next');
    nextBtn.classList.remove('is-pulse-cta');
    if (lv.id >= MAX_LEVEL) {
      nextBtn.textContent = '🎓 查看总策展证';
    } else if (lv.id === CORE_GRAD_ID) {
      nextBtn.textContent = '🚀 启程第 21 关';
      nextBtn.classList.add('is-pulse-cta');
    } else if (lv.id === 1) {
      nextBtn.textContent = '🚀 第2关 · 升本科一';
      nextBtn.classList.add('is-pulse-cta');
    } else {
      const nextShort = formatShortRank(getDisplayLevelTargetRank(lv.id + 1).rankName);
      nextBtn.textContent = `⚔️ 第${lv.id + 1}关 · ${nextShort.slice(0, 6)}`;
    }

    Sound.playCertPop();
    openModal('modal-cert');
  }

  function openDeanModal() {
    const frame = RPG.getFrameTheme(appState.save.equippedFrame);
    const totalStars = countTotalStars();
    const clearedCount = appState.save.clearedIds.length;
    const isGrand = clearedCount >= MAX_LEVEL;
    const litCount = Atlas.computeLitNodeIds(appState.save).length;
    const curRank = getDisplayRank(clearedCount);
    byId('dean-modal-body').innerHTML = [
      '<div class="cert-badge-wrap">',
      RPG.renderBadgeSvg(isGrand ? MAX_LEVEL : CORE_GRAD_ID, 74),
      `<div class="cert-code">${isGrand ? 'THAA-RPG-BIENNALE-200' : 'THAA-RPG-DEAN-GRAD-20'}</div>`,
      `<h3 class="cert-main-title">${isGrand ? '双年总策展 · 大满贯纪念证' : '虚拟院长 · 总策展纪念证'}</h3>`,
      `<div class="cert-rank-tag">${escapeHtml(curRank.rankFullTitle)}</div>`,
      '</div>',
      '<div class="cert-reward-row">',
      `<span class="meta-chip is-sage">通关 ${clearedCount} / ${MAX_LEVEL}</span>`,
      `<span class="meta-chip is-gold">总星 ★ ${totalStars} / ${MAX_STARS}</span>`,
      `<span class="meta-chip is-purple">星图 ${litCount} / 17</span>`,
      '</div>',
      `<p class="notice-strip" style="text-align:center;">已使用画框：<strong>${escapeHtml(frame.name)}</strong></p>`,
      `<p class="cert-disclaimer-line">${escapeHtml(RPG.DISCLAIMER_TEXT)}</p>`
    ].join('');
    Sound.playCertPop();
    openModal('modal-dean');
  }

  // ---------------------------------------------------------------------------
  // 开场入校大门仪式弹窗
  // ---------------------------------------------------------------------------

  function stopGateSweepAnim() {
    if (appState.gateAwakenRafId && typeof root.cancelAnimationFrame === 'function') {
      root.cancelAnimationFrame(appState.gateAwakenRafId);
    }
    appState.gateAwakenRafId = null;
  }

  function renderGateMagicFrame(pct, doorsOpen, fromUser) {
    const safePct = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    appState.gateMagicPct = safePct;
    const svgBox = byId('gate-modal-svg');
    svgBox.innerHTML = RPG.renderGateAwakeningSvg(safePct, { doorsOpen: Boolean(doorsOpen) });
    const slider = byId('gate-magic-slider');
    if (slider && slider.value !== String(safePct)) {
      slider.value = String(safePct);
    }
    const statusEl = byId('gate-magic-status');
    if (!statusEl) return;
    if (doorsOpen) {
      statusEl.textContent = '✨ 艺堂大门已启！正在带你直达破冰首战…';
      return;
    }
    if (fromUser && safePct >= 82 && !appState.gateMagicChimePlayed) {
      appState.gateMagicChimePlayed = true;
      Sound.unlock();
      Sound.playResonance();
    }
    if (safePct >= 82) {
      statusEl.textContent = '✨ 审美魔镜全开！准备好亲手破冰了吗？';
    } else if (safePct <= 24) {
      statusEl.textContent = '❌ 刺眼杂乱迷障态 · 向右拖动瞬间唤醒美院！';
    } else {
      statusEl.textContent = '↔ 左右拖动魔镜：看“刺眼杂乱”一秒变“高级耐看”';
    }
  }

  function openGateModal(isReplay) {
    stopGateSweepAnim();
    appState.gateAnimOpen = false;
    appState.gateIsReplay = Boolean(isReplay);
    appState.gateMagicChimePlayed = false;

    const svgBox = byId('gate-modal-svg');
    svgBox.classList.remove('is-opening');
    byId('btn-gate-close').hidden = !isReplay;

    const isFresh = appState.save.clearedIds.length === 0 && !isReplay;
    const enterBtn = byId('btn-gate-enter');
    enterBtn.disabled = false;
    enterBtn.textContent = isFresh
      ? '🚪 推门直接开闯第 1 关（15秒破冰）'
      : '🚪 推开美院大门 · 回到闯关大厅';
    const hubLink = byId('btn-gate-hub');
    if (hubLink) {
      hubLink.hidden = !isFresh;
    }

    renderGateMagicFrame(16, false, false);
    openModal('modal-gate');

    // 打开即播一段 0.9s 的自动惊奇扫光动画（16% → 72%）
    if (typeof root.requestAnimationFrame === 'function') {
      const startTs = root.performance && root.performance.now ? root.performance.now() : Date.now();
      const durationMs = 900;
      const step = function (nowTs) {
        const curTs = typeof nowTs === 'number' ? nowTs : Date.now();
        const t = Math.min(1, Math.max(0, (curTs - startTs) / durationMs));
        const eased = 1 - Math.pow(1 - t, 3);
        const pct = Math.round(16 + (72 - 16) * eased);
        renderGateMagicFrame(pct, false, false);
        if (t < 1 && !byId('modal-gate').hidden && !appState.gateAnimOpen) {
          appState.gateAwakenRafId = root.requestAnimationFrame(step);
        } else {
          appState.gateAwakenRafId = null;
        }
      };
      appState.gateAwakenRafId = root.requestAnimationFrame(step);
    } else {
      renderGateMagicFrame(72, false, false);
    }
  }

  function handleGateEnter() {
    stopGateSweepAnim();
    Sound.unlock();
    Sound.playGateOpen();
    appState.gateAnimOpen = true;
    const svgBox = byId('gate-modal-svg');
    svgBox.classList.add('is-opening');
    renderGateMagicFrame(100, true, false);
    const enterBtn = byId('btn-gate-enter');
    enterBtn.disabled = true;

    const shouldLaunchL1 = appState.save.clearedIds.length === 0 && !appState.gateIsReplay;
    enterBtn.textContent = shouldLaunchL1
      ? '✨ 大门开启 · 直达第 1 关破冰！'
      : '✨ 艺堂大门已启 · 欢迎回来！';

    setTimeout(function () {
      appState.save.gateOpened = true;
      persist();
      Telemetry.track('gate_opened', { isReplay: appState.gateIsReplay });
      closeModal('modal-gate');
      if (shouldLaunchL1) {
        startBattle(1);
        showToast('✨ 已推门入堂 · 第 1 关破冰首战开启！');
      } else {
        renderCampus();
      }
    }, 520);
  }

  // ---------------------------------------------------------------------------
  // 分享海报弹窗 & 匿名数据看板弹窗
  // ---------------------------------------------------------------------------

  function setShareToast(msg, isError) {
    const el = byId('share-status-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('is-err', Boolean(isError));
  }

  function grantShareBonusIfFirst(actionName) {
    const wasRewarded = Boolean(appState.save.firstShareRewarded);
    appState.save = Storage.recordShareReward(appState.save, SHARE_BONUS_COINS, SHARE_BONUS_EXP);
    persist();
    renderTopBar();
    Telemetry.track('share_action', {
      action: actionName,
      mode: appState.shareMode,
      levelId: appState.shareLevelId || 0
    });
    if (!wasRewarded) {
      Sound.playCoin();
      showToast(`🎁 首次分享奖励：+${SHARE_BONUS_COINS}币 / +${SHARE_BONUS_EXP}EXP`);
      const hint = byId('share-reward-hint');
      if (hint) {
        hint.textContent = `已领取首次分享奖励（累计分享 ${appState.save.shareCount} 次）`;
      }
    }
  }

  function openShareModal(mode, levelId) {
    const resolvedMode = mode || 'game';
    const targetLevelId = levelId || (appState.inBattle ? appState.battleLevelId : getNextTargetLevelId());
    const level = RPG.getLevelById(targetLevelId);
    const clearedCount = appState.save.clearedIds.length;
    const rank = getDisplayRank(clearedCount);
    const rankTitle = formatShortRank(rank.rankName);

    appState.shareMode = resolvedMode;
    appState.shareLevelId = targetLevelId;
    appState.shareInfo = Share.buildShareInfo({
      mode: resolvedMode,
      state: appState.save,
      level: level,
      rankTitle: rankTitle
    });
    appState.sharePosterUrl = Share.generatePosterDataUrl({
      state: appState.save,
      level: level,
      rankTitle: rankTitle
    });

    const imgEl = byId('share-poster-img');
    const fbEl = byId('share-poster-fallback');
    if (appState.sharePosterUrl) {
      imgEl.src = appState.sharePosterUrl;
      imgEl.hidden = false;
      fbEl.hidden = true;
    } else {
      imgEl.hidden = true;
      fbEl.hidden = false;
      fbEl.innerHTML = [
        `<div class="share-fallback-rank">${escapeHtml(rank.rankFullTitle)}</div>`,
        `<div class="share-fallback-score">${clearedCount} / ${MAX_LEVEL}</div>`,
        `<div class="share-fallback-note">高光关卡：第 ${level.id} 关 · ${escapeHtml(level.title)}</div>`
      ].join('');
    }

    const hintEl = byId('share-reward-hint');
    if (hintEl) {
      hintEl.textContent = appState.save.firstShareRewarded
        ? `已领取首次分享奖励 · 累计分享 ${appState.save.shareCount} 次`
        : `首次分享可领取 +${SHARE_BONUS_COINS} 虚拟金币 / +${SHARE_BONUS_EXP} 经验`;
    }
    byId('share-copy-preview').textContent = appState.shareInfo.copyText;
    byId('btn-share-download').disabled = !appState.sharePosterUrl;
    setShareToast('', false);

    Telemetry.track('share_open', { mode: resolvedMode, levelId: targetLevelId });
    openModal('modal-share');
  }

  function copyStringWithToast(text, onDone) {
    if (root.navigator && root.navigator.clipboard && typeof root.navigator.clipboard.writeText === 'function') {
      root.navigator.clipboard.writeText(text).then(function () {
        onDone(true);
      }).catch(function () {
        onDone(copyTextFallback(text));
      });
      return;
    }
    onDone(copyTextFallback(text));
  }

  function renderAnalyticsModalBody(cloudState) {
    const body = byId('analytics-modal-body');
    if (!body) return;
    const snap = Telemetry.getSnapshot();
    body.innerHTML = Telemetry.renderAnalyticsPanelHtml(snap, cloudState || appState.analyticsCloud || snap.lastCloud);
  }

  function refreshAnalyticsCloud() {
    Telemetry.fetchCloudCounts().then(function (res) {
      appState.analyticsCloud = res;
      if (!byId('modal-analytics').hidden) {
        renderAnalyticsModalBody(res);
      }
    }).catch(function (err) {
      showToast(`云端统计刷新失败：${err.message || err}`);
    });
  }

  function openAnalyticsModal() {
    Telemetry.track('analytics_open', { clearedCount: appState.save.clearedIds.length });
    renderAnalyticsModalBody(appState.analyticsCloud);
    openModal('modal-analytics');
    refreshAnalyticsCloud();
  }

  function renderChallengeBanner() {
    const banner = byId('challenge-banner');
    if (!banner) return;
    const cid = appState.incomingChallengeId;
    if (!cid) {
      banner.hidden = true;
      return;
    }
    const lv = RPG.getLevelById(cid);
    byId('challenge-banner-text').textContent = `⚔️ 好友战书：邀请你直接挑战第 ${lv.id} 关「${lv.title}」`;
    banner.hidden = false;
  }

  // ---------------------------------------------------------------------------
  // 事件绑定与启动
  // ---------------------------------------------------------------------------

  function renderDisclaimerModal() {
    byId('disclaimer-modal-body').innerHTML = [
      `<p class="notice-strip">${escapeHtml(RPG.DISCLAIMER_TEXT)}</p>`,
      `<p class="notice-strip">${escapeHtml(RPG.CERT_DISCLAIMER_TEXT)}</p>`,
      `<p class="notice-strip">${escapeHtml(Atlas.COIN_DISCLAIMER)}</p>`,
      `<p class="notice-strip">${escapeHtml(Atlas.RANKING_DISCLAIMER)}</p>`,
      `<p class="notice-strip">${escapeHtml(Atlas.VIRTUAL_CLASSMATE_DISCLAIMER)}</p>`
    ].join('');
  }

  function copyTextFallback(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function bindGlobalEvents() {
    // 顶部按钮
    byId('btn-sound-toggle').addEventListener('click', function () {
      const next = Sound.toggle();
      appState.save.soundEnabled = next;
      persist();
      renderTopBar();
      showToast(next ? '已开启画室音效' : '已静音');
    });

    byId('btn-open-disclaimer').addEventListener('click', function () {
      Sound.playTap();
      renderDisclaimerModal();
      openModal('modal-disclaimer');
    });

    byId('btn-open-share').addEventListener('click', function () {
      Sound.playTap();
      openShareModal(appState.inBattle ? 'level' : 'game', appState.inBattle ? appState.battleLevelId : getNextTargetLevelId());
    });

    byId('btn-open-analytics').addEventListener('click', function () {
      Sound.playTap();
      openAnalyticsModal();
    });

    const chAcceptBtn = byId('btn-challenge-accept');
    if (chAcceptBtn) {
      chAcceptBtn.addEventListener('click', function () {
        const cid = appState.incomingChallengeId;
        if (!cid) return;
        appState.incomingChallengeId = null;
        renderChallengeBanner();
        Sound.playTap();
        startBattle(cid);
      });
    }
    const chDismissBtn = byId('btn-challenge-dismiss');
    if (chDismissBtn) {
      chDismissBtn.addEventListener('click', function () {
        appState.incomingChallengeId = null;
        renderChallengeBanner();
      });
    }

    // 底部 4 栏导航
    const navBtns = document.querySelectorAll('[data-nav-tab]');
    for (let i = 0; i < navBtns.length; i += 1) {
      navBtns[i].addEventListener('click', function () {
        const tab = this.getAttribute('data-nav-tab');
        Sound.playTap();
        switchTab(tab);
      });
    }

    // 首页主按钮与重看推门仪式按钮
    byId('btn-hero-replay-gate').addEventListener('click', function () {
      Sound.playTap();
      openGateModal(true);
    });
    byId('btn-continue-battle').addEventListener('click', function () {
      Sound.playTap();
      startBattle(getNextTargetLevelId());
    });

    // 战斗视图按钮
    byId('btn-battle-back').addEventListener('click', function () {
      Sound.playTap();
      switchTab('campus');
    });
    byId('btn-battle-hint').addEventListener('click', handleBattleHint);
    byId('btn-battle-attack').addEventListener('click', handleBattleAttack);

    // 校门「审美魔镜」互动与推门按钮
    byId('btn-gate-enter').addEventListener('click', handleGateEnter);
    byId('btn-gate-hub').addEventListener('click', function () {
      stopGateSweepAnim();
      Sound.playTap();
      appState.save.gateOpened = true;
      persist();
      closeModal('modal-gate');
      renderCampus();
    });
    byId('btn-gate-close').addEventListener('click', function () {
      stopGateSweepAnim();
      closeModal('modal-gate');
    });

    const magicSlider = byId('gate-magic-slider');
    if (magicSlider) {
      magicSlider.addEventListener('input', function () {
        stopGateSweepAnim();
        Sound.playSliderTick();
        if (!appState.gateMagicDragTracked) {
          appState.gateMagicDragTracked = true;
          Telemetry.track('gate_slider_drag', { pct: Number(magicSlider.value) });
        }
        renderGateMagicFrame(Number(magicSlider.value), false, true);
      });
    }

    const magicSvgBox = byId('gate-modal-svg');
    if (magicSvgBox) {
      let draggingMagic = false;
      const updateFromClientX = function (clientX) {
        const rect = magicSvgBox.getBoundingClientRect();
        if (!rect || rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        stopGateSweepAnim();
        renderGateMagicFrame(pct, false, true);
      };
      magicSvgBox.addEventListener('pointerdown', function (ev) {
        if (appState.gateAnimOpen) return;
        draggingMagic = true;
        updateFromClientX(ev.clientX);
      });
      magicSvgBox.addEventListener('pointermove', function (ev) {
        if (!draggingMagic || appState.gateAnimOpen) return;
        updateFromClientX(ev.clientX);
      });
      root.addEventListener('pointerup', function () {
        draggingMagic = false;
      });
    }

    // 声明弹窗
    byId('btn-disclaimer-close').addEventListener('click', function () {
      closeModal('modal-disclaimer');
    });

    // 副本弹窗
    byId('btn-dungeon-close').addEventListener('click', function () {
      closeModal('modal-dungeon');
      renderAtlasTab();
    });

    // 证书弹窗
    byId('btn-cert-close').addEventListener('click', function () {
      closeModal('modal-cert');
      if (appState.inBattle) {
        switchTab('campus');
      } else {
        renderProfileTab();
      }
    });
    byId('btn-cert-replay').addEventListener('click', function () {
      closeModal('modal-cert');
      startBattle(appState.certLevelId);
    });
    byId('btn-cert-share').addEventListener('click', function () {
      Sound.playTap();
      openShareModal('challenge', appState.certLevelId);
    });
    byId('btn-cert-next').addEventListener('click', function () {
      closeModal('modal-cert');
      if (appState.certLevelId >= MAX_LEVEL) {
        openDeanModal();
      } else {
        startBattle(appState.certLevelId + 1);
      }
    });

    // 分享弹窗
    byId('btn-share-close').addEventListener('click', function () {
      closeModal('modal-share');
    });
    byId('btn-share-copy').addEventListener('click', function () {
      const info = appState.shareInfo;
      if (!info) return;
      copyStringWithToast(info.copyText, function (ok) {
        if (ok) {
          grantShareBonusIfFirst('copy_link');
          setShareToast('已复制分享文案与链接', false);
        } else {
          setShareToast('复制失败，请手动长按上方文案复制', true);
        }
      });
    });
    byId('btn-share-challenge').addEventListener('click', function () {
      const lid = appState.shareLevelId || getNextTargetLevelId();
      const lv = RPG.getLevelById(lid);
      const rankTitle = formatShortRank(getDisplayRank(appState.save.clearedIds.length).rankName);
      const challengeInfo = Share.buildShareInfo({
        mode: 'challenge',
        state: appState.save,
        level: lv,
        rankTitle: rankTitle
      });
      byId('share-copy-preview').textContent = challengeInfo.copyText;
      copyStringWithToast(challengeInfo.copyText, function (ok) {
        if (ok) {
          grantShareBonusIfFirst('challenge_link');
          setShareToast(`已复制第 ${lid} 关挑战链接`, false);
        } else {
          setShareToast('复制挑战链接失败，请手动复制', true);
        }
      });
    });
    byId('btn-share-native').addEventListener('click', function () {
      if (!appState.shareInfo) return;
      Share.shareNative(appState.shareInfo).then(function (res) {
        if (res && res.ok) {
          grantShareBonusIfFirst(res.method || 'native');
          setShareToast(res.message || '分享成功', false);
        } else if (res && res.cancelled) {
          setShareToast('已取消分享', false);
        } else {
          setShareToast((res && res.message) || '当前环境不支持系统分享', true);
        }
      }).catch(function (err) {
        setShareToast(`分享异常：${err.message || err}`, true);
      });
    });
    byId('btn-share-download').addEventListener('click', function () {
      if (!appState.sharePosterUrl) {
        setShareToast('当前环境不支持生成 PNG 海报，请使用复制链接', true);
        return;
      }
      const a = document.createElement('a');
      a.href = appState.sharePosterUrl;
      a.download = `tsinghua-art-quest-poster-l${appState.shareLevelId || 1}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      grantShareBonusIfFirst('download_poster');
      setShareToast('已触发海报 PNG 下载', false);
    });

    // 数据看板弹窗
    byId('btn-analytics-close').addEventListener('click', function () {
      closeModal('modal-analytics');
    });
    byId('btn-analytics-refresh').addEventListener('click', function () {
      Sound.playTap();
      refreshAnalyticsCloud();
      showToast('正在刷新云端匿名计数…');
    });
    byId('btn-analytics-export').addEventListener('click', function () {
      const json = Telemetry.exportJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'tsinghua-art-quest-telemetry.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast('已导出匿名统计 JSON');
    });

    // 院长证弹窗
    byId('btn-dean-close').addEventListener('click', function () {
      closeModal('modal-dean');
      switchTab('profile');
    });

    // 档案工具区
    byId('btn-profile-sound-test').addEventListener('click', function () {
      Sound.unlock();
      if (!appState.save.soundEnabled) {
        appState.save.soundEnabled = true;
        Sound.setEnabled(true);
        persist();
        renderTopBar();
      }
      Sound.playBossDefeat(false);
      setProfileToast('已试听胜利音效', false);
    });

    byId('btn-profile-gate').addEventListener('click', function () {
      Sound.playTap();
      openGateModal(true);
    });

    byId('btn-profile-disclaimer').addEventListener('click', function () {
      Sound.playTap();
      renderDisclaimerModal();
      openModal('modal-disclaimer');
    });

    // 存档导出/导入/重置
    byId('btn-export-copy').addEventListener('click', function () {
      const json = Storage.exportSaveJson(appState.save);
      if (root.navigator && root.navigator.clipboard && typeof root.navigator.clipboard.writeText === 'function') {
        root.navigator.clipboard.writeText(json).then(function () {
          setProfileToast('存档 JSON 已复制到剪贴板', false);
        }).catch(function () {
          const ok = copyTextFallback(json);
          setProfileToast(ok ? '存档 JSON 已复制' : '复制失败，请使用下载 JSON', !ok);
        });
      } else {
        const ok = copyTextFallback(json);
        setProfileToast(ok ? '存档 JSON 已复制' : '复制失败，请使用下载 JSON', !ok);
      }
    });

    byId('btn-export-download').addEventListener('click', function () {
      const json = Storage.exportSaveJson(appState.save);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tsinghua-art-quest-rpg-save.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      setProfileToast('已触发存档 JSON 文件下载', false);
    });

    byId('import-file-input').addEventListener('change', function () {
      const file = this.files && this.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        byId('import-json-input').value = String(reader.result || '');
        setProfileToast('已载入文件内容，请点击「确认导入」', false);
      };
      reader.onerror = function () {
        setProfileToast('读取文件失败，请重试', true);
      };
      reader.readAsText(file, 'utf-8');
    });

    byId('btn-import-apply').addEventListener('click', function () {
      const raw = byId('import-json-input').value;
      try {
        const imported = Storage.importSaveJson(raw);
        appState.save = Storage.saveState(imported);
        Sound.setEnabled(appState.save.soundEnabled);
        renderTopBar();
        renderProfileTab();
        Sound.playCertPop();
        setProfileToast('导入成功！存档已同步更新', false);
      } catch (err) {
        setProfileToast(err.message, true);
      }
    });

    byId('btn-reset-open').addEventListener('click', function () {
      Sound.playTap();
      openModal('modal-reset');
    });
    byId('btn-reset-cancel').addEventListener('click', function () {
      closeModal('modal-reset');
    });
    byId('btn-reset-confirm').addEventListener('click', function () {
      appState.save = Storage.resetState();
      Sound.setEnabled(appState.save.soundEnabled);
      closeModal('modal-reset');
      renderTopBar();
      renderProfileTab();
      renderCampus();
      setProfileToast('本机存档已清空重置', false);
      showToast('已重置为全新初始存档');
    });
  }

  function init() {
    Sound.setEnabled(Boolean(appState.save.soundEnabled));
    const nextId = getNextTargetLevelId();
    const nextLv = RPG.getLevelById(nextId);
    appState.activePhase = nextLv.phase;
    appState.activeChapter = RPG.getChapterByLevelId ? RPG.getChapterByLevelId(nextId).id : Math.ceil(nextId / 20);

    Telemetry.initSession({
      app: 'tsinghua-art-quest-rpg',
      clearedCount: appState.save.clearedIds.length
    });

    const incoming = Share.parseIncomingUrl(root.location ? root.location.search : '');
    if (incoming && incoming.challengeLevelId) {
      appState.incomingChallengeId = incoming.challengeLevelId;
      Telemetry.track('challenge_arrival', {
        levelId: incoming.challengeLevelId,
        from: incoming.from || 'link'
      });
    }

    bindGlobalEvents();
    renderChallengeBanner();
    renderTopBar();
    switchTab('campus');

    if (incoming && incoming.challengeLevelId) {
      showToast(`⚔️ 收到第 ${incoming.challengeLevelId} 关好友战书！点击顶部横幅即可迎战`);
    } else if (!appState.save.gateOpened) {
      openGateModal(false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);

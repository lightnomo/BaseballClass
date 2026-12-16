// 球場 SVG 座標（400 x 360 視圖）
const DIAMOND_COORDS = {
  HP:   { x: 200, y: 315 },
  '1B': { x: 282, y: 233 },
  '2B': { x: 200, y: 151 },
  '3B': { x: 118, y: 233 },
  P:    { x: 200, y: 238 },
  C:    { x: 200, y: 336 },
  '1B_POS': { x: 268, y: 200 },
  '2B_POS': { x: 238, y: 160 },
  '3B_POS': { x: 132, y: 200 },
  SS:   { x: 162, y: 160 },
  LF:   { x: 92,  y: 95 },
  CF:   { x: 200, y: 62 },
  RF:   { x: 308, y: 95 },
  '1B_BACKUP': { x: 326, y: 214 },
  '2B_BACKUP': { x: 200, y: 112 },
  '3B_BACKUP': { x: 74,  y: 214 },
  'HP_BACKUP': { x: 200, y: 348 }
};

// 守備位置對應顯示座標
function getPosCoord(posId) {
  if (posId === '1B') return DIAMOND_COORDS['1B_POS'];
  if (posId === '2B') return DIAMOND_COORDS['2B_POS'];
  if (posId === '3B') return DIAMOND_COORDS['3B_POS'];
  return DIAMOND_COORDS[posId];
}

// 遊戲狀態
const state = {
  selectedPos: null,
  stage: 'basic', // 'basic' | 'advanced'
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  unlockedAdvanced: false,
  answered: false,
  history: []
};

// DOM 元素
const screenSelect = document.getElementById('screen-select');
const screenQuiz = document.getElementById('screen-quiz');
const screenSummary = document.getElementById('screen-summary');
const headerActions = document.getElementById('header-actions');
const currentPosBadge = document.getElementById('current-pos-badge');

const positionGrid = document.getElementById('position-grid');
const pickerDiamondWrap = document.getElementById('picker-diamond-wrap');
const quizDiamondWrap = document.getElementById('quiz-diamond-wrap');

const quizProgressText = document.getElementById('quiz-progress-text');
const quizScoreText = document.getElementById('quiz-score-text');
const quizProgressFill = document.getElementById('quiz-progress-fill');
const quizStreakPill = document.getElementById('quiz-streak-pill');
const quizLevelPill = document.getElementById('quiz-level-pill');

const sitConceptTag = document.getElementById('sit-concept-tag');
const sitInningTag = document.getElementById('sit-inning-tag');
const sbOuts = document.getElementById('sb-outs');
const sbBasesText = document.getElementById('sb-bases-text');
const sitBallLegend = document.getElementById('sit-ball-legend');

const questionTitle = document.getElementById('question-title');
const questionBody = document.getElementById('question-body');
const optionsList = document.getElementById('options-list');
const explanationBox = document.getElementById('explanation-box');
const resultBanner = document.getElementById('result-banner');
const expConcept = document.getElementById('exp-concept');
const expDetail = document.getElementById('exp-detail');
const btnNext = document.getElementById('btn-next');
const trophyCaseEl = document.getElementById('trophy-case');
const btnSoundToggle = document.getElementById('btn-sound-toggle');

// =========================================================
// 🔊 Web Audio API 棒球趣味音效系統（免外部音檔、支援靜音切換）
// =========================================================
const SOUND_STORAGE_KEY = 'baseball_sound_enabled_v1';
const SoundFX = {
  ctx: null,
  enabled: localStorage.getItem(SOUND_STORAGE_KEY) !== 'false',

  ensureCtx() {
    if (!this.enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  tone(freq, duration, type = 'sine', volume = 0.14, delay = 0, slideTo = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  },

  playBatCrack() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    // 短促白噪音模擬木棒清脆擊球聲
    const bufferSize = Math.floor(ctx.sampleRate * 0.06);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    const gain = ctx.createGain();
    gain.gain.value = 0.28;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    this.tone(240, 0.07, 'triangle', 0.16, 0, 95);
  },

  playCatchPop() {
    this.tone(180, 0.06, 'sine', 0.16, 0, 75);
    this.tone(520, 0.05, 'triangle', 0.08, 0.02, 220);
  },

  playOutCheer() {
    // 裁判拉弓 OUT! 明亮上揚三音和弦
    this.tone(523.25, 0.11, 'triangle', 0.14, 0);
    this.tone(659.25, 0.11, 'triangle', 0.14, 0.08);
    this.tone(783.99, 0.18, 'triangle', 0.16, 0.16);
    this.tone(1046.5, 0.26, 'sine', 0.14, 0.25);
  },

  playWrongBuzz() {
    // 柔和俏皮的可惜下降音（不刺耳）
    this.tone(330, 0.14, 'triangle', 0.13, 0, 260);
    this.tone(247, 0.22, 'triangle', 0.13, 0.13, 196);
  },

  playGoldUnlock() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, idx === notes.length - 1 ? 0.35 : 0.12, 'triangle', 0.15, idx * 0.075);
    });
  }
};

function updateSoundButtonUI() {
  if (!btnSoundToggle) return;
  btnSoundToggle.textContent = SoundFX.enabled ? '🔊 音效：開' : '🔇 音效：關';
  btnSoundToggle.setAttribute('aria-pressed', String(SoundFX.enabled));
  btnSoundToggle.classList.toggle('is-muted', !SoundFX.enabled);
}

if (btnSoundToggle) {
  updateSoundButtonUI();
  btnSoundToggle.addEventListener('click', () => {
    SoundFX.enabled = !SoundFX.enabled;
    localStorage.setItem(SOUND_STORAGE_KEY, String(SoundFX.enabled));
    updateSoundButtonUI();
    if (SoundFX.enabled) SoundFX.playCatchPop();
  });
}

// =========================================================
// 🏆 9 個守備位置「金手套圖鑑」存檔系統
// =========================================================
const MEDAL_STORAGE_KEY = 'baseball_defense_medals_v1';
const MEDAL_RANK = { none: 0, bronze: 1, silver: 2, gold: 3 };
const MEDAL_META = {
  none:   { icon: '🧤', label: '未解鎖', cls: 'tier-none' },
  bronze: { icon: '🥉', label: '銅手套', cls: 'tier-bronze' },
  silver: { icon: '🥈', label: '銀手套', cls: 'tier-silver' },
  gold:   { icon: '🏆', label: '金手套', cls: 'tier-gold' }
};

function loadMedals() {
  try {
    const raw = localStorage.getItem(MEDAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveMedals(medals) {
  try {
    localStorage.setItem(MEDAL_STORAGE_KEY, JSON.stringify(medals));
  } catch (e) {
    // 忽略無痕模式儲存錯誤
  }
}

function recordPositionMedal(posId, score, total, unlockedAdvanced) {
  let newTier = 'none';
  if (unlockedAdvanced && score === total) {
    newTier = 'gold';
  } else if (unlockedAdvanced) {
    newTier = 'silver';
  } else if (score >= 3) {
    newTier = 'bronze';
  }

  const medals = loadMedals();
  const prev = medals[posId] || { tier: 'none', bestScore: 0, bestTotal: 5 };
  const improvedTier = MEDAL_RANK[newTier] > MEDAL_RANK[prev.tier];
  const finalTier = improvedTier ? newTier : prev.tier;
  const bestScore = Math.max(prev.bestScore || 0, score);
  const bestTotal = Math.max(prev.bestTotal || 5, total);

  medals[posId] = { tier: finalTier, bestScore, bestTotal };
  saveMedals(medals);
  return { newTier, finalTier, improvedTier };
}

function renderTrophyCase() {
  if (!trophyCaseEl) return;
  const medals = loadMedals();
  const goldCount = POSITIONS.filter((p) => (medals[p.id]?.tier || 'none') === 'gold').length;
  const earnedCount = POSITIONS.filter((p) => (medals[p.id]?.tier || 'none') !== 'none').length;

  const masterBanner = goldCount === POSITIONS.length
    ? `<div class="trophy-master-banner">👑 傳奇達成！${POSITIONS.length} 個位置全數獲得金手套，你就是球隊的守備與跑壘總教練！</div>`
    : '';

  const resetBtnHtml = earnedCount > 0
    ? `<button id="btn-reset-medals" class="btn-reset-medals" type="button">↺ 重置圖鑑</button>`
    : '';

  trophyCaseEl.innerHTML = `
    <div class="trophy-header">
      <div class="trophy-title">🏆 金手套收集圖鑑</div>
      <div class="trophy-header-right">
        <div class="trophy-progress-text">已收集金手套：${goldCount} / ${POSITIONS.length}（已點亮 ${earnedCount} / ${POSITIONS.length} 項目）</div>
        ${resetBtnHtml}
      </div>
    </div>
    ${masterBanner}
    <div class="trophy-grid">
      ${POSITIONS.map((p) => {
        const tier = medals[p.id]?.tier || 'none';
        const meta = MEDAL_META[tier];
        return `
          <button class="trophy-slot ${meta.cls}" type="button" data-pos="${p.id}" title="點擊挑戰 ${p.name}">
            <div class="trophy-icon">${meta.icon}</div>
            <div class="trophy-pos">${p.id} ${p.name.replace('手', '')}</div>
            <div class="trophy-tier-label">${meta.label}</div>
          </button>
        `;
      }).join('')}
    </div>
  `;

  const btnResetMedals = document.getElementById('btn-reset-medals');
  if (btnResetMedals) {
    btnResetMedals.addEventListener('click', () => {
      if (window.confirm('確定要重置所有 9 個守備位置的金手套收集進度嗎？')) {
        try {
          localStorage.removeItem(MEDAL_STORAGE_KEY);
        } catch (e) {
          // 忽略錯誤
        }
        SoundFX.playCatchPop();
        renderTrophyCase();
        renderPositionGrid();
      }
    });
  }

  trophyCaseEl.querySelectorAll('.trophy-slot').forEach((slot) => {
    slot.addEventListener('click', () => startQuizForPosition(slot.dataset.pos));
  });
}

// 根據選項文字推論球場上的守備／跑壘動作
function inferActionFromOption(optionText, q) {
  if (q.position === 'BR') {
    const clauses = optionText
      .split(/[，,；;。！!]/)
      .map((s) => s.trim())
      .filter((s) => s && !/^(不要|別|千萬不|絕對不|不可)/.test(s));
    const activeText = clauses.join('，') || optionText;
    const bases = q.bases || {};

    let sprintFrom = 'HP';
    if (/三壘跑者/.test(q.question) || (bases.third && !bases.first && !bases.second)) {
      sprintFrom = '3B';
    } else if (/二壘跑者/.test(q.question) || (bases.second && !bases.first)) {
      sprintFrom = '2B';
    } else if (/一壘跑者/.test(q.question) || bases.first) {
      sprintFrom = '1B';
    }

    let sprintTo = sprintFrom;
    let label = '跑壘判斷';
    if (/衝本壘|回本壘|跑回本壘|進本壘|得分|衝向本壘/.test(activeText)) {
      sprintTo = 'HP';
      label = '全力衝回本壘';
    } else if (/衝三壘|上三壘|跑向三壘|進佔三壘|跑三壘|直衝三壘/.test(activeText)) {
      sprintTo = '3B';
      label = '推進上三壘';
    } else if (/回三壘|退回三壘|踩三壘/.test(activeText)) {
      sprintTo = '3B';
      label = '回三壘踩壘';
    } else if (/衝二壘|上二壘|跑向二壘|繞過一壘|進佔二壘|盜二壘/.test(activeText)) {
      sprintTo = '2B';
      label = '推進上二壘';
    } else if (/回二壘|退回二壘|踩二壘/.test(activeText)) {
      sprintTo = '2B';
      label = '回二壘踩壘';
    } else if (/衝過一壘|跑向一壘|衝一壘|全力跑|橘色|界外安全壘包|踏一壘|踩一壘/.test(activeText)) {
      sprintTo = '1B';
      label = '全力衝過一壘';
    } else if (/回一壘|退回一壘/.test(activeText)) {
      sprintTo = '1B';
      label = '快速退回一壘';
    } else if (/一半|Halfway|中間|停在半路/i.test(activeText)) {
      sprintTo = sprintFrom === '1B' ? '2B' : sprintFrom === '2B' ? '3B' : 'HP';
      label = '離壘一半觀察';
    } else if (/留在|原地|踩在|不動|等接殺/.test(activeText)) {
      sprintTo = sprintFrom;
      label = '踩壘待命';
    }

    return {
      isBaserunner: true,
      optionText,
      sprintFrom,
      sprintTo,
      movePt: null,
      throwTo: null,
      callout: null,
      summaryLabel: label
    };
  }

  const posPt = getPosCoord(q.position) || DIAMOND_COORDS[q.position];
  const clauses = optionText
    .split(/[，,；;。！!]/)
    .map((s) => s.trim())
    .filter((s) => s && !/^(不傳|不要傳|不用傳|別傳|放棄|沒機會|不要接|不接|不要|千萬不|絕對不)/.test(s));
  const activeText = clauses.join('，') || optionText;

  let movePt = null;
  let throwTo = null;
  let callout = null;
  const parts = [];

  // 1. 喊聲 / 指揮
  if (/「我來|「我有|My ball|Mine|喊聲/i.test(activeText)) {
    callout = 'My ball!';
    parts.push('喊聲接球');
  } else if (/看不到|Lost it/.test(activeText)) {
    callout = '看不到！';
    parts.push('喊聲求援');
  } else if (/指揮/.test(activeText)) {
    callout = '指揮！';
    parts.push('大聲指揮');
  }

  // 2. 補位 / 移動 / 踩壘 / 跑往壘包或隊友方向
  if (/補位.*本壘|本壘後方|本壘補位/.test(activeText)) {
    movePt = DIAMOND_COORDS['HP_BACKUP'];
    parts.push('補位本壘後方');
  } else if (/補位.*一壘|一壘後方|一壘補位/.test(activeText) && !/交給/.test(activeText)) {
    movePt = /壘包/.test(activeText) ? DIAMOND_COORDS['1B'] : DIAMOND_COORDS['1B_BACKUP'];
    parts.push(/壘包/.test(activeText) ? '補位一壘' : '補位一壘後方');
  } else if (/補位.*三壘|三壘後方|三壘補位/.test(activeText)) {
    movePt = /壘包/.test(activeText) ? DIAMOND_COORDS['3B'] : DIAMOND_COORDS['3B_BACKUP'];
    parts.push(/壘包/.test(activeText) ? '補位三壘' : '補位三壘後方');
  } else if (/補位.*二壘|二壘後方|二壘補位/.test(activeText)) {
    movePt = /壘包/.test(activeText) ? DIAMOND_COORDS['2B'] : DIAMOND_COORDS['2B_BACKUP'];
    parts.push(/壘包/.test(activeText) ? '補位二壘' : '補位二壘後方');
  } else if (/(衝回|回到|回|跑去|跑回|跑向|趕往|踩|站回|站在|看管|守住|守在).{0,4}一壘/.test(activeText)) {
    movePt = DIAMOND_COORDS['1B'];
    parts.push('衝回一壘壘包');
  } else if (/(往|跑向|跑去|靠近|協助).{0,4}二壘手/.test(activeText)) {
    movePt = {
      x: Math.round((posPt.x + DIAMOND_COORDS['2B_POS'].x) / 2),
      y: Math.round((posPt.y + DIAMOND_COORDS['2B_POS'].y) / 2)
    };
    parts.push('往二壘手方向移動');
  } else if (/(衝回|回到|回|跑去|跑回|跑向|趕往|進|踩|站回|站在|看管|守住|守在).{0,4}二壘/.test(activeText)) {
    movePt = DIAMOND_COORDS['2B'];
    parts.push('跑向二壘壘包');
  } else if (/(衝回|回到|回|跑去|跑回|跑向|趕往|踩|站回|站在|看管|守住|守在).{0,4}三壘/.test(activeText)) {
    movePt = DIAMOND_COORDS['3B'];
    parts.push('跑向三壘壘包');
  } else if (/(衝回|回到|回|跑去|跑回|跑向|趕往|踩|站回|站在|看管|守住|守在).{0,4}本壘/.test(activeText)) {
    movePt = DIAMOND_COORDS['HP'];
    parts.push('跑向本壘');
  } else if (/(往|跑向|跑去|靠近).{0,4}游擊/.test(activeText)) {
    movePt = DIAMOND_COORDS['SS'];
    parts.push('往游擊方向移動');
  } else if (/(往|跑向|跑去|靠近).{0,4}投手/.test(activeText)) {
    movePt = DIAMOND_COORDS['P'];
    parts.push('往投手丘移動');
  } else if (/退深|退後|全壘打牆|警戒區/.test(activeText) && !/原地/.test(activeText)) {
    // 往外野退後
    const dx = posPt.x - 200;
    const dy = posPt.y - 315;
    const len = Math.hypot(dx, dy) || 1;
    movePt = {
      x: Math.max(45, Math.min(355, Math.round(posPt.x + (dx / len) * 28))),
      y: Math.max(36, Math.min(335, Math.round(posPt.y + (dy / len) * 28)))
    };
    parts.push('退後防守');
  } else if (/前衝|往前衝|衝前|撲接|擋球|擋下|迎球|追球|去接|趨前/.test(activeText) && !/原地/.test(activeText)) {
    const target = (q.ball && q.ball.to && (getPosCoord(q.ball.to) || DIAMOND_COORDS[q.ball.to])) || DIAMOND_COORDS.HP;
    const tx = target.x === posPt.x && target.y === posPt.y ? DIAMOND_COORDS.HP.x : target.x;
    const ty = target.x === posPt.x && target.y === posPt.y ? DIAMOND_COORDS.HP.y : target.y;
    const dx = tx - posPt.x;
    const dy = ty - posPt.y;
    const len = Math.hypot(dx, dy) || 1;
    const step = Math.min(28, len * 0.5);
    movePt = {
      x: Math.round(posPt.x + (dx / len) * step),
      y: Math.round(posPt.y + (dy / len) * step)
    };
    parts.push(/撲/.test(activeText) ? '飛撲搶接' : '前衝迎球');
  } else if (/中右外野|中左外野|中外野/.test(activeText) && /移動|靠攏|讓|跑/.test(activeText)) {
    movePt = { x: Math.round((posPt.x + DIAMOND_COORDS.CF.x) / 2), y: Math.round((posPt.y + DIAMOND_COORDS.CF.y) / 2) };
    parts.push('往中外野移動');
  } else if (/往內野|內野.*移動|邊線/.test(activeText) && /移動|跑|衝/.test(activeText)) {
    movePt = { x: Math.round((posPt.x + 200) / 2), y: Math.round((posPt.y + 190) / 2) };
    parts.push('往內野靠攏');
  }

  // 3. 傳球 / 轉傳 / 牽制目標（排除「準備接隊友轉傳」或「預防隊友暴傳」這類被動描述）
  const throwText = activeText.replace(/(準備接|接應|預防|防止|避免).{0,10}(轉傳|回傳|暴傳|傳球)/g, '');
  if (/(傳|回傳|長傳|轉傳|短傳|甩|丟|給|吊傳|牽制|封殺|阻殺|抓)/.test(throwText)) {
    if (/(傳|回傳|吊傳|長傳|丟|甩|給).{0,6}(本壘|捕手)/.test(throwText) || /本壘封殺|阻殺本壘|直傳本壘/.test(throwText)) {
      throwTo = 'HP';
      parts.push('傳向本壘');
    } else if (/(傳|回傳|長傳|轉傳|短傳|丟|甩|給|牽制).{0,6}一壘/.test(throwText)) {
      throwTo = '1B';
      parts.push(/牽制/.test(throwText) ? '牽制一壘' : '傳向一壘');
    } else if (/(傳|回傳|長傳|轉傳|短傳|丟|甩|給|牽制).{0,6}二壘/.test(throwText)) {
      throwTo = '2B';
      parts.push(/牽制/.test(throwText) ? '牽制二壘' : '傳向二壘');
    } else if (/(傳|回傳|長傳|轉傳|短傳|丟|甩|給|牽制).{0,6}三壘/.test(throwText)) {
      throwTo = '3B';
      parts.push(/牽制/.test(throwText) ? '牽制三壘' : '傳向三壘');
    } else if (/(傳|給).{0,5}游擊/.test(throwText)) {
      throwTo = 'SS';
      parts.push('傳給游擊手');
    } else if (/(傳|給|交給).{0,5}投手/.test(throwText) && !/把一壘交給/.test(throwText)) {
      throwTo = 'P';
      parts.push('傳給投手');
    } else if (/Cut-off|Relay|轉傳|中繼/i.test(throwText)) {
      if (q.bases && (q.bases.third || q.bases.second)) {
        throwTo = 'HP';
        parts.push('經 Cut-off 傳本壘');
      } else {
        throwTo = '2B';
        parts.push('經轉傳回二壘');
      }
    }
  }

  if (parts.length === 0) {
    if (/原地|不動|留在|等/.test(activeText)) {
      parts.push('原地待機觀察');
    } else {
      parts.push('執行守備判斷');
    }
  }

  return {
    optionText,
    movePt,
    throwTo,
    callout,
    summaryLabel: parts.slice(0, 2).join(' → ')
  };
}

// 推論選項導致的比賽結果（OUT / 雙殺 / SAFE / 失分 / 守住）
function inferPlayOutcome(optionText, q, isOptionCorrect, action) {
  if (q.position === 'BR') {
    const sFrom = action.sprintFrom || '1B';
    const sTo = action.sprintTo || sFrom;
    if (isOptionCorrect) {
      if (sTo === 'HP' && sFrom !== 'HP') {
        return {
          type: 'out',
          stampText: '得分! +1分',
          detailText: '安全跑回本壘得分',
          atBase: 'HP',
          sprintFrom: sFrom,
          sprintTo: sTo
        };
      }
      return {
        type: 'out',
        stampText: 'SAFE! 成功',
        detailText: '正確跑壘判斷，安全保住／推進壘包',
        atBase: sTo,
        sprintFrom: sFrom !== sTo ? sFrom : null,
        sprintTo: sFrom !== sTo ? sTo : null
      };
    }

    if (/雙殺|Double Play/i.test(optionText)) {
      return {
        type: 'scored',
        stampText: '雙殺 OUT!',
        detailText: '跑壘判斷失誤導致雙殺出局',
        atBase: sTo,
        sprintFrom: sFrom !== sTo ? sFrom : null,
        sprintTo: sFrom !== sTo ? sTo : null
      };
    }
    if (/錯失|放棄|停|慢|看球/.test(optionText)) {
      return {
        type: 'safe',
        stampText: '錯失機會!',
        detailText: '猶豫或太慢起跑，錯失安全進壘機會',
        atBase: sFrom
      };
    }
    return {
      type: 'scored',
      stampText: 'OUT! 被抓到',
      detailText: '跑壘失誤在壘間被封殺或觸殺出局',
      atBase: sTo,
      sprintFrom: sFrom !== sTo ? sFrom : null,
      sprintTo: sFrom !== sTo ? sTo : null
    };
  }

  const fullText = `${optionText} ${q.title || ''} ${q.concept || ''}`;
  const bases = q.bases || {};
  const defaultTarget = action.throwTo || (q.ball && q.ball.to) || q.position;

  if (isOptionCorrect) {
    if (/雙殺|Double Play/i.test(optionText) || (/雙殺/.test(fullText) && action.throwTo)) {
      return {
        type: 'double_play',
        stampText: '雙殺 OUT!',
        detailText: '完成雙殺守備',
        atBase: action.throwTo || '2B'
      };
    }
    if (/接殺|出局|封殺|阻殺|觸殺|牽制|抓到|抓下|抓跑者|抓一壘|抓二壘|抓三壘|抓本壘|結束半局|結束這局|結束比賽/.test(optionText)) {
      return {
        type: 'out',
        stampText: 'OUT! 出局',
        detailText: '成功抓到出局數',
        atBase: defaultTarget
      };
    }
    if (/補位|擋|止血|不讓|阻止|保護|守住|讓出|喊聲|退/.test(optionText)) {
      return {
        type: 'prevented',
        stampText: '守住局面!',
        detailText: '有效防堵跑者推進與失分',
        atBase: action.movePt ? 'MOVE' : q.position
      };
    }
    return {
      type: 'out',
      stampText: '✓ 守備成功',
      detailText: '做出正確戰術判斷',
      atBase: defaultTarget
    };
  }

  // 錯誤選項的後果推論
  if (
    (bases.third && action.throwTo && action.throwTo !== 'HP') ||
    (bases.third && /不接|放棄|原地|不動|讓|慢|假裝/.test(optionText)) ||
    /得分|追平分|再見分|回本壘/.test(q.question || '')
  ) {
    return {
      type: 'scored',
      stampText: '失分! -1分',
      detailText: '跑者趁機跑回本壘得分',
      atBase: 'HP',
      sprintFrom: bases.third ? '3B' : bases.second ? '2B' : null,
      sprintTo: 'HP'
    };
  }

  if (/漏|暴傳|撞|撲空|失誤|掉進死球區|白線/.test(optionText)) {
    const advFrom = bases.second ? '2B' : bases.first ? '1B' : 'HP';
    const advTo = bases.second ? '3B' : bases.first ? '2B' : '1B';
    return {
      type: 'error',
      stampText: 'SAFE! 多進壘',
      detailText: '守備失誤讓跑者安全進壘',
      atBase: advTo,
      sprintFrom: advFrom,
      sprintTo: advTo
    };
  }

  if (action.throwTo) {
    const advFrom = bases.second ? '2B' : bases.first ? '1B' : 'HP';
    const advTo = bases.second ? '3B' : bases.first ? '2B' : '1B';
    return {
      type: 'safe',
      stampText: 'SAFE! 安全',
      detailText: '傳錯目標，跑者安全上壘',
      atBase: advTo,
      sprintFrom: advFrom,
      sprintTo: advTo
    };
  }

  const advFrom = bases.second ? '2B' : bases.first ? '1B' : 'HP';
  const advTo = bases.second ? '3B' : bases.first ? '2B' : '1B';
  return {
    type: 'safe',
    stampText: 'SAFE! 推進',
    detailText: '猶豫或站位錯誤，跑者安全推進',
    atBase: advTo,
    sprintFrom: advFrom,
    sprintTo: advTo
  };
}

// 繪製球場 SVG（支援「選位模式」、「情境動畫模式」與「作答同步反應模式」）
function renderDiamondSVG(container, options = {}) {
  const {
    interactive = false,
    animate = false,
    highlightPos = null,
    bases = { first: false, second: false, third: false },
    ball = null,
    actionOverlay = null
  } = options;

  const baseColor = (occupied) => (occupied ? '#f59e0b' : '#ffffff');
  const baseStroke = (occupied) => (occupied ? '#fef08a' : '#94a3b8');
  const uid = Math.random().toString(36).slice(2, 7);
  const hasOverlay = Boolean(actionOverlay);

  // 球路軌跡與動態球動畫
  let ballPathHtml = '';
  let movingBallHtml = '';
  if (ball && ball.type !== 'none') {
    const fromPt = DIAMOND_COORDS[ball.from] || getPosCoord(ball.from);
    const toPt = getPosCoord(ball.to) || DIAMOND_COORDS[ball.to];
    if (fromPt && toPt) {
      const dx = toPt.x - fromPt.x;
      const dy = toPt.y - fromPt.y;
      const dist = Math.hypot(dx, dy);
      const dash = ball.type === 'ground' ? '6,5' : ball.type === 'bunt' ? '3,4' : '';
      const color = ball.type === 'throw' ? '#38bdf8' : '#fde047';
      const markerId = `arrowhead-${uid}`;
      const motionPathId = `ball-path-${uid}`;

      if (dist > 1) {
        const mx = (fromPt.x + toPt.x) / 2;
        const my = (fromPt.y + toPt.y) / 2;
        let pathD = `M ${fromPt.x} ${fromPt.y} L ${toPt.x} ${toPt.y}`;
        if (ball.type === 'fly') {
          pathD = `M ${fromPt.x} ${fromPt.y} Q ${mx} ${my - Math.max(36, dist * 0.32)} ${toPt.x} ${toPt.y}`;
        } else if (ball.type === 'bunt') {
          pathD = `M ${fromPt.x} ${fromPt.y} Q ${mx} ${my - Math.max(14, dist * 0.14)} ${toPt.x} ${toPt.y}`;
        } else if (ball.type === 'throw') {
          pathD = `M ${fromPt.x} ${fromPt.y} Q ${mx} ${my - Math.max(12, dist * 0.1)} ${toPt.x} ${toPt.y}`;
        }

        const flyShadowHtml = (animate && !hasOverlay && ball.type === 'fly')
          ? `<line x1="${fromPt.x}" y1="${fromPt.y}" x2="${toPt.x}" y2="${toPt.y}" stroke="rgba(0,0,0,0.35)" stroke-width="2" stroke-dasharray="4,4" />`
          : '';

        ballPathHtml = `
          <defs>
            <marker id="${markerId}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="${color}" />
            </marker>
          </defs>
          ${flyShadowHtml}
          <path id="${motionPathId}" d="${pathD}" fill="none"
            stroke="${color}" stroke-width="${hasOverlay ? '2' : '2.8'}" ${dash ? `stroke-dasharray="${dash}"` : ''}
            marker-end="url(#${markerId})" opacity="${hasOverlay ? '0.32' : animate ? '0.68' : '0.92'}" />
        `;

        if (animate && !hasOverlay) {
          const hitFlashHtml = ball.from === 'HP'
            ? `<circle cx="${fromPt.x}" cy="${fromPt.y}" r="11" fill="none" stroke="#fde047" stroke-width="2.2" class="svg-hit-flash" />`
            : '';
          const targetRingHtml = `
            <circle cx="${toPt.x}" cy="${toPt.y}" r="14" fill="none" stroke="${color}" stroke-width="2" class="svg-target-ring" />
          `;
          const radiusAnim = ball.type === 'fly'
            ? `<animate attributeName="r" values="5.5;9.5;5.5;5.5" keyTimes="0;0.36;0.72;1" dur="2.2s" repeatCount="indefinite" />`
            : '';

          movingBallHtml = `
            ${hitFlashHtml}
            ${targetRingHtml}
            <g>
              <circle cx="0" cy="0" r="6" fill="#ffffff" stroke="#ef4444" stroke-width="1.8">
                ${radiusAnim}
              </circle>
              <animateMotion dur="2.2s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.72;1" calcMode="linear">
                <mpath href="#${motionPathId}" />
              </animateMotion>
            </g>
          `;
        }
      } else if (animate && !hasOverlay) {
        movingBallHtml = `
          <circle cx="${fromPt.x}" cy="${fromPt.y}" r="14" fill="none" stroke="${color}" stroke-width="2" class="svg-target-ring" />
          <circle cx="${fromPt.x}" cy="${fromPt.y}" r="6" fill="#ffffff" stroke="#ef4444" stroke-width="1.8" />
        `;
      }
    }
  }

  // 作答後的守備反應動畫（移動路徑、傳球軌跡、喊聲氣泡、狀態徽章）
  let actionMoveHtml = '';
  let actionThrowHtml = '';
  let actionBadgeHtml = '';
  let defenderMoveStyle = '';
  let defenderMoveClass = '';

  if (hasOverlay && highlightPos) {
    const posPt = getPosCoord(highlightPos) || DIAMOND_COORDS[highlightPos];
    const isCorrectMode = actionOverlay.mode === 'correct';
    const actionColor = isCorrectMode ? '#4ade80' : '#f87171';
    const actionStroke = isCorrectMode ? '#22c55e' : '#ef4444';

    // 守備員移動路徑
    if (actionOverlay.movePt && posPt) {
      const mDx = actionOverlay.movePt.x - posPt.x;
      const mDy = actionOverlay.movePt.y - posPt.y;
      if (Math.hypot(mDx, mDy) > 3) {
        defenderMoveClass = 'svg-defender-move';
        defenderMoveStyle = `style="--move-x:${mDx}px;--move-y:${mDy}px;"`;
        const moveMarkerId = `move-arrow-${uid}`;
        actionMoveHtml = `
          <defs>
            <marker id="${moveMarkerId}" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
              <path d="M0,0 L5,3 L0,5 Z" fill="${actionColor}" />
            </marker>
          </defs>
          <line x1="${posPt.x}" y1="${posPt.y}" x2="${actionOverlay.movePt.x}" y2="${actionOverlay.movePt.y}"
            stroke="${actionColor}" stroke-width="2.5" stroke-dasharray="4,3"
            marker-end="url(#${moveMarkerId})" opacity="0.9" />
          <circle cx="${actionOverlay.movePt.x}" cy="${actionOverlay.movePt.y}" r="10"
            fill="none" stroke="${actionColor}" stroke-width="1.8" stroke-dasharray="3,2" opacity="0.75" />
        `;
      }
    }

    // 守備員傳球動畫
    if (actionOverlay.throwTo && posPt) {
      const throwStart = actionOverlay.movePt || posPt;
      const throwEnd = DIAMOND_COORDS[actionOverlay.throwTo] || getPosCoord(actionOverlay.throwTo);
      if (throwEnd) {
        const tDx = throwEnd.x - throwStart.x;
        const tDy = throwEnd.y - throwStart.y;
        const tDist = Math.hypot(tDx, tDy);
        if (tDist > 3) {
          const tMx = (throwStart.x + throwEnd.x) / 2;
          const tMy = (throwStart.y + throwEnd.y) / 2 - Math.max(14, tDist * 0.14);
          const throwPathId = `action-throw-${uid}`;
          const throwMarkerId = `throw-arrow-${uid}`;
          const throwD = `M ${throwStart.x} ${throwStart.y} Q ${tMx} ${tMy} ${throwEnd.x} ${throwEnd.y}`;
          actionThrowHtml = `
            <defs>
              <marker id="${throwMarkerId}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="${actionColor}" />
              </marker>
            </defs>
            <path id="${throwPathId}" d="${throwD}" fill="none"
              stroke="${actionColor}" stroke-width="3.2"
              marker-end="url(#${throwMarkerId})" opacity="0.92" />
            <circle cx="${throwEnd.x}" cy="${throwEnd.y}" r="15" fill="none" stroke="${actionColor}" stroke-width="2.4" class="svg-target-ring" />
            <g>
              <circle cx="0" cy="0" r="6.5" fill="#ffffff" stroke="${actionStroke}" stroke-width="2.2" />
              <animateMotion dur="1.7s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.7;1" calcMode="linear">
                <mpath href="#${throwPathId}" />
              </animateMotion>
            </g>
          `;
        }
      }
    }

    // 頂部同步狀態徽章
    const badgeText = isCorrectMode
      ? `✓ 正確動作：${actionOverlay.summaryLabel}`
      : `✕ 你的選擇：${actionOverlay.summaryLabel}`;
    const badgeBg = isCorrectMode ? 'rgba(22, 101, 52, 0.92)' : 'rgba(127, 29, 29, 0.92)';
    const badgeBorder = isCorrectMode ? '#4ade80' : '#f87171';
    actionBadgeHtml = `
      <g>
        <rect x="60" y="6" width="280" height="24" rx="12" fill="${badgeBg}" stroke="${badgeBorder}" stroke-width="1.4" />
        <text x="200" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${badgeText}</text>
      </g>
    `;

    // 結果印章（OUT! / SAFE! / 失分! / 守住局面!）與跑者衝壘動畫
    if (actionOverlay.outcome) {
      const oc = actionOverlay.outcome;
      let targetPt = posPt;
      if (oc.atBase === 'MOVE' && actionOverlay.movePt) {
        targetPt = actionOverlay.movePt;
      } else if (DIAMOND_COORDS[oc.atBase] || getPosCoord(oc.atBase)) {
        targetPt = DIAMOND_COORDS[oc.atBase] || getPosCoord(oc.atBase);
      }
      const stampX = Math.max(58, Math.min(342, targetPt.x));
      const stampY = Math.max(46, Math.min(330, targetPt.y - 24));
      const isGoodOutcome = oc.type === 'out' || oc.type === 'double_play' || oc.type === 'prevented';
      const isScoredOutcome = oc.type === 'scored' || oc.type === 'error';
      const stampFill = isGoodOutcome ? '#16a34a' : isScoredOutcome ? '#dc2626' : '#d97706';
      const stampStroke = isGoodOutcome ? '#fde047' : '#ffffff';

      // 接球閃光特效（成功傳球或接殺時在目標點閃耀金色星芒）
      if (isCorrectMode && targetPt) {
        actionThrowHtml += `
          <g transform="translate(${targetPt.x}, ${targetPt.y})">
            <g class="svg-catch-sparkle">
              <path d="M 0 -16 L 3.5 -3.5 L 16 0 L 3.5 3.5 L 0 16 L -3.5 3.5 L -16 0 L -3.5 -3.5 Z"
                fill="#fde047" stroke="#ffffff" stroke-width="1" />
            </g>
          </g>
        `;
      }

      actionBadgeHtml += `
        <g transform="translate(${stampX}, ${stampY})">
          <g class="svg-outcome-stamp">
            <rect x="-46" y="-12" width="92" height="22" rx="11" fill="${stampFill}" stroke="${stampStroke}" stroke-width="1.8" />
            <text x="0" y="3" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">${oc.stampText}</text>
          </g>
        </g>
      `;

      // 若是 SAFE 或 失分，顯示跑者沿著壘線衝刺過去的動畫
      if (oc.sprintFrom && oc.sprintTo && DIAMOND_COORDS[oc.sprintFrom] && DIAMOND_COORDS[oc.sprintTo]) {
        const sFrom = DIAMOND_COORDS[oc.sprintFrom];
        const sTo = DIAMOND_COORDS[oc.sprintTo];
        const sprintPathId = `sprint-path-${uid}`;
        const sprintColor = isGoodOutcome ? '#22c55e' : isScoredOutcome ? '#ef4444' : '#f59e0b';
        const capColor = isGoodOutcome ? '#16a34a' : isScoredOutcome ? '#dc2626' : '#d97706';
        const sprintDir = sTo.x >= sFrom.x ? 1 : -1;
        actionMoveHtml += `
          <path id="${sprintPathId}" d="M ${sFrom.x} ${sFrom.y} L ${sTo.x} ${sTo.y}"
            fill="none" stroke="${sprintColor}" stroke-width="2.6" stroke-dasharray="5,4" opacity="0.85" />
          <g>
            <g transform="scale(${sprintDir}, 1)">
              <circle cx="0" cy="-5" r="4.5" fill="#fed7aa" stroke="#ffffff" stroke-width="1" />
              <path d="M -4.5 -5.8 A 4.5 4.5 0 0 1 4.5 -5.8 Z" fill="${capColor}" stroke="#ffffff" stroke-width="1" />
              <rect x="-4" y="-0.5" width="8" height="6" rx="2.8" fill="${sprintColor}" stroke="#ffffff" stroke-width="1.2" />
            </g>
            <animateMotion dur="1.7s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.75;1" calcMode="linear">
              <mpath href="#${sprintPathId}" />
            </animateMotion>
          </g>
        `;
      }
    }
  }

  // 壘上跑者離壘預備動畫（可愛 Q 版棒球小人）
  let runnersHtml = '';
  if (animate) {
    const runnerConfigs = [
      { occupied: bases.first, x: 274, y: 222, leadX: '-14px', leadY: '-14px', dir: -1 },
      { occupied: bases.second, x: 192, y: 156, leadX: '-14px', leadY: '14px', dir: -1 },
      { occupied: bases.third, x: 126, y: 238, leadX: '14px', leadY: '14px', dir: 1 }
    ];
    runnersHtml = runnerConfigs
      .filter((r) => r.occupied)
      .map((r) => `
        <g class="svg-runner-group" style="--lead-x:${r.leadX};--lead-y:${r.leadY};">
          <g transform="translate(${r.x}, ${r.y}) scale(${r.dir}, 1)">
            <ellipse cx="0" cy="10" rx="6.5" ry="2.2" fill="rgba(0,0,0,0.35)" />
            <g class="svg-runner-bob">
              <!-- 雙腳跑步姿勢 -->
              <path d="M -2 5 L -5 9.2" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round" />
              <path d="M 2 5 L 5.5 8.5" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round" />
              <circle cx="-5" cy="9.2" r="1.4" fill="#ffffff" />
              <circle cx="5.5" cy="8.5" r="1.4" fill="#ffffff" />
              <!-- 手臂 -->
              <path d="M -4 1 L -6.5 3.5" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" />
              <path d="M 4 1 L 6.5 -1" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" />
              <!-- 球衣身體 -->
              <rect x="-4.5" y="-1" width="9" height="7" rx="3.2" fill="#f97316" stroke="#ffffff" stroke-width="1.3" />
              <!-- Q版大頭與五官 -->
              <circle cx="0" cy="-6" r="5.2" fill="#fed7aa" stroke="#ffffff" stroke-width="1.2" />
              <circle cx="1.6" cy="-5.8" r="0.85" fill="#1e293b" />
              <circle cx="3.7" cy="-5.8" r="0.75" fill="#1e293b" />
              <circle cx="2.4" cy="-4.1" r="1" fill="#fb7185" opacity="0.65" />
              <!-- 棒球頭盔與帽簷 -->
              <path d="M -5.4 -6.8 A 5.4 5.4 0 0 1 5.4 -6.8 Z" fill="#ea580c" stroke="#ffffff" stroke-width="1.1" />
              <path d="M 3.5 -6.8 L 7.8 -6.4" stroke="#ea580c" stroke-width="2" stroke-linecap="round" />
            </g>
          </g>
        </g>
      `).join('');
  }

  // 計算守備員連動移動（補位、Cut-off、踩壘、準備動作）
  const teammateMoves = {};
  if (animate) {
    const setMoveToCoord = (posId, targetPt) => {
      if (posId === highlightPos) return;
      const basePt = getPosCoord(posId);
      if (!basePt || !targetPt) return;
      teammateMoves[posId] = { dx: targetPt.x - basePt.x, dy: targetPt.y - basePt.y };
    };
    const setDelta = (posId, dx, dy) => {
      if (posId === highlightPos) return;
      teammateMoves[posId] = { dx, dy };
    };

    if (ball && ball.type !== 'none') {
      if (ball.type === 'bunt') {
        setDelta('1B', -18, 28);
        setDelta('3B', 18, 28);
      } else if (ball.to === 'LF') {
        setDelta('CF', -34, 8);
      } else if (ball.to === 'RF') {
        setDelta('CF', 34, 8);
      } else if (ball.to === 'CF') {
        setDelta('LF', 26, -6);
        setDelta('RF', -26, -6);
      } else if (ball.to === '1B') {
        setMoveToCoord('RF', DIAMOND_COORDS['1B_BACKUP']);
      } else if (ball.to === '3B') {
        setMoveToCoord('LF', DIAMOND_COORDS['3B_BACKUP']);
      }
    }

    if (hasOverlay && actionOverlay.optionText) {
      const optTxt = actionOverlay.optionText;
      if (/把一壘交給.*投手|投手補位一壘|補位的投手/.test(optTxt)) {
        setMoveToCoord('P', DIAMOND_COORDS['1B']);
      }
      if (/游擊手.*轉傳|游擊手補位二壘/.test(optTxt)) {
        setMoveToCoord('SS', DIAMOND_COORDS['2B']);
      }
    }

    if (hasOverlay && actionOverlay.throwTo) {
      const tTo = actionOverlay.throwTo;
      if (tTo === 'HP' && (highlightPos === 'LF' || highlightPos === 'CF' || highlightPos === 'RF')) {
        if (highlightPos === 'RF') {
          setMoveToCoord('1B', { x: 214, y: 266 });
        } else {
          setMoveToCoord('3B', { x: 186, y: 266 });
        }
        setMoveToCoord('P', { x: 200, y: 342 });
      } else if (tTo === '1B') {
        setMoveToCoord('1B', DIAMOND_COORDS['1B']);
        setMoveToCoord('RF', DIAMOND_COORDS['1B_BACKUP']);
      } else if (tTo === '2B') {
        if (highlightPos !== 'SS' && ['2B', '1B', 'RF', 'C', 'P'].includes(highlightPos)) {
          setMoveToCoord('SS', DIAMOND_COORDS['2B']);
        } else if (highlightPos !== '2B') {
          setMoveToCoord('2B', DIAMOND_COORDS['2B']);
        }
      } else if (tTo === '3B') {
        setMoveToCoord('3B', DIAMOND_COORDS['3B']);
        setMoveToCoord('LF', DIAMOND_COORDS['3B_BACKUP']);
      }
    }
  }

  // 9 個守備員節點（Q 版小人造型：球帽 + 球衣 + 守備手套）
  const fielders = POSITIONS.filter((p) => p.id !== 'BR');
  const posNodesHtml = fielders.map((p) => {
    const pt = getPosCoord(p.id);
    const isHighlight = highlightPos === p.id;
    const isWrongHighlight = isHighlight && hasOverlay && actionOverlay.mode === 'wrong';
    const jerseyFill = isWrongHighlight ? '#ef4444' : isHighlight ? '#22c55e' : '#1e293b';
    const capFill = isWrongHighlight ? '#dc2626' : isHighlight ? '#16a34a' : '#2563eb';
    const stroke = isHighlight ? '#ffffff' : '#94a3b8';
    const textFill = isWrongHighlight ? '#ffffff' : isHighlight ? '#052e16' : '#f8fafc';
    const pulseStroke = isWrongHighlight ? '#f87171' : '#4ade80';
    const haloFill = isWrongHighlight ? 'rgba(239,68,68,0.28)' : 'rgba(34,197,94,0.28)';

    const calloutHtml = (isHighlight && hasOverlay && actionOverlay.callout)
      ? `
        <g transform="translate(${pt.x}, ${pt.y - 30})">
          <rect x="-26" y="-11" width="52" height="18" rx="9" fill="#ffffff" stroke="${pulseStroke}" stroke-width="1.5" />
          <text x="0" y="2" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${actionOverlay.callout}</text>
        </g>
      `
      : '';

    const tMove = teammateMoves[p.id];
    let nodeMoveClass = '';
    let nodeMoveStyle = '';
    let teammateTrailHtml = '';

    if (isHighlight && defenderMoveClass) {
      nodeMoveClass = defenderMoveClass;
      nodeMoveStyle = defenderMoveStyle;
    } else if (tMove && Math.hypot(tMove.dx, tMove.dy) > 2) {
      nodeMoveClass = 'svg-defender-move';
      nodeMoveStyle = `style="--move-x:${Math.round(tMove.dx)}px;--move-y:${Math.round(tMove.dy)}px;"`;
      teammateTrailHtml = `<line x1="${pt.x}" y1="${pt.y}" x2="${pt.x + tMove.dx}" y2="${pt.y + tMove.dy}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.45" />`;
    } else if (animate) {
      nodeMoveClass = 'svg-defender-ready';
    }

    const moveWrapStart = nodeMoveClass
      ? `<g class="${nodeMoveClass}" ${nodeMoveStyle}>`
      : '';
    const moveWrapEnd = nodeMoveClass ? '</g>' : '';
    const scale = isHighlight ? 1.12 : 1;

    return `
      <g class="${interactive ? 'svg-pos-node' : ''}" ${interactive ? `data-pos="${p.id}"` : ''}>
        ${teammateTrailHtml}
        ${moveWrapStart}
        ${isHighlight ? `<circle cx="${pt.x}" cy="${pt.y}" r="24" fill="${haloFill}" />` : ''}
        ${isHighlight && animate ? `<circle cx="${pt.x}" cy="${pt.y}" r="19" fill="none" stroke="${pulseStroke}" stroke-width="2.2" class="svg-pos-pulse" />` : ''}
        <g transform="translate(${pt.x}, ${pt.y}) scale(${scale})">
          <ellipse cx="0" cy="11.5" rx="8.5" ry="2.6" fill="rgba(0,0,0,0.34)" />
          <!-- 守備手套 -->
          <ellipse cx="-9.5" cy="2" rx="3.4" ry="4" fill="#b45309" stroke="#fde68a" stroke-width="1" />
          <!-- 球衣身體（顯示位置代號） -->
          <rect class="svg-pos-jersey" x="-8" y="-2.5" width="16" height="12" rx="4" fill="${jerseyFill}" stroke="${stroke}" stroke-width="1.5" />
          <text x="0" y="6.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="${textFill}">${p.id}</text>
          <!-- Q版頭與棒球帽 -->
          <circle cx="0" cy="-7.2" r="4.8" fill="#fed7aa" stroke="#ffffff" stroke-width="1" />
          <path d="M -5.1 -8 A 5.1 5.1 0 0 1 5.1 -8 Z" fill="${capFill}" stroke="#ffffff" stroke-width="1" />
          <path d="M -2.2 -8 L 6.4 -7.5" stroke="${capFill}" stroke-width="1.9" stroke-linecap="round" />
        </g>
        ${calloutHtml}
        ${moveWrapEnd}
      </g>
    `;
  }).join('');

  container.innerHTML = `
    <svg viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="棒球場守備示意圖">
      <!-- 外野草皮弧線 -->
      <path d="M 35 190 Q 200 -20 365 190 L 200 335 Z" fill="#14532d" stroke="#22c55e" stroke-opacity="0.35" stroke-width="2" />
      <!-- 內野紅土區 -->
      <polygon points="200,130 302,233 200,330 98,233" fill="#78350f" fill-opacity="0.72" />
      <!-- 內野草皮 -->
      <polygon points="200,158 274,233 200,308 126,233" fill="#166534" />
      <!-- 界外線 -->
      <line x1="200" y1="315" x2="35" y2="150" stroke="#e2e8f0" stroke-width="2" stroke-opacity="0.6" />
      <line x1="200" y1="315" x2="365" y2="150" stroke="#e2e8f0" stroke-width="2" stroke-opacity="0.6" />

      <!-- 壘包 -->
      <rect x="275" y="226" width="14" height="14" transform="rotate(45 282 233)"
        fill="${baseColor(bases.first)}" stroke="${baseStroke(bases.first)}" stroke-width="2" />
      <rect x="193" y="144" width="14" height="14" transform="rotate(45 200 151)"
        fill="${baseColor(bases.second)}" stroke="${baseStroke(bases.second)}" stroke-width="2" />
      <rect x="111" y="226" width="14" height="14" transform="rotate(45 118 233)"
        fill="${baseColor(bases.third)}" stroke="${baseStroke(bases.third)}" stroke-width="2" />

      <!-- 本壘板 -->
      <polygon points="200,322 193,315 193,308 207,308 207,315" fill="#ffffff" />

      <!-- 投手丘 -->
      <circle cx="200" cy="238" r="10" fill="#92400e" stroke="#d97706" stroke-width="1" />

      <!-- 球路軌跡 -->
      ${ballPathHtml}

      <!-- 作答移動與傳球路線 -->
      ${actionMoveHtml}

      <!-- 壘上跑者 -->
      ${runnersHtml}

      <!-- 9 個守備位置 -->
      ${posNodesHtml}

      ${interactive ? `
        <g class="svg-pos-node" data-pos="BR" transform="translate(332, 326)">
          <rect class="svg-pos-jersey" x="-38" y="-14" width="76" height="28" rx="14" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6" />
          <text x="0" y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#fde047">🏃 跑壘員</text>
        </g>
      ` : ''}

      <!-- 動態球動畫 -->
      ${movingBallHtml}
      ${actionThrowHtml}

      <!-- 作答同步狀態徽章 -->
      ${actionBadgeHtml}
    </svg>
  `;

  if (interactive) {
    container.querySelectorAll('.svg-pos-node').forEach((node) => {
      node.addEventListener('click', () => startQuizForPosition(node.dataset.pos));
    });
  }
}

// 繪製位置卡片列表（含金手套勳章）
function renderPositionGrid() {
  const medals = loadMedals();
  positionGrid.innerHTML = POSITIONS.map((pos) => {
    const count = QUESTIONS.filter((q) => q.position === pos.id).length;
    const tier = medals[pos.id]?.tier || 'none';
    const meta = MEDAL_META[tier];
    return `
      <button class="pos-card" type="button" data-pos="${pos.id}">
        <div class="pos-card-top">
          <span class="pos-num">${pos.num}</span>
          <span class="pos-code">${pos.id}</span>
        </div>
        <div class="pos-name">${pos.name}</div>
        <div class="pos-role">${pos.role}</div>
        <div class="pos-count">題庫 ${count} 題（基礎 + U12 進階）</div>
        <div class="pos-card-medal ${meta.cls}">${meta.icon} ${meta.label}</div>
      </button>
    `;
  }).join('');

  positionGrid.querySelectorAll('.pos-card').forEach((card) => {
    card.addEventListener('click', () => startQuizForPosition(card.dataset.pos));
  });
}

// 初始化選位畫面
function initSelectScreen() {
  renderDiamondSVG(pickerDiamondWrap, { interactive: true });
  renderTrophyCase();
  renderPositionGrid();
}

// 切換畫面
function showScreen(screenEl) {
  [screenSelect, screenQuiz, screenSummary].forEach((el) => el.classList.add('hidden'));
  screenEl.classList.remove('hidden');
}

const QUESTIONS_PER_ROUND = 5;

// 洗牌函式（Fisher-Yates）
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 開始指定守備位置的測驗（先從基礎題隨機抽選 5 題）
function startQuizForPosition(posId) {
  const posInfo = POSITIONS.find((p) => p.id === posId);
  const basicPool = QUESTIONS.filter(
    (q) => q.position === posId && (!q.level || q.level === 'basic')
  );
  const posQuestions = shuffleArray(basicPool).slice(0, QUESTIONS_PER_ROUND);

  state.selectedPos = posInfo;
  state.stage = 'basic';
  state.questions = posQuestions;
  state.currentIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.unlockedAdvanced = false;
  state.answered = false;
  state.history = [];

  currentPosBadge.textContent = `${posInfo.num} ${posInfo.name} (${posInfo.id})`;
  headerActions.classList.remove('hidden');

  showScreen(screenQuiz);
  renderCurrentQuestion();
}

// 進入 U12 進階關卡（從 U12 進階題庫隨機抽選 5 題）
function startAdvancedStage() {
  const advPool = QUESTIONS.filter(
    (q) => q.position === state.selectedPos.id && q.level === 'advanced'
  );
  state.stage = 'advanced';
  state.questions = shuffleArray(advPool).slice(0, QUESTIONS_PER_ROUND);
  state.currentIndex = 0;
  state.answered = false;
  renderCurrentQuestion();
}

// 格式化壘包狀況文字
function formatBasesText(bases) {
  const occupied = [];
  if (bases.first) occupied.push('一壘');
  if (bases.second) occupied.push('二壘');
  if (bases.third) occupied.push('三壘');
  if (occupied.length === 0) return '無人在壘';
  if (occupied.length === 3) return '滿壘';
  return `${occupied.join('、')}有人`;
}

// 繪製目前題目
function renderCurrentQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;
  state.answered = false;

  // Topbar 更新
  const stagePrefix = state.stage === 'advanced' ? 'U12 進階 ' : '基礎 ';
  quizProgressText.textContent = `${stagePrefix}第 ${state.currentIndex + 1} / ${total} 題`;
  quizScoreText.textContent = `目前得分：${state.score}`;
  quizProgressFill.style.width = `${((state.currentIndex) / total) * 100}%`;
  quizStreakPill.textContent = `連對：${state.streak}`;
  if (state.stage === 'advanced') {
    quizLevelPill.textContent = '🔥 U12 進階關卡';
    quizLevelPill.className = 'level-pill level-advanced';
  } else {
    quizLevelPill.textContent = '基礎關卡';
    quizLevelPill.className = 'level-pill level-basic';
  }

  // 情境面板
  sitConceptTag.textContent = q.concept;
  sitInningTag.textContent = q.inningContext;
  sbBasesText.textContent = formatBasesText(q.bases);

  const legendLabel = q.ball && q.ball.label ? `球路示意：${q.ball.label}` : '站位與壘包情境';
  sitBallLegend.innerHTML = `
    <span>${legendLabel}</span>
    <button id="btn-replay-diamond" class="btn-replay-anim" type="button">↻ 重播情境</button>
  `;

  sbOuts.innerHTML = [0, 1].map((idx) =>
    `<span class="out-dot ${idx < q.outs ? 'active' : ''}" title="${q.outs} 出局"></span>`
  ).join('') + `<span style="margin-left:4px;font-size:0.84rem;font-weight:700;">${q.outs} 出局</span>`;

  const drawQuizDiamond = () => {
    renderDiamondSVG(quizDiamondWrap, {
      interactive: false,
      animate: true,
      highlightPos: q.position,
      bases: q.bases,
      ball: q.ball
    });
  };
  drawQuizDiamond();
  if (q.ball && q.ball.type !== 'none' && q.ball.from === 'HP') {
    SoundFX.playBatCrack();
  }
  document.getElementById('btn-replay-diamond').addEventListener('click', () => {
    SoundFX.playCatchPop();
    drawQuizDiamond();
  });

  // 題目與選項
  questionTitle.textContent = q.title;
  questionBody.textContent = q.question;
  explanationBox.classList.add('hidden');

  const keys = ['A', 'B', 'C', 'D'];
  optionsList.innerHTML = q.options.map((opt, idx) => `
    <button class="option-btn" type="button" data-index="${idx}">
      <span class="option-key">${keys[idx]}</span>
      <span class="option-text">${opt}</span>
    </button>
  `).join('');

  optionsList.querySelectorAll('.option-btn').forEach((btn) => {
    btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.index)));
  });
}

// 處理玩家作答（無論對錯皆顯示詳細解說）
function handleAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = state.questions[state.currentIndex];
  const isCorrect = selectedIndex === q.correctIndex;
  const keys = ['A', 'B', 'C', 'D'];

  if (isCorrect) {
    state.score += 1;
    state.streak += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
  } else {
    state.streak = 0;
  }

  state.history.push({
    question: q,
    selectedIndex,
    isCorrect
  });

  // 更新選項視覺狀態
  optionsList.querySelectorAll('.option-btn').forEach((btn) => {
    const idx = Number(btn.dataset.index);
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add('correct');
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  // 同步更新左下角球場圖：顯示所選答案的守備反應與結果（OUT / SAFE / 失分）
  const userAction = inferActionFromOption(q.options[selectedIndex], q);
  userAction.outcome = inferPlayOutcome(q.options[selectedIndex], q, isCorrect, userAction);

  const correctAction = inferActionFromOption(q.options[q.correctIndex], q);
  correctAction.outcome = inferPlayOutcome(q.options[q.correctIndex], q, true, correctAction);

  let activeOverlay = { ...userAction, mode: isCorrect ? 'correct' : 'wrong' };

  const renderAnsweredDiamond = () => {
    renderDiamondSVG(quizDiamondWrap, {
      interactive: false,
      animate: true,
      highlightPos: q.position,
      bases: q.bases,
      ball: q.ball,
      actionOverlay: activeOverlay
    });
  };
  renderAnsweredDiamond();

  if (isCorrect) {
    sitBallLegend.innerHTML = `
      <span>✓ <strong>${userAction.outcome.stampText}</strong>（${userAction.outcome.detailText}）</span>
      <button id="btn-replay-diamond" class="btn-replay-anim" type="button">↻ 重播動作</button>
    `;
    document.getElementById('btn-replay-diamond').addEventListener('click', renderAnsweredDiamond);
  } else {
    sitBallLegend.innerHTML = `
      <span id="legend-outcome-text">結果：<strong>${userAction.outcome.stampText}</strong>（${userAction.outcome.detailText}）</span>
      <button id="btn-show-wrong" class="btn-replay-anim is-wrong-mode is-active" type="button">✕ 你的選擇</button>
      <button id="btn-show-correct" class="btn-replay-anim is-correct-mode" type="button">✓ 看正確守備</button>
      <button id="btn-replay-diamond" class="btn-replay-anim" type="button">↻ 重播</button>
    `;
    const legendOutcomeText = document.getElementById('legend-outcome-text');
    const btnShowWrong = document.getElementById('btn-show-wrong');
    const btnShowCorrect = document.getElementById('btn-show-correct');
    btnShowWrong.addEventListener('click', () => {
      activeOverlay = { ...userAction, mode: 'wrong' };
      legendOutcomeText.innerHTML = `結果：<strong>${userAction.outcome.stampText}</strong>（${userAction.outcome.detailText}）`;
      btnShowWrong.classList.add('is-active');
      btnShowCorrect.classList.remove('is-active');
      renderAnsweredDiamond();
    });
    btnShowCorrect.addEventListener('click', () => {
      activeOverlay = { ...correctAction, mode: 'correct' };
      legendOutcomeText.innerHTML = `正確結果：<strong>${correctAction.outcome.stampText}</strong>（${correctAction.outcome.detailText}）`;
      btnShowCorrect.classList.add('is-active');
      btnShowWrong.classList.remove('is-active');
      renderAnsweredDiamond();
    });
    document.getElementById('btn-replay-diamond').addEventListener('click', renderAnsweredDiamond);
  }

  // 更新進度與分數顯示
  quizScoreText.textContent = `目前得分：${state.score}`;
  quizStreakPill.textContent = `連對：${state.streak}`;
  quizProgressFill.style.width = `${((state.currentIndex + 1) / state.questions.length) * 100}%`;

  // 顯示詳細解說
  const isLastInStage = state.currentIndex + 1 >= state.questions.length;
  const justUnlockedU12 =
    state.stage === 'basic' && isLastInStage && state.streak >= 5;
  if (justUnlockedU12) {
    state.unlockedAdvanced = true;
    SoundFX.playGoldUnlock();
  } else if (isCorrect) {
    SoundFX.playOutCheer();
  } else {
    SoundFX.playWrongBuzz();
  }

  resultBanner.className = `result-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`;
  if (justUnlockedU12) {
    resultBanner.textContent = `🎉 太強了！基礎題連續答對 5 題，已解鎖「U12 進階挑戰」！（正確答案：${keys[q.correctIndex]}）`;
  } else {
    resultBanner.textContent = isCorrect
      ? `✓ 答對了！正確答案是 ${keys[q.correctIndex]}`
      : `✕ 答錯了！你選了 ${keys[selectedIndex]}，正確答案是 ${keys[q.correctIndex]}`;
  }

  expConcept.textContent = q.concept;
  expDetail.textContent = q.explanation;

  if (!isLastInStage) {
    btnNext.textContent = '下一題 →';
  } else if (justUnlockedU12) {
    btnNext.textContent = '🔥 進入 U12 進階關卡 →';
  } else {
    btnNext.textContent = '查看測驗總結 →';
  }

  explanationBox.classList.remove('hidden');
}

// 下一題、進入 U12 進階關卡，或進入總結
function goNext() {
  if (state.currentIndex + 1 < state.questions.length) {
    state.currentIndex += 1;
    renderCurrentQuestion();
  } else if (state.stage === 'basic' && state.unlockedAdvanced) {
    startAdvancedStage();
  } else {
    renderSummary();
  }
}

// 顯示測驗總結畫面
function renderSummary() {
  showScreen(screenSummary);
  const total = state.history.length;
  const acc = Math.round((state.score / total) * 100);

  const medalRes = recordPositionMedal(state.selectedPos.id, state.score, total, state.unlockedAdvanced);
  if (medalRes.newTier === 'gold') {
    SoundFX.playGoldUnlock();
  }

  let rank = '潛力小新秀';
  let subtitle = '表現不錯喔！基礎題連續答對 5 題就能解鎖 U12 進階關卡，再試一次吧！';
  if (state.unlockedAdvanced) {
    if (acc === 100) {
      rank = '🏆 U12 全國賽金手套大師';
      subtitle = `不可思議！你在「${state.selectedPos.name}」基礎與 U12 進階全部 10 題全對，已點亮 🏆【金手套】勳章！`;
    } else if (acc >= 80) {
      rank = '🔥 U12 進階挑戰成功';
      subtitle = `太厲害了！你成功解鎖並完成「${state.selectedPos.name}」U12 進階關卡，獲得 🥈【銀手套】勳章（進階滿分即可拿金手套）！`;
    } else {
      rank = '⭐ U12 進階挑戰者';
      subtitle = `恭喜成功解鎖「${state.selectedPos.name}」U12 進階題，獲得 🥈【銀手套】勳章！多複習幾次就能拿下金手套！`;
    }
  } else if (acc >= 80) {
    rank = '先發主力球員';
    subtitle = `差一點就連續答對 5 題解鎖 U12 進階題囉！已獲得 🥉【銅手套】勳章，再接再厲！`;
  } else if (acc >= 60) {
    rank = '穩定輪替戰力';
    subtitle = `基本觀念很棒，已獲得 🥉【銅手套】勳章！再複習一下答錯的「${state.selectedPos.name}」情境就會更穩！`;
  }

  document.getElementById('summary-rank-badge').textContent = rank;
  document.getElementById('summary-title').textContent = `${state.selectedPos.name} (${state.selectedPos.id}) 測驗完成`;
  document.getElementById('summary-subtitle').textContent = subtitle;
  document.getElementById('stat-correct').textContent = `${state.score} / ${total}`;
  document.getElementById('stat-accuracy').textContent = `${acc}%`;
  document.getElementById('stat-best-streak').textContent = `${state.bestStreak}`;

  const keys = ['A', 'B', 'C', 'D'];
  const reviewList = document.getElementById('review-list');
  reviewList.innerHTML = state.history.map((item, idx) => {
    const q = item.question;
    const levelLabel = q.level === 'advanced' ? '🔥 U12 進階' : '基礎';
    return `
      <div class="review-card ${item.isCorrect ? 'ok' : 'fail'}">
        <div class="review-head">
          <strong>[${levelLabel}] 第 ${idx + 1} 題：${q.title}（${q.concept}）</strong>
          <span class="review-status ${item.isCorrect ? 'ok' : 'fail'}">
            ${item.isCorrect ? '✓ 答對' : '✕ 答錯'}
          </span>
        </div>
        <p class="review-q">${q.question}</p>
        <p class="review-ans">
          你的選擇：<strong>${keys[item.selectedIndex]}. ${q.options[item.selectedIndex]}</strong>
          ${!item.isCorrect ? `<br/>正確答案：<strong>${keys[q.correctIndex]}. ${q.options[q.correctIndex]}</strong>` : ''}
        </p>
        <div class="review-exp"><strong>詳細解說：</strong>${q.explanation}</div>
      </div>
    `;
  }).join('');
}

// 回到選位畫面
function goHome() {
  headerActions.classList.add('hidden');
  renderTrophyCase();
  renderPositionGrid();
  showScreen(screenSelect);
}

// 事件綁定
document.getElementById('btn-back-home').addEventListener('click', goHome);
document.getElementById('btn-choose-other').addEventListener('click', goHome);
document.getElementById('btn-retry-pos').addEventListener('click', () => {
  if (state.selectedPos) startQuizForPosition(state.selectedPos.id);
});
btnNext.addEventListener('click', goNext);

// 鍵盤快捷鍵（1~4 或 A~D 選答案，Enter 下一題）
document.addEventListener('keydown', (e) => {
  if (screenQuiz.classList.contains('hidden')) return;

  if (!state.answered) {
    const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
    const idx = map[e.key.toLowerCase()];
    if (idx !== undefined && idx < 4) {
      handleAnswer(idx);
    }
  } else if (e.key === 'Enter') {
    goNext();
  }
});

// 啟動
initSelectScreen();

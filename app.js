// app.js

import { competencies, badges, initialLeaderboard, scenarios } from './data.js';

// State management
class StateManager {
  constructor() {
    this.key = 'vcb_leadership_academy_state';
    this.state = this.loadState();
    this.saveState();
  }

  loadState() {
    const saved = localStorage.getItem(this.key);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure structure is correct
        if (parsed.competencies && parsed.lifelines) {
          return parsed;
        }
      } catch (e) {
        console.error("Failed to parse saved state, resetting to default", e);
      }
    }

    // Default Initial State
    return {
      xp: 2450,
      level: 3,
      streak: 12,
      rank: 5,
      todayXp: 120,
      lastActiveDate: new Date().toDateString(),
      lifelines: {
        fiftyFifty: 3,
        doublePoints: 2
      },
      completedScenarios: {
        strategy: [],
        team: [],
        coaching: [],
        risk: [],
        change: [],
        service: [],
        ethics: []
      },
      competencyScores: {
        strategy: 65,
        team: 80,
        coaching: 45,
        risk: 70,
        change: 55,
        service: 85,
        ethics: 60
      },
      badgeUnlocks: [],
      dailyMissions: [
        { id: 'daily_scen_1', text: 'Hoàn thành 1 tình huống', xp: 30, completed: true },
        { id: 'daily_risk_2', text: 'Giải 2 bài Quản trị rủi ro', xp: 50, completed: false, progress: 1, target: 2 },
        { id: 'daily_coaching_1', text: 'Hoàn thành module Coaching', xp: 80, completed: false }
      ],
      soundEnabled: true,
      perfectStreak: 0,
      doubleUseCount: 0,
      history: []
    };
  }

  saveState() {
    localStorage.setItem(this.key, JSON.stringify(this.state));
  }

  resetState() {
    localStorage.removeItem(this.key);
    this.state = this.loadState();
    this.saveState();
  }
}

const SM = new StateManager();

// Audio Manager (Web Audio API Synthesizer)
class SoundFX {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playTone(freq, type, duration, delay = 0, gainValue = 0.1) {
    if (!SM.state.soundEnabled) return;
    this.init();
    
    setTimeout(() => {
      try {
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        
        gainNode.gain.setValueAtTime(gainValue, this.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.00001, this.ctx.currentTime + duration);
        
        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) {
        console.error("Audio playback error", e);
      }
    }, delay * 1000);
  }

  playCorrect() {
    this.playTone(523.25, 'sine', 0.15, 0, 0.15); // C5
    this.playTone(659.25, 'sine', 0.15, 0.08, 0.15); // E5
    this.playTone(783.99, 'sine', 0.25, 0.16, 0.15); // G5
    this.playTone(1046.50, 'sine', 0.4, 0.24, 0.2); // C6
  }

  playWrong() {
    this.playTone(220.00, 'triangle', 0.25, 0, 0.2); // A3
    this.playTone(207.65, 'triangle', 0.4, 0.15, 0.2); // G#3
  }

  playPowerup() {
    const now = 0;
    for (let i = 0; i < 6; i++) {
      this.playTone(300 + i * 150, 'sine', 0.1, i * 0.05, 0.1);
    }
  }

  playLevelUp() {
    const base = 0.08;
    this.playTone(523.25, 'sine', 0.15, 0, 0.15);
    this.playTone(659.25, 'sine', 0.15, base, 0.15);
    this.playTone(783.99, 'sine', 0.15, base * 2, 0.15);
    this.playTone(1046.50, 'sine', 0.3, base * 3, 0.2);
    
    this.playTone(659.25, 'sine', 0.15, base * 4, 0.15);
    this.playTone(783.99, 'sine', 0.15, base * 5, 0.15);
    this.playTone(1046.50, 'sine', 0.5, base * 6, 0.35);
  }

  playBadge() {
    for (let i = 0; i < 8; i++) {
      this.playTone(800 + Math.random() * 800, 'sine', 0.1, i * 0.04, 0.08);
    }
  }
}

const Audio = new SoundFX();

// Canvas Confetti FX
class ConfettiEngine {
  constructor() {
    this.canvas = document.getElementById('confetti-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.active = false;
    
    window.addEventListener('resize', () => this.resizeCanvas());
    this.resizeCanvas();
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  start() {
    this.particles = [];
    const colors = ['#3b82f6', '#06b6d4', '#fbbf24', '#10b981', '#a855f7', '#ec4899'];
    for (let i = 0; i < 150; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height - this.canvas.height,
        r: Math.random() * 6 + 4,
        d: Math.random() * this.canvas.height,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.07 + 0.02,
        tiltAngle: 0,
        speed: Math.random() * 3 + 2
      });
    }
    
    if (!this.active) {
      this.active = true;
      this.loop();
    }
    
    // Stop after 4 seconds
    setTimeout(() => {
      this.active = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }, 4000);
  }

  loop() {
    if (!this.active) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    let finished = true;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += p.speed;
      p.x += Math.sin(p.tiltAngle) * 0.5;
      p.tilt = Math.sin(p.tiltAngle - i/3) * 15;

      if (p.y < this.canvas.height) {
        finished = false;
      }

      this.ctx.beginPath();
      this.ctx.lineWidth = p.r;
      this.ctx.strokeStyle = p.color;
      this.ctx.moveTo(p.x + p.tilt + p.r/2, p.y);
      this.ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r/2);
      this.ctx.stroke();
    }

    if (!finished && this.active) {
      requestAnimationFrame(() => this.loop());
    } else {
      this.active = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

let Confetti;
window.addEventListener('DOMContentLoaded', () => {
  Confetti = new ConfettiEngine();
});

// App Engine
const App = {
  currentPage: 'dashboard',
  currentCategory: null,
  currentScenarioIndex: 0,
  answered: false,
  doubleActive: false,
  selectedOptionIndex: null,

  init() {
    this.checkStreak();
    this.bindEvents();
    this.navigate('dashboard');
    this.renderSidebarProfile();
    this.updateDashboardStats();
    this.updateDailyMissionsUI();
    this.renderSoundToggleUI();
  },

  checkStreak() {
    const today = new Date().toDateString();
    const lastActive = SM.state.lastActiveDate;
    
    if (lastActive !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      
      if (lastActive === yesterday.toDateString()) {
        SM.state.streak += 1;
      } else {
        // Streak broken, reset to 1 if it's a new day
        SM.state.streak = 1;
      }
      SM.state.todayXp = 0; // reset daily limit XP counter
      SM.state.lastActiveDate = today;
      SM.saveState();
    }
  },

  bindEvents() {
    // Nav items
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const page = item.getAttribute('data-nav');
        this.navigate(page);
      });
    });

    // Reset game button in settings/profile
    const resetBtn = document.getElementById('reset-state-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm("Bạn có chắc chắn muốn thiết lập lại toàn bộ tiến trình học tập?")) {
          SM.resetState();
          this.init();
          alert("Đã đặt lại tiến trình thành công!");
        }
      });
    }
  },

  navigate(page) {
    document.querySelectorAll('[id^="page-"]').forEach(s => s.classList.add('hidden'));
    const targetPage = document.getElementById('page-' + page);
    if (targetPage) {
      targetPage.classList.remove('hidden');
    }

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const activeNav = document.querySelector(`[data-nav="${page}"]`);
    if (activeNav) {
      activeNav.classList.add('active');
    }

    this.currentPage = page;

    if (page === 'challenges') this.renderCompetencies();
    if (page === 'leaderboard') this.renderLeaderboard();
    if (page === 'badges') this.renderBadges();
    if (page === 'report') this.renderReport();
  },

  renderSidebarProfile() {
    const titleText = SM.state.level >= 5 ? 'Senior Leader' : SM.state.level >= 6 ? 'Executive Leader' : `Leader Lv.${SM.state.level}`;
    const badgeEl = document.querySelector('.text-xs.text-gold-400');
    if (badgeEl) {
      badgeEl.textContent = titleText;
      badgeEl.className = 'text-xs text-sky-400 font-semibold'; // Style match blue theme
    }
  },

  updateDashboardStats() {
    // XP
    const xpVal = document.querySelector('#page-dashboard .text-2xl.font-bold.text-gold-400');
    if (xpVal) {
      xpVal.textContent = SM.state.xp.toLocaleString();
      xpVal.className = 'text-2xl font-bold text-sky-400';
    }

    const todayXpVal = document.querySelector('#page-dashboard .text-xs.text-green-400');
    if (todayXpVal) {
      todayXpVal.textContent = `+${SM.state.todayXp} hôm nay`;
    }

    // Streak
    const streakVal = document.querySelector('#page-dashboard div:nth-child(2) .text-2xl.font-bold');
    if (streakVal) {
      streakVal.textContent = SM.state.streak;
    }

    // Badges Count
    const badgeVal = document.querySelector('#page-dashboard div:nth-child(3) .text-2xl.font-bold');
    if (badgeVal) {
      badgeVal.textContent = SM.state.badgeUnlocks.length;
    }

    // Rank
    const rankVal = document.querySelector('#page-dashboard div:nth-child(4) .text-2xl.font-bold');
    if (rankVal) {
      rankVal.textContent = `#${SM.state.rank}`;
    }

    // Level progress
    this.updateLevelProgressCard();
  },

  updateLevelProgressCard() {
    const xp = SM.state.xp;
    
    // Level formula:
    // Level 1: 0 - 1000
    // Level 2: 1000 - 2000
    // Level 3: 2000 - 3000
    // Level 4: 3000 - 4500
    // Level 5 (Senior Leader): 4500 - 6000
    // Level 6 (Executive Leader): 6000+
    
    let currentLvl = 1;
    let nextLvlXp = 1000;
    let baseLvlXp = 0;
    let levelTitle = "Tập sự";

    if (xp >= 6000) {
      currentLvl = 6;
      baseLvlXp = 6000;
      nextLvlXp = 8000;
      levelTitle = "Executive Leader";
    } else if (xp >= 4500) {
      currentLvl = 5;
      baseLvlXp = 4500;
      nextLvlXp = 6000;
      levelTitle = "Senior Leader";
    } else if (xp >= 3000) {
      currentLvl = 4;
      baseLvlXp = 3000;
      nextLvlXp = 4500;
      levelTitle = "Leader Lv.4";
    } else if (xp >= 2000) {
      currentLvl = 3;
      baseLvlXp = 2000;
      nextLvlXp = 3000;
      levelTitle = "Leader Lv.3";
    } else if (xp >= 1000) {
      currentLvl = 2;
      baseLvlXp = 1000;
      nextLvlXp = 2000;
      levelTitle = "Leader Lv.2";
    }

    SM.state.level = currentLvl;
    SM.saveState();
    this.renderSidebarProfile();

    const progressPercent = Math.min(100, Math.max(0, ((xp - baseLvlXp) / (nextLvlXp - baseLvlXp)) * 100));

    const levelText = document.querySelector('#page-dashboard .text-gold-400.font-bold');
    if (levelText) {
      levelText.textContent = levelTitle;
      levelText.className = 'text-sky-400 font-bold';
    }

    const xpCount = document.querySelector('#page-dashboard .text-xs.text-bank-300');
    if (xpCount) {
      xpCount.textContent = `${xp.toLocaleString()} / ${nextLvlXp.toLocaleString()} XP`;
    }

    const progressBar = document.querySelector('#page-dashboard .bg-gradient-to-r.from-gold-500.to-gold-400');
    if (progressBar) {
      progressBar.style.width = `${progressPercent}%`;
      progressBar.className = 'h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full';
    }

    const remainingText = document.querySelector('#page-dashboard .text-xs.text-bank-300.mt-2');
    if (remainingText) {
      const remainingXp = nextLvlXp - xp;
      if (currentLvl >= 6) {
        remainingText.innerHTML = `Chúc mừng! Bạn đã đạt danh hiệu cao nhất <span class="text-sky-400 font-medium">${levelTitle}</span>.`;
      } else {
        const nextTitle = currentLvl === 4 ? "Senior Leader" : currentLvl === 5 ? "Executive Leader" : `Leader Lv.${currentLvl + 1}`;
        remainingText.innerHTML = `Còn ${remainingXp.toLocaleString()} XP để lên <span class="text-sky-400 font-medium">${nextTitle}</span>`;
      }
    }
  },

  updateDailyMissionsUI() {
    const list = document.querySelector('#page-dashboard .space-y-3');
    if (!list) return;

    // Recalculate states dynamically based on current game variables
    // Mission 1: Hoàn thành 1 tình huống
    const totalSolved = Object.values(SM.state.completedScenarios).flat().length;
    SM.state.dailyMissions[0].completed = totalSolved >= 1;

    // Mission 2: Giải 2 bài Quản trị rủi ro
    const riskSolved = SM.state.completedScenarios.risk.length;
    SM.state.dailyMissions[1].progress = Math.min(2, riskSolved);
    SM.state.dailyMissions[1].completed = riskSolved >= 2;

    // Mission 3: Hoàn thành module Coaching
    const coachingSolved = SM.state.completedScenarios.coaching.length;
    SM.state.dailyMissions[2].completed = coachingSolved >= 10;

    SM.saveState();

    list.innerHTML = SM.state.dailyMissions.map((m, idx) => {
      let iconHTML = '';
      let statusText = '';
      let actionHTML = '';

      if (m.completed) {
        iconHTML = `<div class="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center"><i data-lucide="check" class="w-4 h-4 text-emerald-400"></i></div>`;
        statusText = `<span class="text-xs text-emerald-400 font-medium">Hoàn thành</span>`;
      } else {
        const iconColor = idx === 1 ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400';
        const iconName = idx === 1 ? 'shield' : 'heart';
        iconHTML = `<div class="w-8 h-8 rounded-full ${iconColor} flex items-center justify-center"><i data-lucide="${iconName}" class="w-4 h-4"></i></div>`;
        
        if (m.progress !== undefined) {
          statusText = `<span class="text-xs text-slate-400">${m.progress}/${m.target}</span>`;
        } else {
          statusText = `<span class="text-xs text-slate-400">Chưa hoàn thành</span>`;
        }
        actionHTML = `onclick="App.navigate('challenges')"`;
      }

      return `
        <div class="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3 ${m.completed ? '' : 'cursor-pointer hover:bg-slate-800'}" ${actionHTML}>
          ${iconHTML}
          <div class="flex-1">
            <div class="text-sm font-medium ${m.completed ? 'text-slate-400 line-through' : 'text-slate-200'}">${m.text}</div>
            <div class="text-xs text-slate-400">+${m.xp} XP</div>
          </div>
          ${statusText}
        </div>
      `;
    }).join('');

    lucide.createIcons();
  },

  // Challenges Tab
  renderCompetencies() {
    const grid = document.getElementById('competency-grid');
    if (!grid) return;

    grid.innerHTML = competencies.map(c => {
      // Calculate real completion progress
      const solved = SM.state.completedScenarios[c.id]?.length || 0;
      const progress = Math.round((solved / 10) * 100);
      c.progress = progress;

      return `
        <div class="bg-slate-800/80 rounded-xl border border-slate-700/60 p-5 card-hover cursor-pointer" onclick="App.startCategory('${c.id}')">
          <div class="w-10 h-10 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center mb-3">
            <i data-lucide="${c.icon}" class="w-5 h-5 text-white"></i>
          </div>
          <h4 class="font-bold text-sm mb-1 text-slate-100">${c.name}</h4>
          <p class="text-xs text-slate-400 mb-3">Đã giải: ${solved}/10 tình huống</p>
          <div class="flex items-center gap-2">
            <div class="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full" style="width:${progress}%"></div>
            </div>
            <span class="text-xs text-sky-400 font-semibold">${progress}%</span>
          </div>
        </div>
      `;
    }).join('');

    document.getElementById('scenario-area').classList.add('hidden');
    grid.classList.remove('hidden');
    lucide.createIcons();
  },

  startCategory(id) {
    this.currentCategory = id;
    
    // Find next unsolved scenario in this category
    const completedIndices = SM.state.completedScenarios[id] || [];
    let nextIndex = 0;
    
    for (let i = 0; i < 10; i++) {
      if (!completedIndices.includes(i)) {
        nextIndex = i;
        break;
      }
    }
    
    // If all solved, repeat from first
    if (completedIndices.length === 10) {
      nextIndex = 0;
    }

    this.currentScenarioIndex = nextIndex;
    document.getElementById('competency-grid').classList.add('hidden');
    document.getElementById('scenario-area').classList.remove('hidden');
    this.renderScenario();
  },

  renderScenario() {
    const catScenarios = scenarios[this.currentCategory] || scenarios.team;
    const s = catScenarios[this.currentScenarioIndex];
    const catName = competencies.find(c => c.id === this.currentCategory)?.name || '';
    
    this.answered = false;
    this.doubleActive = false;
    this.selectedOptionIndex = null;

    document.getElementById('scenario-category').textContent = catName;
    document.getElementById('scenario-counter').textContent = `Câu ${this.currentScenarioIndex + 1}/10`;
    document.getElementById('scenario-title').textContent = s.title;
    document.getElementById('scenario-desc').textContent = s.desc;
    document.getElementById('scenario-result').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');

    // Render option buttons
    const optionsDiv = document.getElementById('scenario-options');
    optionsDiv.innerHTML = s.options.map((o, i) => `
      <button onclick="App.selectOption(${i})" class="option-btn w-full text-left p-4 rounded-lg border border-slate-700/60 hover:border-blue-500 hover:bg-blue-500/5 transition text-sm flex items-start gap-3 text-slate-300" data-idx="${i}">
        <span class="font-bold text-sky-400 mr-1">${String.fromCharCode(65+i)}.</span>
        <span class="flex-1">${o.text}</span>
      </button>
    `).join('');

    // Render powerup UI overlay
    this.renderPowerupsUI();
    lucide.createIcons();
  },

  renderPowerupsUI() {
    const powerupsArea = document.getElementById('powerups-area');
    if (!powerupsArea) return;

    powerupsArea.innerHTML = `
      <div class="flex gap-3 mt-4 items-center">
        <span class="text-xs text-slate-400 font-medium">Quyền trợ giúp:</span>
        <button id="btn-5050" onclick="App.useFiftyFifty()" class="powerup-btn px-3 py-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 text-xs flex items-center gap-1 text-sky-400 hover:bg-blue-500/20 transition" ${SM.state.lifelines.fiftyFifty <= 0 || this.answered ? 'disabled' : ''}>
          <i data-lucide="help-circle" class="w-3.5 h-3.5"></i>
          50:50 (${SM.state.lifelines.fiftyFifty})
        </button>
        <button id="btn-double" onclick="App.useDoublePoints()" class="powerup-btn px-3 py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs flex items-center gap-1 text-amber-400 hover:bg-amber-500/20 transition ${this.doubleActive ? 'powerup-active' : ''}" ${SM.state.lifelines.doublePoints <= 0 || this.answered ? 'disabled' : ''}>
          <i data-lucide="zap" class="w-3.5 h-3.5"></i>
          Nhân đôi XP (${SM.state.lifelines.doublePoints})
        </button>
      </div>
    `;
  },

  useFiftyFifty() {
    if (this.answered || SM.state.lifelines.fiftyFifty <= 0) return;
    
    SM.state.lifelines.fiftyFifty -= 1;
    SM.saveState();
    
    Audio.playPowerup();
    
    const catScenarios = scenarios[this.currentCategory] || scenarios.team;
    const s = catScenarios[this.currentScenarioIndex];
    
    // Find correct index
    const correctIdx = s.options.findIndex(o => o.score === 100);
    
    // Find indices of wrong options
    const wrongIndices = [];
    s.options.forEach((o, i) => {
      if (i !== correctIdx) {
        wrongIndices.push(i);
      }
    });

    // Randomly select one wrong option to KEEP, eliminate other two
    const keepWrongIdx = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
    const eliminateIndices = wrongIndices.filter(idx => idx !== keepWrongIdx);

    // Add CSS class to dim and disable eliminated options
    eliminateIndices.forEach(idx => {
      const btn = document.querySelector(`.option-btn[data-idx="${idx}"]`);
      if (btn) {
        btn.classList.add('eliminated');
        btn.disabled = true;
      }
    });

    // Trigger lifeline badge check
    this.checkAndUnlockBadges('lifeline_use');
    this.renderPowerupsUI();
    lucide.createIcons();
  },

  useDoublePoints() {
    if (this.answered || SM.state.lifelines.doublePoints <= 0 || this.doubleActive) return;
    
    this.doubleActive = true;
    SM.state.lifelines.doublePoints -= 1;
    SM.state.doubleUseCount += 1;
    SM.saveState();
    
    Audio.playPowerup();
    
    // Toggle active state visualization
    const btn = document.getElementById('btn-double');
    if (btn) {
      btn.classList.add('powerup-active');
    }

    this.checkAndUnlockBadges('double_count');
    this.renderPowerupsUI();
    lucide.createIcons();
  },

  selectOption(idx) {
    if (this.answered) return;
    this.answered = true;
    this.selectedOptionIndex = idx;

    const catScenarios = scenarios[this.currentCategory] || scenarios.team;
    const s = catScenarios[this.currentScenarioIndex];
    const option = s.options[idx];
    const isPerfect = option.score === 100;

    // Sound and score multipliers
    let baseScore = option.score;
    let earnedXp = baseScore;

    if (this.doubleActive) {
      if (isPerfect) {
        earnedXp = baseScore * 2; // double points!
      } else {
        earnedXp = 0; // double or nothing penalty!
      }
    }

    if (isPerfect) {
      Audio.playCorrect();
      SM.state.perfectStreak += 1;
    } else {
      Audio.playWrong();
      SM.state.perfectStreak = 0; // reset perfect streak
    }

    // Save completed status
    const completedIndices = SM.state.completedScenarios[this.currentCategory] || [];
    if (!completedIndices.includes(this.currentScenarioIndex)) {
      completedIndices.push(this.currentScenarioIndex);
      SM.state.completedScenarios[this.currentCategory] = completedIndices;
    }

    // Add XP
    SM.state.xp += earnedXp;
    SM.state.todayXp += earnedXp;

    // Record history
    SM.state.history.push({
      category: this.currentCategory,
      index: this.currentScenarioIndex,
      score: option.score,
      xpGained: earnedXp,
      timestamp: Date.now()
    });

    // Update competency score (running average of completed scenarios in this category)
    const categoryCompleted = SM.state.completedScenarios[this.currentCategory];
    const categoryScenarios = scenarios[this.currentCategory] || [];
    let scoreSum = 0;
    categoryCompleted.forEach(scenIdx => {
      // Find the highest score user achieved in history for this index
      const records = SM.state.history.filter(h => h.category === this.currentCategory && h.index === scenIdx);
      if (records.length > 0) {
        const maxScore = Math.max(...records.map(r => r.score));
        scoreSum += maxScore;
      }
    });
    SM.state.competencyScores[this.currentCategory] = Math.round(scoreSum / categoryCompleted.length);

    SM.saveState();

    // Show correct/incorrect options UI
    document.querySelectorAll('.option-btn').forEach((btn, i) => {
      const opt = s.options[i];
      if (i === idx) {
        btn.classList.add(opt.score === 100 ? 'border-emerald-500' : opt.score >= 50 ? 'border-amber-500' : 'border-rose-500');
        btn.classList.add(opt.score === 100 ? 'bg-emerald-500/10' : opt.score >= 50 ? 'bg-amber-500/10' : 'bg-rose-500/10');
      }
      if (opt.score === 100 && i !== idx) {
        // Highlight correct one in green
        btn.classList.add('border-emerald-500', 'bg-emerald-500/10');
      }
      btn.disabled = true;
    });

    // Display result panel
    const resultPanel = document.getElementById('scenario-result');
    resultPanel.className = `mt-5 rounded-lg p-4 border ${isPerfect ? 'bg-emerald-500/5 border-emerald-500/30' : 'bg-slate-800/80 border-slate-700/60'}`;
    
    let xpText = `+${earnedXp} XP`;
    if (this.doubleActive) {
      xpText = isPerfect ? `+${earnedXp} XP (ĐÃ NHÂN ĐÔI!)` : `0 XP (Phạt Nhân Đôi thất bại)`;
    }

    resultPanel.innerHTML = `
      <div class="flex items-start gap-3">
        <div class="w-8 h-8 rounded-full ${isPerfect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'} flex items-center justify-center shrink-0">
          <i data-lucide="${isPerfect ? 'check-circle' : 'alert-circle'}" class="w-5 h-5"></i>
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-bold text-sm mb-1 ${isPerfect ? 'text-emerald-400' : 'text-amber-400'}">
            ${isPerfect ? 'Đáp án xuất sắc!' : 'Chưa phải là tối ưu nhất'} (${xpText})
          </div>
          <p class="text-xs text-slate-400 leading-relaxed">${option.feedback}</p>
        </div>
      </div>
    `;
    resultPanel.classList.remove('hidden');
    document.getElementById('next-btn').classList.remove('hidden');

    // Run gamification checks
    this.checkLevelUp();
    this.checkAndUnlockBadges();
    this.updateDashboardStats();
    this.updateDailyMissionsUI();

    this.renderPowerupsUI();
    lucide.createIcons();
  },

  nextScenario() {
    const completedIndices = SM.state.completedScenarios[this.currentCategory] || [];
    
    // Check if category is 100% completed
    if (completedIndices.length === 10) {
      alert(`Chúc mừng! Bạn đã hoàn thành toàn bộ 10 tình huống thuộc chuyên đề "${competencies.find(c => c.id === this.currentCategory)?.name}".`);
      this.closeScenario();
      return;
    }

    // Find next unsolved
    let nextIndex = this.currentScenarioIndex;
    for (let i = 0; i < 10; i++) {
      const idx = (this.currentScenarioIndex + 1 + i) % 10;
      if (!completedIndices.includes(idx)) {
        nextIndex = idx;
        break;
      }
    }

    this.currentScenarioIndex = nextIndex;
    this.renderScenario();
  },

  closeScenario() {
    document.getElementById('scenario-area').classList.add('hidden');
    document.getElementById('competency-grid').classList.remove('hidden');
    this.renderCompetencies();
  },

  checkLevelUp() {
    const currentLevel = SM.state.level;
    const xp = SM.state.xp;
    
    // Check if new level is higher than current saved level
    let evaluatedLevel = 1;
    if (xp >= 6000) evaluatedLevel = 6;
    else if (xp >= 4500) evaluatedLevel = 5;
    else if (xp >= 3000) evaluatedLevel = 4;
    else if (xp >= 2000) evaluatedLevel = 3;
    else if (xp >= 1000) evaluatedLevel = 2;

    if (evaluatedLevel > currentLevel) {
      SM.state.level = evaluatedLevel;
      SM.saveState();
      
      // Trigger level-up modal celebration!
      setTimeout(() => {
        Audio.playLevelUp();
        Confetti.start();
        this.showLevelUpModal(evaluatedLevel);
      }, 500);
    }
  },

  showLevelUpModal(newLevel) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center modal-overlay';
    
    const titles = {
      2: "Leader Cấp độ 2",
      3: "Leader Cấp độ 3",
      4: "Leader Cấp độ 4",
      5: "Senior Leader (Lãnh đạo Cấp cao)",
      6: "Executive Leader (Lãnh đạo Tối cao)"
    };

    modal.innerHTML = `
      <div class="bg-slate-900 border border-blue-500/40 rounded-2xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl relative overflow-hidden">
        <div class="absolute -top-12 -left-12 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
        <div class="absolute -bottom-12 -right-12 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl"></div>
        
        <div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-sky-400 rounded-full flex items-center justify-center pulse-ring">
          <i data-lucide="crown" class="w-10 h-10 text-white"></i>
        </div>
        
        <h2 class="text-2xl font-bold text-white mb-2">Thăng Cấp Lãnh Đạo!</h2>
        <p class="text-sm text-slate-400 mb-6">Bạn đã được thăng chức lên vị trí mới:</p>
        
        <div class="bg-blue-500/10 border border-blue-500/20 rounded-xl py-3 px-4 mb-6">
          <span class="text-xl font-extrabold text-sky-400 tracking-wide">${titles[newLevel] || `Cấp độ ${newLevel}`}</span>
        </div>
        
        <button id="close-lvl-modal" class="w-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold py-3 rounded-lg transition">
          Tiếp tục hành trình
        </button>
      </div>
    `;

    document.body.appendChild(modal);
    lucide.createIcons();

    document.getElementById('close-lvl-modal').addEventListener('click', () => {
      modal.remove();
    });
  },

  checkAndUnlockBadges(triggerType = null) {
    let unlockedAny = false;

    badges.forEach(b => {
      // Skip already unlocked
      if (SM.state.badgeUnlocks.includes(b.id)) return;

      let isEligible = false;
      const req = b.requirement;

      if (req.type === 'category') {
        const solved = SM.state.completedScenarios[req.cat]?.length || 0;
        isEligible = solved >= req.count;
      } else if (req.type === 'streak') {
        isEligible = SM.state.streak >= req.days;
      } else if (req.type === 'xp') {
        isEligible = SM.state.xp >= req.value;
      } else if (req.type === 'perfect_streak') {
        isEligible = SM.state.perfectStreak >= req.count;
      } else if (req.type === 'double_count') {
        isEligible = SM.state.doubleUseCount >= req.count;
      } else if (req.type === 'lifeline_use') {
        const totalUsed = (3 - SM.state.lifelines.fiftyFifty) + (2 - SM.state.lifelines.doublePoints);
        isEligible = totalUsed >= req.count;
      } else if (req.type === 'rank') {
        isEligible = SM.state.rank <= req.maxRank;
      } else if (req.type === 'complete_all') {
        const totalSolved = Object.values(SM.state.completedScenarios).flat().length;
        isEligible = totalSolved >= req.count;
      }

      if (isEligible) {
        SM.state.badgeUnlocks.push(b.id);
        unlockedAny = true;
        
        // Custom unlock notification toast
        setTimeout(() => {
          this.showBadgeUnlockToast(b);
        }, 1000);
      }
    });

    if (unlockedAny) {
      SM.saveState();
    }
  },

  showBadgeUnlockToast(badge) {
    Audio.playBadge();
    Confetti.start();

    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 border-2 border-amber-500/40 rounded-xl p-4 shadow-2xl fade-in max-w-sm';
    toast.innerHTML = `
      <div class="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shrink-0 shadow-lg relative">
        <i data-lucide="${badge.icon}" class="w-6 h-6 text-slate-900"></i>
        <div class="absolute inset-0 rounded-full badge-shine"></div>
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-xs text-amber-400 font-bold uppercase tracking-wider mb-0.5">Mở khóa huy hiệu!</div>
        <div class="text-sm font-bold text-white truncate">${badge.name}</div>
        <div class="text-xs text-slate-400 leading-tight">${badge.desc}</div>
      </div>
    `;

    document.body.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
      toast.remove();
    }, 4500);
  },

  // Leaderboard Tab
  renderLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    if (!list) return;

    // Generate leaderboard data with user dynamically placed based on XP
    const usersList = initialLeaderboard.map(p => {
      if (p.isUser) {
        return {
          ...p,
          xp: SM.state.xp,
          level: SM.state.level >= 5 ? 'Senior Leader' : SM.state.level >= 6 ? 'Executive Leader' : `Leader Lv.${SM.state.level}`
        };
      }
      return p;
    });

    // Sort by XP desc
    usersList.sort((a, b) => b.xp - a.xp);

    // Update user rank in state
    const userIndex = usersList.findIndex(p => p.isUser);
    const newRank = userIndex + 1;
    
    if (newRank !== SM.state.rank) {
      SM.state.rank = newRank;
      SM.saveState();
      this.checkAndUnlockBadges('rank');
    }

    list.innerHTML = usersList.map((p, i) => {
      const isMe = p.isUser;
      const rankClass = i < 3 ? 'bg-gradient-to-br from-amber-400 to-yellow-600 text-slate-900 shadow-md' : 'bg-slate-700 text-slate-300';
      const rankGlow = isMe ? 'bg-blue-500/5 border-l-4 border-blue-500' : '';
      
      return `
        <div class="flex items-center gap-4 p-4 ${i < usersList.length-1 ? 'border-b border-slate-700/60' : ''} ${rankGlow}">
          <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${rankClass}">
            ${i+1}
          </div>
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-sky-400 flex items-center justify-center font-bold text-sm text-white shadow">
            ${p.name.split(' ').slice(-1)[0][0]}${p.name.split(' ').slice(-2,-1)[0]?.[0]||''}
          </div>
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-sm truncate text-slate-200 flex items-center gap-1.5">
              ${p.name}
              ${isMe ? '<span class="text-xs bg-blue-500/20 text-sky-400 px-1.5 py-0.5 rounded-full font-bold">Bạn</span>' : ''}
            </div>
            <div class="text-xs text-slate-400 truncate">${p.title}</div>
          </div>
          <div class="text-right">
            <div class="font-extrabold text-sm text-sky-400">${p.xp.toLocaleString()} XP</div>
            <div class="text-xs text-slate-400">${p.level}</div>
          </div>
        </div>
      `;
    }).join('');
  },

  // Badges Tab
  renderBadges() {
    const grid = document.getElementById('badges-grid');
    if (!grid) return;

    grid.innerHTML = badges.map(b => {
      const unlocked = SM.state.badgeUnlocks.includes(b.id);
      
      return `
        <div class="bg-slate-800/80 rounded-xl border border-slate-700/60 p-4 text-center card-hover ${unlocked ? 'opacity-100' : 'opacity-40'} relative group">
          <div class="w-14 h-14 mx-auto mb-3 rounded-full ${unlocked ? 'bg-gradient-to-br from-amber-400 to-yellow-600 shadow-lg' : 'bg-slate-700'} flex items-center justify-center relative">
            <i data-lucide="${b.icon}" class="w-6 h-6 ${unlocked ? 'text-slate-900' : 'text-slate-400'}"></i>
            ${unlocked ? '<div class="absolute inset-0 rounded-full badge-shine"></div>' : ''}
          </div>
          <h4 class="font-bold text-xs mb-1 text-slate-200">${b.name}</h4>
          <p class="text-[10px] text-slate-400 leading-snug h-8 flex items-center justify-center">${b.desc}</p>
          ${unlocked ? 
            '<div class="mt-2 text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 py-0.5 rounded">✓ Đã mở khóa</div>' : 
            '<div class="mt-2 text-[10px] text-slate-500 bg-slate-900 py-0.5 rounded">🔒 Chưa mở khóa</div>'
          }
        </div>
      `;
    }).join('');
    lucide.createIcons();
  },

  // Report Tab
  renderReport() {
    this.renderRadarChart();
    
    // Overall Stats
    const totalSolved = Object.values(SM.state.completedScenarios).flat().length;
    const history = SM.state.history;
    
    // Calculate maturity grade
    let grade = 'C';
    let avgScore = 0;
    if (history.length > 0) {
      const sum = history.reduce((acc, h) => acc + h.score, 0);
      avgScore = Math.round(sum / history.length);
      
      if (avgScore >= 90) grade = 'A+';
      else if (avgScore >= 80) grade = 'A';
      else if (avgScore >= 70) grade = 'B+';
      else if (avgScore >= 60) grade = 'B';
      else if (avgScore >= 50) grade = 'C+';
    } else {
      avgScore = 65; // default fallback if fresh
      grade = 'B';
    }

    const gradeEl = document.querySelector('#page-report div.mt-6 div:nth-child(1) .text-3xl');
    if (gradeEl) {
      gradeEl.textContent = grade;
      gradeEl.className = 'text-3xl font-extrabold text-sky-400';
    }

    const correctRateEl = document.querySelector('#page-report div.mt-6 div:nth-child(2) .text-3xl');
    if (correctRateEl) {
      correctRateEl.textContent = `${avgScore}%`;
      correctRateEl.className = 'text-3xl font-extrabold text-emerald-400';
    }

    const totalSolvedEl = document.querySelector('#page-report div.mt-6 div:nth-child(3) .text-3xl');
    if (totalSolvedEl) {
      totalSolvedEl.textContent = totalSolved;
      totalSolvedEl.className = 'text-3xl font-extrabold text-blue-400';
    }

    // Dynamic Roadmap
    const roadmap = document.getElementById('roadmap');
    if (roadmap) {
      const suggestions = [];
      const scores = SM.state.competencyScores;

      const keys = Object.keys(scores);
      keys.forEach(k => {
        const score = scores[k];
        const name = competencies.find(c => c.id === k)?.name || '';
        
        if (score < 60) {
          suggestions.push({
            priority: 'Cao',
            text: `Rèn luyện thêm chuyên đề ${name} - Điểm hiện tại ở mức yếu (${score}%). Cần thực hành thêm.`,
            color: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
          });
        } else if (score < 80) {
          suggestions.push({
            priority: 'Trung bình',
            text: `Cải thiện chuyên đề ${name} (${score}%). Cần chọn các giải pháp dài hạn và tối ưu hơn.`,
            color: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
          });
        }
      });

      // Default suggestions if all are high
      if (suggestions.length === 0) {
        suggestions.push({
          priority: 'Duy trì',
          text: 'Tất cả năng lực lãnh đạo đều ở mức xuất sắc! Hãy tiếp tục duy trì và kèm cặp các thế hệ quản lý kế cận.',
          color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
        });
      }

      roadmap.innerHTML = suggestions.map(s => `
        <div class="flex items-start gap-3 rounded-lg p-3 border ${s.color}">
          <span class="text-xs font-bold shrink-0 mt-0.5 w-16">[${s.priority}]</span>
          <span class="text-xs text-slate-300 leading-snug">${s.text}</span>
        </div>
      `).join('');
    }
  },

  renderRadarChart() {
    const radarContainer = document.getElementById('radar-chart');
    if (!radarContainer) return;

    // Define center and coordinates
    const size = 300;
    const center = size / 2;
    const rMax = 100;
    const numAxes = 7;
    const angleStep = (Math.PI * 2) / numAxes;

    const scores = SM.state.competencyScores;
    const keys = ['strategy', 'team', 'coaching', 'risk', 'change', 'service', 'ethics'];
    
    // Compute polygon points for grid lines (rings at 20%, 40%, 60%, 80%, 100%)
    let gridHTML = '';
    for (let factor = 0.2; factor <= 1.0; factor += 0.2) {
      const radius = rMax * factor;
      const points = [];
      for (let i = 0; i < numAxes; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        points.push(`${x},${y}`);
      }
      gridHTML += `<polygon points="${points.join(' ')}" class="radar-grid" fill="none" stroke="rgba(148, 163, 184, 0.15)"></polygon>`;
    }

    // Compute axis lines and text labels
    let axisHTML = '';
    let labelsHTML = '';
    for (let i = 0; i < numAxes; i++) {
      const angle = i * angleStep - Math.PI / 2;
      
      // Axis line
      const outerX = center + rMax * Math.cos(angle);
      const outerY = center + rMax * Math.sin(angle);
      axisHTML += `<line x1="${center}" y1="${center}" x2="${outerX}" y2="${outerY}" class="radar-axis" stroke="rgba(148, 163, 184, 0.25)"></line>`;
      
      // Labels placement slightly offset
      const textRadius = rMax + 20;
      const labelX = center + textRadius * Math.cos(angle);
      const labelY = center + textRadius * Math.sin(angle);
      
      // Text alignment anchor adjustment
      let anchor = 'middle';
      if (Math.cos(angle) > 0.1) anchor = 'start';
      else if (Math.cos(angle) < -0.1) anchor = 'end';

      const compName = competencies.find(c => c.id === keys[i])?.name || '';
      // Slice names if too long
      const displayName = compName.length > 15 ? compName.split(' ')[0] + ' ' + (compName.split(' ')[1] || '') : compName;

      labelsHTML += `<text x="${labelX}" y="${labelY + 4}" text-anchor="${anchor}" class="radar-label fill-slate-400 text-[9px] font-semibold">${displayName}</text>`;
    }

    // Compute user value polygon points
    const userPoints = [];
    const pointsList = [];
    for (let i = 0; i < numAxes; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const key = keys[i];
      const score = scores[key] || 0;
      const radius = rMax * (score / 100);
      
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      userPoints.push(`${x},${y}`);
      pointsList.push({x, y, score});
    }

    const userPolygonHTML = `<polygon points="${userPoints.join(' ')}" class="radar-area" fill="rgba(37, 99, 235, 0.25)" stroke="#3b82f6" stroke-width="2.5"></polygon>`;

    // Generate small indicator dots on vertices
    const dotsHTML = pointsList.map(p => 
      `<circle cx="${p.x}" cy="${p.y}" r="4.5" class="radar-point" fill="#ffffff" stroke="#3b82f6" stroke-width="2.5"><title>${p.score}%</title></circle>`
    ).join('');

    // Assemble final SVG
    radarContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center p-2">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="w-full max-w-[280px]">
          ${gridHTML}
          ${axisHTML}
          ${userPolygonHTML}
          ${dotsHTML}
          ${labelsHTML}
        </svg>
        <div class="grid grid-cols-2 gap-x-6 gap-y-2 w-full mt-4 text-[11px] text-slate-400">
          ${keys.map(k => {
            const name = competencies.find(c => c.id === k)?.name || '';
            const score = scores[k] || 0;
            return `
              <div class="flex justify-between border-b border-slate-800/60 pb-1">
                <span>${name}</span>
                <span class="font-extrabold text-sky-400">${score}%</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  // Sound system toggle
  toggleSound() {
    SM.state.soundEnabled = !SM.state.soundEnabled;
    SM.saveState();
    Audio.init(); // Initialize audio context on user action
    this.renderSoundToggleUI();
  },

  renderSoundToggleUI() {
    const soundBtn = document.getElementById('sound-toggle-btn');
    if (!soundBtn) return;

    if (SM.state.soundEnabled) {
      soundBtn.innerHTML = `<i data-lucide="volume-2" class="w-4 h-4"></i>`;
      soundBtn.classList.remove('text-slate-500');
      soundBtn.classList.add('text-sky-400');
    } else {
      soundBtn.innerHTML = `<i data-lucide="volume-x" class="w-4 h-4"></i>`;
      soundBtn.classList.remove('text-sky-400');
      soundBtn.classList.add('text-slate-500');
    }
    lucide.createIcons();
  }
};

// Expose functions globally for HTML inline events
window.App = App;
window.elementSdk = window.elementSdk || {
  init: (config) => console.log('Mock element SDK init', config)
};

// Bind Element SDK Custom Configuration Toggles
const defaultConfig = {
  app_title: 'Banking Leadership Academy',
  welcome_text: 'Chào mừng trở lại',
  background_color: '#0b0f19',
  surface_color: '#131b2e',
  text_color: '#f8fafc',
  primary_action_color: '#2563eb',
  secondary_action_color: '#06b6d4',
  font_family: 'Plus Jakarta Sans',
  font_size: 16
};

window.elementSdk.init({
  defaultConfig,
  onConfigChange: async (config) => {
    const title = config.app_title || defaultConfig.app_title;
    const welcome = config.welcome_text || defaultConfig.welcome_text;
    const bg = config.background_color || defaultConfig.background_color;
    const surface = config.surface_color || defaultConfig.surface_color;
    const text = config.text_color || defaultConfig.text_color;
    const primary = config.primary_action_color || defaultConfig.primary_action_color;
    const secondary = config.secondary_action_color || defaultConfig.secondary_action_color;
    const font = config.font_family || defaultConfig.font_family;
    const size = config.font_size || defaultConfig.font_size;

    document.getElementById('sidebar-title').textContent = title;
    document.getElementById('welcome-heading').textContent = `${welcome}, Nguyễn Thành!`;

    // Apply color modifications dynamically to document styling elements
    document.documentElement.style.setProperty('--bg-color', bg);
    document.documentElement.style.setProperty('--surface-color', surface);
    document.documentElement.style.setProperty('--text-primary', text);
    document.documentElement.style.setProperty('--primary-action', primary);
    document.documentElement.style.setProperty('--secondary-action', secondary);
    document.documentElement.style.setProperty('--font-family', `${font}, sans-serif`);
    
    document.body.style.fontSize = `${size}px`;
    
    // Apply styling parameters back into the DOM
    document.body.style.backgroundColor = bg;
    document.getElementById('sidebar').style.backgroundColor = surface;
    document.body.style.color = text;
  },
  mapToCapabilities: (config) => ({
    recolorables: [
      { get: () => config.background_color || defaultConfig.background_color, set: (v) => { config.background_color = v; window.elementSdk.setConfig({ background_color: v }); }},
      { get: () => config.surface_color || defaultConfig.surface_color, set: (v) => { config.surface_color = v; window.elementSdk.setConfig({ surface_color: v }); }},
      { get: () => config.text_color || defaultConfig.text_color, set: (v) => { config.text_color = v; window.elementSdk.setConfig({ text_color: v }); }},
      { get: () => config.primary_action_color || defaultConfig.primary_action_color, set: (v) => { config.primary_action_color = v; window.elementSdk.setConfig({ primary_action_color: v }); }},
      { get: () => config.secondary_action_color || defaultConfig.secondary_action_color, set: (v) => { config.secondary_action_color = v; window.elementSdk.setConfig({ secondary_action_color: v }); }}
    ],
    borderables: [],
    fontEditable: { get: () => config.font_family || defaultConfig.font_family, set: (v) => { config.font_family = v; window.elementSdk.setConfig({ font_family: v }); }},
    fontSizeable: { get: () => config.font_size || defaultConfig.font_size, set: (v) => { config.font_size = v; window.elementSdk.setConfig({ font_size: v }); }}
  }),
  mapToEditPanelValues: (config) => new Map([
    ['app_title', config.app_title || defaultConfig.app_title],
    ['welcome_text', config.welcome_text || defaultConfig.welcome_text]
  ])
});

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', () => {
  App.init();
});

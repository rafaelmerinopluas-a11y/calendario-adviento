/**
 * ==========================================================================
 * 24 DÍAS CONTIGO - CALENDARIO DE ADVIENTO 2026 (VERSIÓN FINAL)
 * app.js - Lógica integral en Vanilla JavaScript
 * ==========================================================================
 */

(function () {
  'use strict';

  // 1. CONSTANTES Y CLAVES DE ALMACENAMIENTO
  const STORAGE_KEYS = {
    OPENED_DAYS: 'adviento_2026_abiertos',
    PWA_DISMISSED: 'pwa_prompt_dismissed',
    NOTIF_STEP_DONE: 'notif_step_done',
    CALENDAR_UNLOCKED: 'calendar_unlocked',
    LAST_ENABLED_DAY: 'ultimoDiaHabilitado',
    USED_VOUCHERS: 'adviento_2026_vouchers_usados',
    QUIZ_DAY5_DONE: 'adviento_2026_quiz5_completado',
    CHECKLIST_DAY21: 'adviento_2026_planes_2027',
    KISS_BANK: 'adviento_2026_banco_besos',
    WISHBOX_DAY22: 'adviento_2026_deseo_2027',
    AUDIO_MUTED: 'adviento_2026_audio_muted'
  };

  const TARGET_YEAR = 2026;
  const TARGET_MONTH = 12;
  const TOTAL_DAYS = 24;
  const TIMEZONE = 'America/Guayaquil';

  // 2. REFERENCIAS AL DOM
  const dom = {
    appWrapper: document.getElementById('app-wrapper'),
    grid: document.getElementById('calendar-grid'),
    progressText: document.getElementById('progress-text'),
    progressPercentage: document.getElementById('progress-percentage'),
    progressFill: document.getElementById('progress-fill'),
    progressBar: document.getElementById('progress-bar-container'),
    bethlehemStar: document.getElementById('bethlehem-star'),
    christmasRibbon: document.getElementById('christmas-ribbon'),
    previewBanner: document.getElementById('preview-banner'),
    btnResetStorage: document.getElementById('btn-reset-storage'),
    btnTestNotif: document.getElementById('btn-test-notif'),
    btnResetVaultApp: document.getElementById('btn-reset-vault-app'),
    btnEnableNotifications: document.getElementById('btn-enable-notifications'),
    newDayBanner: document.getElementById('new-day-banner'),
    newDayBannerText: document.getElementById('new-day-banner-text'),
    btnCloseNewDayBanner: document.getElementById('btn-close-new-day-banner'),
    btnAudioToggle: document.getElementById('btn-audio-toggle'),
    explosionLayer: document.getElementById('explosion-layer'),
    // Bienvenida Paso 1: PWA
    pwaOverlay: document.getElementById('pwa-install-overlay'),
    btnPwaInstall: document.getElementById('btn-pwa-install'),
    btnPwaContinue: document.getElementById('btn-pwa-continue'),
    // Bienvenida Paso 2: Notificaciones
    notifOverlay: document.getElementById('notif-overlay'),
    btnNotifActivate: document.getElementById('btn-notif-activate'),
    btnNotifSkip: document.getElementById('btn-notif-skip'),
    // Bienvenida Paso 3: Bóveda
    vaultOverlay: document.getElementById('vault-overlay'),
    vaultCard: document.getElementById('vault-card'),
    gearDay: document.getElementById('gear-day'),
    gearMonth: document.getElementById('gear-month'),
    gearYear: document.getElementById('gear-year'),
    gearDayVal: document.getElementById('gear-day-val'),
    gearMonthVal: document.getElementById('gear-month-val'),
    gearYearVal: document.getElementById('gear-year-val'),
    vaultFeedback: document.getElementById('vault-feedback'),
    btnVaultUnlock: document.getElementById('btn-vault-unlock'),
    // Modal principal
    modal: document.getElementById('advent-modal'),
    modalCard: document.getElementById('modal-card'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalAcceptBtn: document.getElementById('modal-accept-btn'),
    modalBadgeDay: document.getElementById('modal-badge-day'),
    modalCategory: document.getElementById('modal-category'),
    modalTitle: document.getElementById('modal-title'),
    modalDynamicContent: document.getElementById('modal-dynamic-content'),
    modalStatusText: document.getElementById('modal-status-text'),
    // Lightbox Día 15
    photoLightbox: document.getElementById('photo-lightbox'),
    lightboxOverlayBg: document.getElementById('lightbox-overlay-bg'),
    lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
    lightboxImgSlot: document.getElementById('lightbox-img-slot'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    // Toast y Footer
    toast: document.getElementById('toast'),
    toastIcon: document.getElementById('toast-icon'),
    toastMessage: document.getElementById('toast-message'),
    timezoneIndicator: document.getElementById('timezone-indicator')
  };

  const urlParams = new URLSearchParams(window.location.search);
  const isPreviewMode = urlParams.get('preview') === 'true';

  let lastActiveElement = null;
  let toastTimeoutId = null;
  let deferredInstallPrompt = null;
  let activeModalCleanup = null;
  let isMilestoneAnimating = false;

  // 3. UTILIDADES DE ALMACENAMIENTO SEGURO
  const store = {
    get(key, fallback = null) {
      try {
        const val = localStorage.getItem(key);
        return val !== null ? val : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, val);
      } catch (e) {
        console.warn('Error guardando en localStorage:', e);
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch (e) { /* noop */ }
    },
    getJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    setJSON(key, obj) {
      try {
        localStorage.setItem(key, JSON.stringify(obj));
      } catch (e) {
        console.warn('Error guardando JSON:', e);
      }
    }
  };

  // 4. SISTEMA DE AUDIO (MÚSICA CONTINUA + SINTETIZADOR + SFX WEB AUDIO)
  const AudioEngine = {
    ctx: null,
    bgAudio: null,
    useSynthMusic: false,
    synthTimer: null,
    synthNoteIdx: 0,
    started: false,
    muted: store.get(STORAGE_KEYS.AUDIO_MUTED) === 'true',
    pausedByMedia: false,

    melody: [
      { f: 659.25, d: 0.28 }, { f: 659.25, d: 0.28 }, { f: 659.25, d: 0.56 },
      { f: 659.25, d: 0.28 }, { f: 659.25, d: 0.28 }, { f: 659.25, d: 0.56 },
      { f: 659.25, d: 0.28 }, { f: 783.99, d: 0.28 }, { f: 523.25, d: 0.42 }, { f: 587.33, d: 0.14 }, { f: 659.25, d: 0.85 },
      { f: 698.46, d: 0.28 }, { f: 698.46, d: 0.28 }, { f: 698.46, d: 0.42 }, { f: 698.46, d: 0.14 },
      { f: 698.46, d: 0.28 }, { f: 659.25, d: 0.28 }, { f: 659.25, d: 0.28 }, { f: 659.25, d: 0.28 },
      { f: 659.25, d: 0.28 }, { f: 587.33, d: 0.28 }, { f: 587.33, d: 0.28 }, { f: 659.25, d: 0.28 }, { f: 587.33, d: 0.56 }, { f: 783.99, d: 0.56 }
    ],

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },

    initFirstInteraction() {
      if (this.started) return;
      this.ensureContext();
      this.updateToggleUI();

      // No iniciar música de fondo mientras siga en la pantalla de instalación
      const isInstallScreenOpen = dom.pwaOverlay && !dom.pwaOverlay.classList.contains('hidden');
      if (isInstallScreenOpen) return;

      this.started = true;
      if (!this.muted) {
        this.startBgMusic();
      }
    },

    startBgMusic() {
      if (this.muted || this.pausedByMedia) return;
      this.ensureContext();

      if (this.useSynthMusic) {
        this.startSynthLoop();
        return;
      }

      if (!this.bgAudio) {
        this.bgAudio = new Audio('assets/musica_navidad.mp3');
        this.bgAudio.loop = true;
        this.bgAudio.volume = 0.25;
        this.bgAudio.addEventListener('error', () => {
          this.useSynthMusic = true;
          this.bgAudio = null;
          if (!this.muted && !this.pausedByMedia) {
            this.startSynthLoop();
          }
        }, { once: true });
      }

      this.bgAudio.play().catch(() => {
        this.useSynthMusic = true;
        if (!this.muted && !this.pausedByMedia) {
          this.startSynthLoop();
        }
      });
    },

    stopBgMusic() {
      if (this.bgAudio) this.bgAudio.pause();
      if (this.synthTimer) {
        clearTimeout(this.synthTimer);
        this.synthTimer = null;
      }
    },

    startSynthLoop() {
      if (this.muted || this.pausedByMedia || this.synthTimer) return;
      const playNext = () => {
        if (this.muted || this.pausedByMedia) {
          this.synthTimer = null;
          return;
        }
        const note = this.melody[this.synthNoteIdx % this.melody.length];
        this.playTone(note.f, note.d * 0.9, 'sine', 0.045);
        this.synthNoteIdx++;
        this.synthTimer = setTimeout(playNext, note.d * 1000);
      };
      playNext();
    },

    toggleMute() {
      this.ensureContext();
      this.started = true;
      this.muted = !this.muted;
      store.set(STORAGE_KEYS.AUDIO_MUTED, this.muted ? 'true' : 'false');
      this.updateToggleUI();

      if (this.muted) {
        this.stopBgMusic();
      } else {
        this.pausedByMedia = false;
        this.startBgMusic();
      }
    },

    pauseForMedia() {
      this.pausedByMedia = true;
      this.stopBgMusic();
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    },

    resumeAfterMedia() {
      if (!this.pausedByMedia) return;
      this.pausedByMedia = false;
      if (!this.muted && this.started) {
        this.startBgMusic();
      }
    },

    updateToggleUI() {
      if (!dom.btnAudioToggle) return;
      dom.btnAudioToggle.textContent = this.muted ? '🔇' : '🔊';
      dom.btnAudioToggle.classList.toggle('is-muted', this.muted);
    },

    playTone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
      this.ensureContext();
      if (!this.ctx) return;
      const startTime = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    },

    playGearClick() {
      this.playTone(980, 0.045, 'triangle', 0.11);
      this.playTone(420, 0.035, 'square', 0.04);
    },

    playPop() {
      this.playTone(540, 0.08, 'sine', 0.14);
      this.playTone(760, 0.09, 'sine', 0.10, 0.04);
    },

    playLockedThud() {
      this.playTone(145, 0.13, 'sawtooth', 0.12);
      this.playTone(105, 0.16, 'sine', 0.14, 0.04);
    },

    playSpecialChime() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
        this.playTone(f, 0.35, 'triangle', 0.12, idx * 0.07);
      });
    },

    playVaultUnlock() {
      [440, 554.37, 659.25, 880, 1108.73].forEach((f, idx) => {
        this.playTone(f, 0.48, 'sine', 0.13, idx * 0.08);
      });
    },

    playHeartSound() {
      this.playTone(698.46, 0.14, 'sine', 0.11);
      this.playTone(880, 0.22, 'sine', 0.11, 0.09);
    }
  };

  // 5. FECHA EN ZONA HORARIA AMERICA/GUAYAQUIL
  function getGuayaquilDate() {
    const now = new Date();
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: TIMEZONE,
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: false
      });
      const parts = formatter.formatToParts(now);
      const map = {};
      parts.forEach(part => { map[part.type] = part.value; });
      return {
        year: parseInt(map.year, 10),
        month: parseInt(map.month, 10),
        day: parseInt(map.day, 10)
      };
    } catch (err) {
      return {
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        day: now.getDate()
      };
    }
  }

  function isDayUnlocked(dayNumber, currentDate) {
    if (isPreviewMode) return true;
    if (currentDate.year < TARGET_YEAR) return false;
    if (currentDate.year === TARGET_YEAR && currentDate.month < TARGET_MONTH) return false;
    if (currentDate.year > TARGET_YEAR) return true;
    if (currentDate.year === TARGET_YEAR && currentDate.month > TARGET_MONTH) return true;
    return currentDate.day >= dayNumber;
  }

  // 6. TOAST, BARRA DE PROGRESO Y DECORACIÓN NAVIDEÑA PROGRESIVA
  function showToast(message, icon = '❄️') {
    if (!dom.toast) return;
    if (toastTimeoutId) clearTimeout(toastTimeoutId);
    dom.toastIcon.textContent = icon;
    dom.toastMessage.textContent = message;
    dom.toast.classList.remove('hidden');
    toastTimeoutId = setTimeout(() => dom.toast.classList.add('hidden'), 3800);
  }

  function updateProgressiveDecor(openedCount) {
    const levels = ['decor-level-1', 'decor-level-2', 'decor-level-3', 'decor-level-4', 'decor-level-5'];
    const targets = [document.body, dom.appWrapper].filter(Boolean);

    targets.forEach((el) => {
      levels.forEach(cls => el.classList.remove(cls));
      if (openedCount >= 3) el.classList.add('decor-level-1');
      if (openedCount >= 6) el.classList.add('decor-level-2');
      if (openedCount >= 12) el.classList.add('decor-level-3');
      if (openedCount >= 18) el.classList.add('decor-level-4');
      if (openedCount >= 24) el.classList.add('decor-level-5');
    });

    if (dom.bethlehemStar) {
      dom.bethlehemStar.classList.toggle('is-visible', openedCount >= 18);
    }
    if (dom.christmasRibbon) {
      dom.christmasRibbon.classList.toggle('is-visible', openedCount >= 24);
    }
  }

  function updateProgress() {
    const openedDays = store.getJSON(STORAGE_KEYS.OPENED_DAYS, []);
    const count = openedDays.length;
    const percentage = Math.min(100, Math.round((count / TOTAL_DAYS) * 100));

    if (dom.progressText) dom.progressText.textContent = `${count} / ${TOTAL_DAYS} Sorpresas`;
    if (dom.progressPercentage) dom.progressPercentage.textContent = `${percentage}%`;
    if (dom.progressFill) dom.progressFill.style.width = `${percentage}%`;
    if (dom.progressBar) dom.progressBar.setAttribute('aria-valuenow', count.toString());

    updateProgressiveDecor(count);
  }

  // 7. FLUJO DE BIENVENIDA EN 3 PASOS (INSTALAR APP -> NOTIFICACIONES -> BÓVEDA)
  const vaultState = { day: 1, month: 1, year: 2025 };

  function updateGearDisplay() {
    if (dom.gearDayVal) dom.gearDayVal.textContent = vaultState.day < 10 ? '0' + vaultState.day : vaultState.day;
    if (dom.gearMonthVal) dom.gearMonthVal.textContent = vaultState.month < 10 ? '0' + vaultState.month : vaultState.month;
    if (dom.gearYearVal) dom.gearYearVal.textContent = vaultState.year;
  }

  function stepGear(gearName, delta) {
    AudioEngine.initFirstInteraction();
    AudioEngine.playGearClick();
    if (gearName === 'day') {
      vaultState.day += delta;
      if (vaultState.day > 31) vaultState.day = 1;
      if (vaultState.day < 1) vaultState.day = 31;
    } else if (gearName === 'month') {
      vaultState.month += delta;
      if (vaultState.month > 12) vaultState.month = 1;
      if (vaultState.month < 1) vaultState.month = 12;
    } else if (gearName === 'year') {
      vaultState.year += delta;
      if (vaultState.year > 2030) vaultState.year = 2020;
      if (vaultState.year < 2020) vaultState.year = 2030;
    }
    if (dom.vaultFeedback) dom.vaultFeedback.textContent = '';
    updateGearDisplay();
  }

  function setupGearInteractions(wheelEl, gearName) {
    if (!wheelEl) return;
    let touchStartY = 0;

    wheelEl.addEventListener('wheel', (e) => {
      e.preventDefault();
      stepGear(gearName, e.deltaY < 0 ? 1 : -1);
    }, { passive: false });

    wheelEl.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    wheelEl.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const currentY = e.touches[0].clientY;
      const diff = touchStartY - currentY;
      if (Math.abs(diff) >= 22) {
        stepGear(gearName, diff > 0 ? 1 : -1);
        touchStartY = currentY;
      }
    }, { passive: false });

    wheelEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        stepGear(gearName, 1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        stepGear(gearName, -1);
      }
    });
  }

  function runWelcomeFlow() {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const notifStepDone = store.get(STORAGE_KEYS.NOTIF_STEP_DONE) === 'true' ||
      ('Notification' in window && Notification.permission === 'granted');
    const isUnlocked = store.get(STORAGE_KEYS.CALENDAR_UNLOCKED) === 'true';

    // Si entra desde la app instalada, dejamos guardado que ya completó la instalación
    if (isStandalone) {
      store.set(STORAGE_KEYS.PWA_DISMISSED, 'true');
    }
    const alreadyInstalled = store.get(STORAGE_KEYS.PWA_DISMISSED) === 'true' || isUnlocked;

    if (dom.pwaOverlay) dom.pwaOverlay.classList.add('hidden');
    if (dom.notifOverlay) dom.notifOverlay.classList.add('hidden');
    if (dom.vaultOverlay) dom.vaultOverlay.classList.add('hidden');
    if (dom.appWrapper) dom.appWrapper.classList.remove('is-blurred');

    // Paso 1: Instalar App (bloquea el navegador solo hasta que abra la app instalada por primera vez)
    if (!isStandalone && !alreadyInstalled && !isPreviewMode && dom.pwaOverlay) {
      dom.pwaOverlay.classList.remove('hidden');
      if (dom.appWrapper) dom.appWrapper.classList.add('is-blurred');
      return;
    }

    // Paso 2: Activar Notificaciones
    if (!notifStepDone && dom.notifOverlay) {
      dom.notifOverlay.classList.remove('hidden');
      if (dom.appWrapper) dom.appWrapper.classList.add('is-blurred');
      return;
    }

    // Paso 3: Bóveda de Engranajes
    if (!isUnlocked && dom.vaultOverlay) {
      updateGearDisplay();
      dom.vaultOverlay.classList.remove('hidden');
      if (dom.appWrapper) dom.appWrapper.classList.add('is-blurred');
    }
  }

  // 8. PWA & NOTIFICACIONES DE NUEVO DÍA
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('No se pudo registrar el Service Worker:', err);
      });
    }
  }

  function updateNotificationBtnUI() {
    if (!dom.btnEnableNotifications || !('Notification' in window)) return;
    if (Notification.permission === 'granted') {
      dom.btnEnableNotifications.textContent = '🔔 Avisos activos';
      dom.btnEnableNotifications.classList.add('is-active');
    } else if (Notification.permission === 'denied') {
      dom.btnEnableNotifications.textContent = '🔕 Avisos bloqueados';
    } else {
      dom.btnEnableNotifications.textContent = '🔔 Activar avisos';
    }
  }

  async function sendNativeNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;

    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.showNotification) {
          await reg.showNotification(title, {
            body,
            icon: 'assets/icon-192.png',
            badge: 'assets/icon-192.png',
            vibrate: [180, 90, 180]
          });
          return;
        }
      }
    } catch (e) { /* Fallback a constructor directo */ }

    try {
      new Notification(title, { body, icon: 'assets/icon-192.png' });
    } catch (e) { /* noop */ }
  }

  function checkNewDayUnlocked() {
    const currentDate = getGuayaquilDate();
    let maxEnabledDay = 0;
    if (currentDate.year > TARGET_YEAR || (currentDate.year === TARGET_YEAR && currentDate.month > TARGET_MONTH)) {
      maxEnabledDay = TOTAL_DAYS;
    } else if (currentDate.year === TARGET_YEAR && currentDate.month === TARGET_MONTH) {
      maxEnabledDay = Math.min(TOTAL_DAYS, currentDate.day);
    }

    const lastEnabled = parseInt(store.get(STORAGE_KEYS.LAST_ENABLED_DAY, '0'), 10);

    if (maxEnabledDay > lastEnabled && maxEnabledDay >= 1) {
      store.set(STORAGE_KEYS.LAST_ENABLED_DAY, maxEnabledDay.toString());

      if (dom.newDayBanner && dom.newDayBannerText) {
        dom.newDayBannerText.textContent = `🎁 ¡Nueva sorpresa desbloqueada! El Día ${maxEnabledDay} ya está listo.`;
        dom.newDayBanner.classList.remove('hidden');
      }

      sendNativeNotification(
        '¡Nueva sorpresa desbloqueada! 🎁',
        `El Día ${maxEnabledDay} de diciembre ya está disponible en tu Calendario de Adviento.`
      );

      renderCalendar();
    }
  }

  // 9. EXPLOSIÓN EN DÍAS ESPECIALES (6, 12, 18 Y 24)
  function triggerMilestoneExplosion(cardElement, callback) {
    if (isMilestoneAnimating) return;
    isMilestoneAnimating = true;

    AudioEngine.playSpecialChime();
    cardElement.classList.add('is-shaking');

    const rect = cardElement.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    if (dom.explosionLayer) {
      const wave = document.createElement('div');
      wave.className = 'explosion-wave';
      wave.style.left = `${cx}px`;
      wave.style.top = `${cy}px`;
      dom.explosionLayer.appendChild(wave);

      const symbols = ['⭐', '✨', '🌟', '💛'];
      for (let i = 0; i < 24; i++) {
        const star = document.createElement('span');
        star.className = 'explosion-star';
        star.textContent = symbols[i % symbols.length];
        const angle = (Math.PI * 2 * i) / 24 + (Math.random() * 0.2 - 0.1);
        const distance = 90 + Math.random() * 140;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const rot = `${Math.round((Math.random() - 0.5) * 360)}deg`;

        star.style.left = `${cx}px`;
        star.style.top = `${cy}px`;
        star.style.setProperty('--tx', `${tx}px`);
        star.style.setProperty('--ty', `${ty}px`);
        star.style.setProperty('--rot', rot);
        dom.explosionLayer.appendChild(star);
      }
    }

    setTimeout(() => {
      cardElement.classList.remove('is-shaking');
      if (dom.explosionLayer) dom.explosionLayer.innerHTML = '';
      isMilestoneAnimating = false;
      callback();
    }, 850);
  }

  // 10. HELPERS DE RENDERIZADO DE ASSETS Y LIGHTBOX
  function createAssetImg(src, alt, className = '', labelFallback = src) {
    const wrapper = document.createElement('div');
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    if (className) img.className = className;

    img.onerror = function () {
      wrapper.innerHTML = `
        <div class="asset-fallback-box">
          📷 Imagen pendiente por añadir en carpeta de recursos:
          <strong>${labelFallback}</strong>
        </div>
      `;
    };
    wrapper.appendChild(img);
    return wrapper;
  }

  function openPhotoLightbox(src, captionText) {
    if (!dom.photoLightbox || !dom.lightboxImgSlot) return;
    AudioEngine.playPop();
    dom.lightboxImgSlot.innerHTML = '';
    const imgEl = createAssetImg(src, captionText, 'lightbox-full-img', src);
    dom.lightboxImgSlot.appendChild(imgEl);
    if (dom.lightboxCaption) dom.lightboxCaption.textContent = captionText || '';
    dom.photoLightbox.classList.remove('hidden');
  }

  function closePhotoLightbox() {
    if (!dom.photoLightbox) return;
    dom.photoLightbox.classList.add('hidden');
    if (dom.lightboxImgSlot) dom.lightboxImgSlot.innerHTML = '';
  }

  function buildWhatsAppLink(text) {
    const num = (window.ADVENT_CONFIG && window.ADVENT_CONFIG.WHATSAPP_NUMBER) || '593999999999';
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  }

  // 11. GENERADOR PNG DEL CERTIFICADO DEL DÍA 10 (CANVAS HTML5)
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), x, currentY);
    return currentY + lineHeight;
  }

  function downloadDay10CertificatePNG(c) {
    AudioEngine.playSpecialChime();
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1480;
    const ctx = canvas.getContext('2d');

    // Fondo pergamino cálido
    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1480);
    bgGrad.addColorStop(0, '#FFFDF7');
    bgGrad.addColorStop(0.5, '#FAF0DC');
    bgGrad.addColorStop(1, '#F3E3C3');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1480);

    // Marcos dobles dorados y rojo vino
    ctx.strokeStyle = '#8B2635';
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, 1008, 1408);

    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 4;
    ctx.strokeRect(54, 54, 972, 1372);

    ctx.textAlign = 'center';

    // Emblema superior
    ctx.fillStyle = '#D4AF37';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('★  ✦  ★', 540, 118);

    // Título principal
    ctx.fillStyle = '#8B2635';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText(c.certHeader, 540, 178);

    ctx.fillStyle = '#78350F';
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText(c.certSubheader, 540, 218);

    // Línea divisoria
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(180, 244);
    ctx.lineTo(900, 244);
    ctx.stroke();

    // Otorgado a
    ctx.fillStyle = '#4A3B32';
    ctx.font = '22px Georgia, serif';
    ctx.fillText('Se confiere el presente certificado de unión a:', 540, 292);

    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText(c.person1, 540, 344);

    ctx.fillStyle = '#8B2635';
    ctx.font = 'italic bold 30px Georgia, serif';
    ctx.fillText('&', 540, 386);

    ctx.fillStyle = '#1E293B';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText(c.person2, 540, 430);

    // Caja de Fecha y Lugar
    ctx.fillStyle = 'rgba(212, 175, 55, 0.16)';
    ctx.fillRect(120, 460, 840, 86);
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(120, 460, 840, 86);

    ctx.fillStyle = '#78350F';
    ctx.font = 'bold 23px Georgia, serif';
    ctx.fillText(`📅 ${c.dateLabel}`, 540, 496);
    ctx.font = '21px Georgia, serif';
    ctx.fillText(`📍 ${c.locationLabel}`, 540, 530);

    // Relato oficial
    ctx.fillStyle = '#2C2420';
    ctx.font = '23px Georgia, serif';
    let nextY = wrapCanvasText(ctx, c.story, 540, 596, 860, 34);

    // Título de cláusulas
    nextY += 18;
    ctx.fillStyle = '#8B2635';
    ctx.font = 'bold 26px Georgia, serif';
    ctx.fillText('CLÁUSULAS Y DERECHOS OFICIALES', 540, nextY);
    nextY += 38;

    // 5 Cláusulas alineadas a la izquierda dentro del margen
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2C2420';
    ctx.font = '22px Georgia, serif';
    c.clauses.forEach((clause, idx) => {
      nextY = wrapCanvasText(ctx, `${idx + 1}. ${clause}`, 115, nextY, 850, 31);
      nextY += 8;
    });

    // Sello lacrado dorado/vino
    const sealY = Math.max(nextY + 75, 1245);
    ctx.beginPath();
    ctx.arc(540, sealY, 54, 0, Math.PI * 2);
    ctx.fillStyle = '#8B2635';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#D4AF37';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FDE047';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('OFICIAL', 540, sealY - 6);
    ctx.font = '14px Georgia, serif';
    ctx.fillText('10/07/2026', 540, sealY + 16);

    // Firmas laterales
    ctx.strokeStyle = '#5C4B41';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(130, sealY + 25);
    ctx.lineTo(420, sealY + 25);
    ctx.moveTo(660, sealY + 25);
    ctx.lineTo(950, sealY + 25);
    ctx.stroke();

    ctx.fillStyle = '#4A3B32';
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Alejandro R. Merino P.', 275, sealY + 52);
    ctx.fillText('Naomi G. Porras G.', 805, sealY + 52);

    const link = document.createElement('a');
    link.download = 'Certificado_Alejandro_y_Naomi.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('📥 ¡Certificado descargado en tu dispositivo!', '📜');
  }

  // 12. RENDERIZADORES DE LOS 24 MÓDULOS EN EL MODAL
  function renderModalModule(dayData) {
    const container = dom.modalDynamicContent;
    container.innerHTML = '';
    const c = dayData.content;

    switch (dayData.type) {
      case 'letter': {
        container.innerHTML = `
          <div class="module-letter">
            <p class="letter-salutation">${c.salutation}</p>
            <p class="letter-body">${c.body}</p>
            <p class="letter-signature">${c.signature}</p>
          </div>
        `;
        break;
      }

      case 'song': {
        AudioEngine.pauseForMedia();
        container.innerHTML = `
          <div class="video-embed-16x9">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${c.youtubeId}?rel=0&playsinline=1&modestbranding=1"
              title="${c.songTitle}"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
          <a href="https://youtu.be/${c.youtubeId}" target="_blank" rel="noopener noreferrer"
             style="display:block;text-align:center;font-size:0.8rem;color:#8B2635;font-weight:700;margin:6px 0 10px;text-decoration:underline;">
            ▶ Si el video carga lento, ábrelo directo en YouTube aquí
          </a>
          <div class="song-quote-box">“${c.quote}”</div>
          <p class="letter-body">${c.body}</p>
        `;
        break;
      }

      case 'voucher': {
        const usedMap = store.getJSON(STORAGE_KEYS.USED_VOUCHERS, {});
        const isUsed = dayData.singleUse && usedMap[dayData.day] === true;

        const card = document.createElement('div');
        card.className = 'voucher-card';
        card.innerHTML = `
          <span class="voucher-badge ${dayData.singleUse ? 'single' : 'unlimited'}">
            ${dayData.singleUse ? '🎟️ Válido por 1 uso' : '♾️ Usos ilimitados'}
          </span>
          <h4 class="voucher-title">${c.voucherTitle}</h4>
          <p style="font-size:0.86rem;line-height:1.45;">${c.voucherDesc}</p>
          ${isUsed ? '<div class="voucher-used-stamp">✓ CANJEADO</div>' : ''}
        `;
        container.appendChild(card);

        const actions = document.createElement('div');
        actions.className = 'voucher-actions';

        const waBtn = document.createElement('a');
        waBtn.href = buildWhatsAppLink(c.whatsappMessage);
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        waBtn.className = 'btn-whatsapp';
        waBtn.textContent = '💬 Canjear por WhatsApp';
        actions.appendChild(waBtn);

        if (dayData.singleUse) {
          const toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.className = `btn-toggle-used ${isUsed ? 'is-used' : ''}`;
          toggleBtn.textContent = isUsed ? '✓ Marcado como usado (toca para revertir)' : 'Marcar como usado ✓';
          toggleBtn.addEventListener('click', () => {
            AudioEngine.playPop();
            const map = store.getJSON(STORAGE_KEYS.USED_VOUCHERS, {});
            map[dayData.day] = !map[dayData.day];
            store.setJSON(STORAGE_KEYS.USED_VOUCHERS, map);
            renderModalModule(dayData);
          });
          actions.appendChild(toggleBtn);
        }

        container.appendChild(actions);
        break;
      }

      case 'photo': {
        const frame = document.createElement('div');
        frame.className = 'polaroid-frame';
        const imgBox = createAssetImg(c.img, c.caption, '', c.img);
        const imgEl = imgBox.querySelector('img');
        if (imgEl) imgEl.style.cssText = 'width:100%;max-height:360px;object-fit:contain;border-radius:8px;background:rgba(0,0,0,0.03);';
        frame.appendChild(imgBox);

        const cap = document.createElement('p');
        cap.className = 'polaroid-caption';
        cap.textContent = c.caption;
        frame.appendChild(cap);
        container.appendChild(frame);

        const p = document.createElement('p');
        p.className = 'letter-body';
        p.textContent = c.body;
        container.appendChild(p);
        break;
      }

      case 'quiz_wallpaper': {
        renderDay5Quiz(container, c);
        break;
      }

      case 'capsule_puzzle': {
        renderDay6CapsuleAndPuzzle(container, c);
        break;
      }

      case 'list': {
        const sub = document.createElement('p');
        sub.style.cssText = 'font-size:0.88rem;margin-bottom:10px;font-weight:600;';
        sub.textContent = c.subtitle;
        container.appendChild(sub);

        const list = document.createElement('div');
        list.className = 'styled-list';

        if (dayData.interactiveChecklist) {
          const savedChecks = store.getJSON(STORAGE_KEYS.CHECKLIST_DAY21, {});
          c.items.forEach((itemText, idx) => {
            const label = document.createElement('label');
            label.className = `styled-list-item checklist-item ${savedChecks[idx] ? 'is-checked' : ''}`;
            const cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.checked = !!savedChecks[idx];
            cb.style.marginTop = '3px';
            cb.addEventListener('change', () => {
              AudioEngine.playPop();
              const current = store.getJSON(STORAGE_KEYS.CHECKLIST_DAY21, {});
              current[idx] = cb.checked;
              store.setJSON(STORAGE_KEYS.CHECKLIST_DAY21, current);
              label.classList.toggle('is-checked', cb.checked);
            });
            const span = document.createElement('span');
            span.textContent = itemText;
            label.appendChild(cb);
            label.appendChild(span);
            list.appendChild(label);
          });
        } else {
          c.items.forEach((itemText, idx) => {
            const row = document.createElement('div');
            row.className = 'styled-list-item';
            row.innerHTML = `<span class="list-num-badge">${idx + 1}</span><span>${itemText}</span>`;
            list.appendChild(row);
          });
        }
        container.appendChild(list);
        break;
      }

      case 'map': {
        const sub = document.createElement('p');
        sub.style.cssText = 'font-size:0.86rem;margin-bottom:8px;font-weight:600;';
        sub.textContent = c.subtitle;
        container.appendChild(sub);

        const mapDiv = document.createElement('div');
        mapDiv.id = 'leaflet-map-day8';
        mapDiv.className = 'leaflet-map-box';
        container.appendChild(mapDiv);

        if (typeof window.L !== 'undefined') {
          setTimeout(() => {
            const map = window.L.map(mapDiv);
            window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
              attribution: '&copy; OpenStreetMap'
            }).addTo(map);

            const bounds = [];
            c.locations.forEach((loc) => {
              bounds.push(loc.coords);
              const icon = window.L.divIcon({
                className: 'custom-emoji-marker',
                html: `<div class="emoji-map-pin">${loc.emoji}</div>`,
                iconSize: [28, 28],
                iconAnchor: [14, 14]
              });
              window.L.marker(loc.coords, { icon })
                .addTo(map)
                .bindPopup(`<strong>${loc.emoji} ${loc.name}</strong><br>${loc.text}`);
            });

            map.fitBounds(bounds, { padding: [24, 24] });
            setTimeout(() => map.invalidateSize(), 200);
            activeModalCleanup = () => map.remove();
          }, 120);
        } else {
          mapDiv.innerHTML = '<div class="asset-fallback-box">No se pudo cargar Leaflet.js (requiere conexión a internet).</div>';
        }
        break;
      }

      case 'anniversary': {
        const wrap = document.createElement('div');
        wrap.className = 'anniversary-cert';

        // Foto de recuerdo del chat
        const imgBox = createAssetImg(c.img, 'Chat especial', '', c.img);
        imgBox.style.marginBottom = '12px';
        const imgEl = imgBox.querySelector('img');
        if (imgEl) imgEl.style.cssText = 'width:100%;max-height:260px;object-fit:contain;border-radius:8px;background:rgba(0,0,0,0.03);';
        wrap.appendChild(imgBox);

        // Contador en vivo
        const counterGrid = document.createElement('div');
        counterGrid.className = 'anniversary-counter-grid';
        counterGrid.style.marginBottom = '14px';
        wrap.appendChild(counterGrid);

        // Certificado Oficial de Noviazgo en HTML
        const diploma = document.createElement('div');
        diploma.style.cssText = `
          background: linear-gradient(145deg, #FFFDF7, #F9EED7);
          border: 3px double #8B2635;
          outline: 2px solid #D4AF37;
          outline-offset: -7px;
          border-radius: 12px;
          padding: 18px 14px;
          text-align: center;
          color: #2C2420;
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
          margin-bottom: 12px;
        `;

        const clausesHtml = c.clauses
          .map((cl, idx) => `<li style="margin-bottom:5px;"><strong>${idx + 1}.</strong> ${cl}</li>`)
          .join('');

        diploma.innerHTML = `
          <div style="color:#D4AF37;font-size:1rem;letter-spacing:4px;margin-bottom:4px;">★ ✦ ★</div>
          <h4 style="font-family:var(--font-heading);color:#8B2635;font-size:1.15rem;margin:0;letter-spacing:0.5px;">${c.certHeader}</h4>
          <div style="font-size:0.75rem;color:#78350F;font-style:italic;margin-bottom:10px;">${c.certSubheader}</div>
          <p style="font-size:0.8rem;margin:0 0 6px;">Se confiere el presente certificado de unión a:</p>
          <div style="font-family:var(--font-heading);font-weight:700;font-size:0.98rem;color:#1E293B;">${c.person1}</div>
          <div style="color:#8B2635;font-weight:800;font-size:0.9rem;margin:2px 0;">&amp;</div>
          <div style="font-family:var(--font-heading);font-weight:700;font-size:0.98rem;color:#1E293B;margin-bottom:10px;">${c.person2}</div>
          <div style="background:rgba(212,175,55,0.16);border:1px solid #D4AF37;border-radius:8px;padding:7px;font-size:0.78rem;color:#78350F;margin-bottom:10px;">
            <div><strong>📅 ${c.dateLabel}</strong></div>
            <div>📍 ${c.locationLabel}</div>
          </div>
          <p style="font-size:0.82rem;line-height:1.5;text-align:justify;margin:0 0 10px;">${c.story}</p>
          <div style="font-family:var(--font-heading);font-weight:700;color:#8B2635;font-size:0.86rem;margin-bottom:6px;">CLÁUSULAS Y DERECHOS OFICIALES</div>
          <ul style="list-style:none;padding:0;margin:0 0 12px;text-align:left;font-size:0.8rem;line-height:1.45;">
            ${clausesHtml}
          </ul>
          <div style="display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:#8B2635;border:2px solid #D4AF37;color:#FDE047;font-size:0.62rem;font-weight:800;line-height:1.15;">
            OFICIAL<br>10/07/26
          </div>
        `;
        wrap.appendChild(diploma);

        // Botón descargar PNG
        const dlBtn = document.createElement('button');
        dlBtn.type = 'button';
        dlBtn.className = 'btn-download-wallpaper';
        dlBtn.style.cssText = 'width:100%;cursor:pointer;border:none;font-size:0.9rem;';
        dlBtn.textContent = '📥 Descargar Certificado (PNG)';
        dlBtn.addEventListener('click', () => downloadDay10CertificatePNG(c));
        wrap.appendChild(dlBtn);

        container.appendChild(wrap);

        const startDateStr = (window.ADVENT_CONFIG && window.ADVENT_CONFIG.START_RELATIONSHIP_DATE) || '2026-07-10T00:00:00-05:00';
        const startMs = new Date(startDateStr).getTime();

        const updateCounter = () => {
          const diff = Math.max(0, Date.now() - startMs);
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          const mins = Math.floor((diff / (1000 * 60)) % 60);
          const secs = Math.floor((diff / 1000) % 60);

          counterGrid.innerHTML = `
            <div class="counter-unit"><span class="counter-num">${days}</span><span class="counter-lbl">Días</span></div>
            <div class="counter-unit"><span class="counter-num">${hours}</span><span class="counter-lbl">Horas</span></div>
            <div class="counter-unit"><span class="counter-num">${mins}</span><span class="counter-lbl">Min</span></div>
            <div class="counter-unit"><span class="counter-num">${secs}</span><span class="counter-lbl">Seg</span></div>
          `;
        };
        updateCounter();
        const intervalId = setInterval(updateCounter, 1000);
        activeModalCleanup = () => clearInterval(intervalId);
        break;
      }

      case 'flip_cards': {
        const grid = document.createElement('div');
        grid.className = 'flip-cards-grid';
        c.cards.forEach((cardItem) => {
          const cardEl = document.createElement('div');
          cardEl.className = 'flip-card';

          const backImgHtml = cardItem.img ? `<div class="flip-img-slot"></div>` : '';
          cardEl.innerHTML = `
            <div class="flip-card-inner">
              <div class="flip-card-front">
                <span style="font-size:1.5rem;">${cardItem.frontIcon}</span>
                <strong>${cardItem.frontTitle}</strong>
                <small style="opacity:0.8;">Toca para voltear ↻</small>
              </div>
              <div class="flip-card-back">
                <strong style="color:var(--red-festive);display:block;margin-bottom:4px;">${cardItem.frontTitle}</strong>
                <p>${cardItem.text}</p>
                ${backImgHtml}
              </div>
            </div>
          `;

          if (cardItem.img) {
            const slot = cardEl.querySelector('.flip-img-slot');
            const imgWrap = createAssetImg(cardItem.img, cardItem.frontTitle, 'flip-back-img', cardItem.img);
            const imgTag = imgWrap.querySelector('img');
            if (imgTag) {
              imgTag.style.cssText = 'width:100%;max-height:320px;object-fit:contain;border-radius:8px;margin-top:8px;background:rgba(0,0,0,0.03);';
            }
            slot.appendChild(imgWrap);
          }

          cardEl.addEventListener('click', () => {
            AudioEngine.playPop();
            cardEl.classList.toggle('is-flipped');
          });
          grid.appendChild(cardEl);
        });
        container.appendChild(grid);
        break;
      }

      case 'newspaper': {
        renderDay12Newspaper(container, c);
        break;
      }

      case 'starmap': {
        const poster = document.createElement('div');
        poster.className = 'starmap-poster';
        const imgWrap = createAssetImg(c.img, 'Mapa Estelar', '', c.img);
        const imgTag = imgWrap.querySelector('img');
        if (imgTag) imgTag.style.cssText = 'width:100%;max-height:360px;object-fit:contain;border-radius:8px;';
        poster.appendChild(imgWrap);

        const info = document.createElement('div');
        info.innerHTML = `
          <div class="starmap-coords">${c.dateText} • ${c.coordsText}</div>
          <p style="font-size:0.88rem;line-height:1.55;font-style:italic;color:#E2E8F0;">${c.dedication}</p>
        `;
        poster.appendChild(info);
        container.appendChild(poster);
        break;
      }

      case 'collage': {
        const grid = document.createElement('div');
        grid.className = 'collage-grid';
        grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit, minmax(125px, 1fr));gap:8px;margin-bottom:12px;';

        c.images.forEach((imgObj) => {
          const itemBox = createAssetImg(imgObj.src, imgObj.caption, 'collage-thumb-img', imgObj.src);
          const imgTag = itemBox.querySelector('img');
          if (imgTag) {
            imgTag.style.cssText = 'width:100%;height:145px;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid rgba(212,175,55,0.45);transition:transform 0.2s;';
            imgTag.title = 'Toca para ampliar';
            imgTag.addEventListener('click', () => openPhotoLightbox(imgObj.src, imgObj.caption));
          }
          grid.appendChild(itemBox);
        });
        container.appendChild(grid);

        const p = document.createElement('p');
        p.className = 'letter-body';
        p.textContent = c.body;
        container.appendChild(p);
        break;
      }

      case 'kiss_bank': {
        renderDay17KissBank(container, c);
        break;
      }

      case 'invitation': {
        container.innerHTML = `
          <div class="vip-ticket">
            <span style="font-size:0.72rem;font-weight:800;letter-spacing:2px;text-transform:uppercase;">★ PASE VIP EXCLUSIVO ★</span>
            <h4 style="font-family:var(--font-heading);font-size:1.35rem;margin:6px 0;">${c.eventName}</h4>
            <div class="vip-details">
              <div><strong>📍 Lugar:</strong> ${c.lugar}</div>
              <div><strong>📅 Fecha:</strong> ${c.fecha}</div>
              <div><strong>🕒 Hora:</strong> ${c.hora}</div>
              <div><strong>💌 Nota:</strong> ${c.nota}</div>
            </div>
          </div>
          <a href="${buildWhatsAppLink(c.whatsappMessage)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
            💬 Confirmar asistencia por WhatsApp
          </a>
        `;
        break;
      }

      case 'video': {
        AudioEngine.pauseForMedia();
        container.innerHTML = `
          <div style="width:100%;max-width:320px;margin:0 auto 8px;aspect-ratio:9 / 16;border-radius:12px;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,0.25);background:#000;">
            <iframe
              style="width:100%;height:100%;border:0;"
              src="https://www.youtube-nocookie.com/embed/${c.youtubeId}?rel=0&playsinline=1&modestbranding=1"
              title="Video Especial Día 19"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
          <a href="https://youtube.com/shorts/${c.youtubeId}" target="_blank" rel="noopener noreferrer"
             style="display:block;text-align:center;font-size:0.8rem;color:#8B2635;font-weight:700;margin:4px 0 10px;text-decoration:underline;">
            ▶ Si el video carga lento, ábrelo directo en YouTube aquí
          </a>
          <p style="text-align:center;font-size:0.9rem;font-style:italic;">${c.dedication}</p>
        `;
        break;
      }

      case 'wishbox': {
        const savedWish = store.get(STORAGE_KEYS.WISHBOX_DAY22, '');
        const sub = document.createElement('p');
        sub.style.cssText = 'font-size:0.88rem;margin-bottom:8px;';
        sub.textContent = c.subtitle;
        container.appendChild(sub);

        const textarea = document.createElement('textarea');
        textarea.className = 'wishbox-textarea';
        textarea.placeholder = c.placeholder;
        textarea.value = savedWish;
        container.appendChild(textarea);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-whatsapp';
        btn.style.border = 'none';
        btn.style.cursor = 'pointer';
        btn.textContent = '💌 Guardar en mi cápsula y enviar por WhatsApp';
        btn.addEventListener('click', () => {
          const val = textarea.value.trim();
          if (!val) {
            showToast('Escribe tu deseo primero ❤️', '✍️');
            return;
          }
          AudioEngine.playSpecialChime();
          store.set(STORAGE_KEYS.WISHBOX_DAY22, val);
          showToast('Deseo guardado en tu cápsula del tiempo ✨', '🔒');
          window.open(buildWhatsAppLink(`Mi deseo para nuestro 2027 (Día 22): "${val}" ❤️`), '_blank', 'noopener');
        });
        container.appendChild(btn);
        break;
      }
    }
  }

  // --- MÓDULO DÍA 5: QUIZ SECUENCIAL + WALLPAPER ---
  function renderDay5Quiz(container, c) {
    let currentQ = 0;
    let p1Fails = 0;

    if (store.get(STORAGE_KEYS.QUIZ_DAY5_DONE) === 'true') {
      showWallpaper();
      return;
    }

    function showWallpaper() {
      container.innerHTML = '';
      const box = document.createElement('div');
      box.className = 'wallpaper-unlock-box';
      box.innerHTML = `<h4 style="font-family:var(--font-heading);color:#166534;">🎉 ¡Quiz completado! Desbloqueaste tu regalo:</h4>`;
      const wpWrap = createAssetImg(c.wallpaperImg, 'Nuestro Wallpaper', '', c.wallpaperImg);
      const wpImg = wpWrap.querySelector('img');
      if (wpImg) wpImg.style.cssText = 'width:100%;max-height:360px;object-fit:contain;border-radius:8px;margin:8px 0;';
      box.appendChild(wpWrap);

      const dl = document.createElement('a');
      dl.href = c.wallpaperImg;
      dl.download = c.downloadName;
      dl.className = 'btn-download-wallpaper';
      dl.textContent = '⬇️ Descargar Wallpaper';
      box.appendChild(dl);
      container.appendChild(box);
    }

    function renderQuestion() {
      container.innerHTML = '';
      const q = c.questions[currentQ];
      const prog = document.createElement('div');
      prog.className = 'quiz-progress';
      prog.textContent = `Pregunta ${currentQ + 1} de ${c.questions.length}`;
      container.appendChild(prog);

      const qTitle = document.createElement('h4');
      qTitle.className = 'quiz-question';
      qTitle.textContent = q.question;
      container.appendChild(qTitle);

      const hintBox = document.createElement('div');
      hintBox.className = 'quiz-hint hidden';
      container.appendChild(hintBox);

      const optsWrap = document.createElement('div');
      optsWrap.className = 'quiz-options';

      if (q.type === 'single') {
        q.options.forEach((opt) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'quiz-option-btn';
          btn.textContent = opt;
          btn.addEventListener('click', () => {
            if (opt === q.correct) {
              AudioEngine.playPop();
              currentQ++;
              if (currentQ < c.questions.length) {
                renderQuestion();
              } else {
                AudioEngine.playSpecialChime();
                store.set(STORAGE_KEYS.QUIZ_DAY5_DONE, 'true');
                showWallpaper();
              }
            } else {
              AudioEngine.playLockedThud();
              hintBox.classList.remove('hidden');
              if (q.id === 1 && q.progressiveHints) {
                p1Fails++;
                const idx = Math.min(p1Fails - 1, q.progressiveHints.length - 1);
                hintBox.textContent = q.progressiveHints[idx];
              } else {
                hintBox.textContent = q.hint;
              }
            }
          });
          optsWrap.appendChild(btn);
        });
        container.appendChild(optsWrap);
      } else {
        const checkboxes = [];
        q.options.forEach((opt) => {
          const lbl = document.createElement('label');
          lbl.className = 'quiz-checkbox-label';
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.value = opt;
          checkboxes.push(cb);
          lbl.appendChild(cb);
          lbl.appendChild(document.createTextNode(opt));
          optsWrap.appendChild(lbl);
        });
        container.appendChild(optsWrap);

        const submitBtn = document.createElement('button');
        submitBtn.type = 'button';
        submitBtn.className = 'btn-parchment-action';
        submitBtn.textContent = 'Comprobar Respuesta ❤️';
        submitBtn.addEventListener('click', () => {
          const allChecked = checkboxes.every(cb => cb.checked);
          if (allChecked) {
            AudioEngine.playSpecialChime();
            store.set(STORAGE_KEYS.QUIZ_DAY5_DONE, 'true');
            showWallpaper();
          } else {
            AudioEngine.playLockedThud();
            hintBox.classList.remove('hidden');
            hintBox.textContent = q.errorMsg;
          }
        });
        container.appendChild(submitBtn);
      }
    }

    renderQuestion();
  }

  // --- MÓDULO DÍA 6: CÁPSULA "ÁBRELO CUANDO..." + ROMPECABEZAS 3x3 ---
  function renderDay6CapsuleAndPuzzle(container, c) {
    const list = document.createElement('div');
    list.className = 'capsule-list';

    c.items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'capsule-btn';
      btn.textContent = `💌 ${item.label}`;

      const panel = document.createElement('div');
      panel.className = 'capsule-panel hidden';
      panel.innerHTML = `<p>${item.text}</p>`;

      if (item.hasPuzzle) {
        const puzzleBox = document.createElement('div');
        puzzleBox.className = 'puzzle-container';
        puzzleBox.innerHTML = `<small style="display:block;font-weight:700;color:var(--red-festive);">Toca dos piezas para intercambiarlas y armar la imagen:</small>`;

        const gridEl = document.createElement('div');
        gridEl.className = 'puzzle-grid-3x3';
        const statusEl = document.createElement('div');
        statusEl.className = 'puzzle-victory hidden';
        statusEl.textContent = '🎉 ¡Rompecabezas completado! Eres increíble ❤️';

        const shuffleBtn = document.createElement('button');
        shuffleBtn.type = 'button';
        shuffleBtn.className = 'btn-toggle-used';
        shuffleBtn.style.width = 'auto';
        shuffleBtn.style.padding = '5px 14px';
        shuffleBtn.textContent = '🔀 Mezclar piezas';

        let order = [0, 1, 2, 3, 4, 5, 6, 7, 8];
        let selectedIdx = null;
        let imageValid = true;

        const tester = new Image();
        tester.onerror = () => {
          imageValid = false;
          gridEl.replaceWith(createAssetImg(c.puzzleImg, 'Puzzle', '', c.puzzleImg));
          shuffleBtn.classList.add('hidden');
        };
        tester.src = c.puzzleImg;

        function shuffleOrder() {
          order = [0, 1, 2, 3, 4, 5, 6, 7, 8];
          for (let i = order.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [order[i], order[j]] = [order[j], order[i]];
          }
          if (order.every((v, i) => v === i)) {
            [order[0], order[1]] = [order[1], order[0]];
          }
          selectedIdx = null;
          statusEl.classList.add('hidden');
          drawPuzzle();
        }

        function drawPuzzle() {
          if (!imageValid) return;
          gridEl.innerHTML = '';
          order.forEach((pieceIdx, pos) => {
            const tile = document.createElement('div');
            tile.className = `puzzle-tile ${selectedIdx === pos ? 'is-selected' : ''}`;
            const row = Math.floor(pieceIdx / 3);
            const col = pieceIdx % 3;
            tile.style.backgroundImage = `url('${c.puzzleImg}')`;
            tile.style.backgroundPosition = `${-col * 78}px ${-row * 78}px`;

            tile.addEventListener('click', () => {
              AudioEngine.playGearClick();
              if (selectedIdx === null) {
                selectedIdx = pos;
                drawPuzzle();
              } else {
                [order[selectedIdx], order[pos]] = [order[pos], order[selectedIdx]];
                selectedIdx = null;
                drawPuzzle();
                if (order.every((v, i) => v === i)) {
                  AudioEngine.playSpecialChime();
                  statusEl.classList.remove('hidden');
                }
              }
            });
            gridEl.appendChild(tile);
          });
        }

        shuffleBtn.addEventListener('click', () => {
          AudioEngine.playPop();
          shuffleOrder();
        });

        puzzleBox.appendChild(gridEl);
        puzzleBox.appendChild(shuffleBtn);
        puzzleBox.appendChild(statusEl);
        panel.appendChild(puzzleBox);
        shuffleOrder();
      }

      btn.addEventListener('click', () => {
        AudioEngine.playPop();
        const isOpen = !panel.classList.contains('hidden');
        panel.classList.toggle('hidden', isOpen);
        btn.classList.toggle('is-open', !isOpen);
      });

      list.appendChild(btn);
      list.appendChild(panel);
    });

    container.appendChild(list);
  }

  // --- MÓDULO DÍA 12: PERIÓDICO VINTAGE "LOVE IN OUR TIMES" ---
  function renderDay12Newspaper(container, c) {
    let activePage = 0;

    const wrapper = document.createElement('div');
    wrapper.className = 'newspaper-wrapper';
    wrapper.innerHTML = `
      <div class="newspaper-masthead">
        <div class="newspaper-title">${c.masthead}</div>
        <div class="newspaper-meta">${c.issueLine}</div>
        <div class="newspaper-motto">${c.motto}</div>
      </div>
      <div class="newspaper-tabs" id="news-tabs"></div>
      <div id="news-page-content"></div>
    `;
    container.appendChild(wrapper);

    const tabsEl = wrapper.querySelector('#news-tabs');
    const pageEl = wrapper.querySelector('#news-page-content');

    function renderPage() {
      tabsEl.innerHTML = '';
      c.pages.forEach((p, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `newspaper-tab-btn ${idx === activePage ? 'active' : ''}`;
        b.textContent = p.tabLabel;
        b.addEventListener('click', () => {
          AudioEngine.playPop();
          activePage = idx;
          renderPage();
        });
        tabsEl.appendChild(b);
      });

      const page = c.pages[activePage];
      pageEl.innerHTML = `
        <div class="newspaper-section-tag">${page.section}</div>
        <h4 class="newspaper-headline">${page.headline}</h4>
        <div id="news-img-slot"></div>
      `;

      if (page.img) {
        const slot = pageEl.querySelector('#news-img-slot');
        const imgWrap = createAssetImg(page.img, page.headline, 'newspaper-photo', page.img);
        const imgTag = imgWrap.querySelector('img');
        if (imgTag) {
          imgTag.style.cssText = 'width:100%;max-height:360px;object-fit:contain;border-radius:6px;background:rgba(0,0,0,0.04);margin:8px 0;';
        }
        slot.appendChild(imgWrap);
      }

      if (page.body) {
        const p = document.createElement('p');
        p.className = 'newspaper-body';
        p.textContent = page.body;
        pageEl.appendChild(p);
      }

      if (page.briefs) {
        const b = document.createElement('div');
        b.className = 'newspaper-briefs';
        b.innerHTML = `
          <strong>${page.briefs.title}:</strong><br>
          • <em>Clima:</em> ${page.briefs.weather}<br>
          • <em>Estadística oficial:</em> ${page.briefs.stat}
        `;
        pageEl.appendChild(b);
      }

      if (page.horoscopeBody) {
        const h = document.createElement('div');
        h.className = 'newspaper-briefs';
        h.innerHTML = `<strong>🔮 ${page.horoscopeTitle}:</strong><br>${page.horoscopeBody}`;
        pageEl.appendChild(h);
      }

      if (page.classifieds) {
        page.classifieds.forEach((cl) => {
          const item = document.createElement('div');
          item.className = 'newspaper-classified-item';
          item.innerHTML = `<strong>${cl.tag}:</strong> ${cl.text}`;
          pageEl.appendChild(item);
        });
      }
    }

    renderPage();
  }

  // --- MÓDULO DÍA 17: BANCO DE 50 BESOS ---
  function renderDay17KissBank(container, c) {
    const defaultData = { balance: c.initialBalance, history: [] };
    let bank = store.getJSON(STORAGE_KEYS.KISS_BANK, defaultData);
    if (typeof bank.balance !== 'number') bank = defaultData;

    const card = document.createElement('div');
    card.className = 'kiss-bank-card';
    container.appendChild(card);

    function spawnFloatingHeart() {
      const h = document.createElement('span');
      h.className = 'floating-heart';
      h.textContent = '💋';
      h.style.left = `${30 + Math.random() * 40}%`;
      h.style.top = '30%';
      card.appendChild(h);
      setTimeout(() => h.remove(), 900);
    }

    function recordTransaction(delta, label) {
      AudioEngine.playHeartSound();
      spawnFloatingHeart();
      bank.balance = Math.max(0, bank.balance + delta);
      const nowStr = new Date().toLocaleString('es-EC', { timeZone: TIMEZONE, day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      bank.history.unshift(`${nowStr} — ${label} (Saldo: ${bank.balance})`);
      store.setJSON(STORAGE_KEYS.KISS_BANK, bank);
      draw();
    }

    function draw() {
      const pct = Math.min(100, Math.round((bank.balance / c.initialBalance) * 100));
      const historyHtml = bank.history.length
        ? bank.history.map(item => `<div>• ${item}</div>`).join('')
        : '<div>Aún no hay movimientos. ¡Empieza a cobrar! 💋</div>';

      const zeroHtml = bank.balance === 0
        ? `
          <div style="background:#FFFBEB;border:2px solid var(--gold-bright);border-radius:10px;padding:10px;margin-bottom:10px;">
            <strong>🎉 ¡Te acabaste los 50 besos!</strong>
            <p style="font-size:0.8rem;margin:4px 0 8px;">¿Necesitas más? Recarga tu cuenta al instante:</p>
            <button type="button" id="btn-kiss-recharge" class="kiss-bonus-btn" style="margin-bottom:0;">🤗 Recargar 50 besos por un abrazo</button>
          </div>
        `
        : '';

      card.innerHTML = `
        <div style="font-size:0.78rem;font-weight:700;color:#9F1239;text-transform:uppercase;">Saldo Disponible</div>
        <div class="kiss-balance-num">${bank.balance} 💋</div>
        <div class="kiss-progress-track"><div class="kiss-progress-fill" style="width:${pct}%"></div></div>
        ${zeroHtml}
        <div class="kiss-quick-btns">
          <button type="button" class="kiss-btn" data-amt="1">-1 beso</button>
          <button type="button" class="kiss-btn" data-amt="5">-5 besos</button>
          <button type="button" class="kiss-btn" data-amt="10">-10 besos</button>
        </div>
        <div class="kiss-custom-row">
          <input type="number" id="kiss-custom-input" class="kiss-custom-input" min="1" max="99" placeholder="Cant.">
          <button type="button" id="btn-kiss-custom" class="kiss-btn">Canjear cifra</button>
        </div>
        <button type="button" id="btn-kiss-bonus" class="kiss-bonus-btn">✨ +5 besos extra por verte tan linda hoy</button>
        <div class="kiss-history-list">${historyHtml}</div>
        <a href="${buildWhatsAppLink(`¡Hola amor! Acabo de usar mi Banco de Besos 💋 Me quedan ${bank.balance} besos disponibles.`)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
          💬 Avisar cobro por WhatsApp
        </a>
      `;

      card.querySelectorAll('.kiss-btn[data-amt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const amt = parseInt(btn.dataset.amt, 10);
          if (bank.balance <= 0) {
            showToast('Tu saldo está en 0. ¡Recárgalo con un abrazo!', '🤗');
            return;
          }
          const actual = Math.min(amt, bank.balance);
          recordTransaction(-actual, `Cobró ${actual} beso(s)`);
        });
      });

      const customBtn = card.querySelector('#btn-kiss-custom');
      const customInput = card.querySelector('#kiss-custom-input');
      customBtn.addEventListener('click', () => {
        const val = parseInt(customInput.value, 10);
        if (!val || val <= 0) {
          showToast('Ingresa una cantidad válida mayor a 0.', '💋');
          return;
        }
        if (bank.balance <= 0) {
          showToast('Tu saldo está en 0. ¡Recárgalo con un abrazo!', '🤗');
          return;
        }
        const actual = Math.min(val, bank.balance);
        recordTransaction(-actual, `Cobró ${actual} beso(s)`);
      });

      card.querySelector('#btn-kiss-bonus').addEventListener('click', () => {
        recordTransaction(5, 'Bono +5 besos por linda ✨');
      });

      const rechargeBtn = card.querySelector('#btn-kiss-recharge');
      if (rechargeBtn) {
        rechargeBtn.addEventListener('click', () => {
          recordTransaction(50, 'Recarga de +50 besos por un abrazo 🤗');
        });
      }
    }

    draw();
  }

  // 13. APERTURA Y CIERRE DEL MODAL
  function openModal(dayData, isRevisit = false) {
    if (!dom.modal) return;
    lastActiveElement = document.activeElement;

    if (activeModalCleanup) {
      activeModalCleanup();
      activeModalCleanup = null;
    }

    dom.modalBadgeDay.textContent = dayData.isMilestone
      ? `⭐ Sorpresa Mayor • Día ${dayData.day}`
      : `Día ${dayData.day}`;
    dom.modalBadgeDay.classList.toggle('is-milestone-badge', !!dayData.isMilestone);
    dom.modalCategory.textContent = dayData.category;
    dom.modalTitle.textContent = dayData.title;
    dom.modalStatusText.textContent = isRevisit
      ? '✓ Botón aplastado previamente (puedes reabrirlo las veces que quieras)'
      : '✨ ¡Botón aplastado en el tablero y guardado!';

      
    document.body.classList.toggle('modal-media-open', dayData.type === 'song' || dayData.type === 'video');
    renderModalModule(dayData);

    dom.modal.classList.remove('hidden');
    dom.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    dom.modalCloseBtn.focus();
  }

  function closeModal() {
    if (!dom.modal) return;
    if (activeModalCleanup) {
      activeModalCleanup();
      activeModalCleanup = null;
    }

    if (dom.modalDynamicContent) {
      dom.modalDynamicContent.innerHTML = '';
    }

    AudioEngine.resumeAfterMedia();

    dom.modal.classList.add('hidden');
    dom.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-media-open');

    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      lastActiveElement.focus();
    }
  }

  // 14. RENDERIZADO DE LAS 24 CASILLAS EN 3D
  function renderCalendar() {
    if (!dom.grid) return;

    dom.grid.innerHTML = '';
    const currentDate = getGuayaquilDate();
    const openedDays = store.getJSON(STORAGE_KEYS.OPENED_DAYS, []);
    const dataList = window.ADVENT_DATA || [];

    if (dom.timezoneIndicator) {
      dom.timezoneIndicator.innerHTML = `
        <small>Zona horaria evaluada: <strong>${TIMEZONE}</strong> (Fecha actual: ${currentDate.day}/${currentDate.month}/${currentDate.year})</small>
      `;
    }

    for (let day = 1; day <= TOTAL_DAYS; day++) {
      const dayData = dataList.find(item => item.day === day);
      if (!dayData) continue;

      const isUnlocked = isDayUnlocked(day, currentDate);
      const isOpened = openedDays.includes(day);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'calendar-card';
      card.dataset.day = day;
      card.setAttribute('aria-label', `Día ${day}: ${dayData.title}`);

      if (dayData.isMilestone) card.classList.add('is-milestone');
      if (!isUnlocked) card.classList.add('state-locked');
      else if (isOpened) card.classList.add('state-opened');
      else card.classList.add('state-available');

      let statusIconHtml = '';
      let pillText = '';

      if (!isUnlocked) {
        statusIconHtml = `
          <svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        `;
        pillText = 'Bloqueado';
      } else if (isOpened) {
        statusIconHtml = `
          <svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        `;
        pillText = '✓ Abierto';
      } else {
        statusIconHtml = dayData.isMilestone ? '⭐' : '🎁';
        pillText = '¡Aplastar!';
      }

      const topCornerBadge = dayData.isMilestone
        ? `<span class="card-milestone-star" title="Sorpresa Mayor">⭐</span>`
        : `<span class="card-month-tag">DIC</span>`;

      const formattedDay = day < 10 ? '0' + day : day;

      const giftBowHtml = (!dayData.isMilestone && isUnlocked && !isOpened)
        ? `
          <svg class="gift-bow-svg" viewBox="0 0 40 22" fill="none" aria-hidden="true">
            <path d="M20 11 C14 2, 4 3, 6 11 C8 16, 16 14, 20 11 Z" fill="#FDE047" stroke="#92400E" stroke-width="1.2"/>
            <path d="M20 11 C26 2, 36 3, 34 11 C32 16, 24 14, 20 11 Z" fill="#FDE047" stroke="#92400E" stroke-width="1.2"/>
            <path d="M18 12 L13 21 L17 19 L20 13 Z" fill="#D4AF37" stroke="#92400E" stroke-width="0.9"/>
            <path d="M22 12 L27 21 L23 19 L20 13 Z" fill="#D4AF37" stroke="#92400E" stroke-width="0.9"/>
            <circle cx="20" cy="11" r="3.4" fill="#FEF08A" stroke="#92400E" stroke-width="1.2"/>
          </svg>
        `
        : '';

      const numberWrapperContent = dayData.isMilestone
        ? `
          <svg class="milestone-center-star-svg" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="star3dGrad-${day}" x1="15%" y1="5%" x2="85%" y2="95%">
                <stop offset="0%" stop-color="#FFFBEB"/>
                <stop offset="30%" stop-color="#FDE047"/>
                <stop offset="70%" stop-color="#D4AF37"/>
                <stop offset="100%" stop-color="#92400E"/>
              </linearGradient>
            </defs>
            <polygon
              points="50,5 63.5,33.5 95,38 72,60 77.5,91.5 50,76.5 22.5,91.5 28,60 5,38 36.5,33.5"
              fill="url(#star3dGrad-${day})"
              stroke="#FEF9C3"
              stroke-width="2.5"
              stroke-linejoin="round"
            />
          </svg>
          <span class="card-number">${formattedDay}</span>
        `
        : `<span class="card-number">${formattedDay}</span>`;

      const reopenHintHtml = isOpened
        ? `<span class="card-reopen-hint">Toca para reabrir</span>`
        : '';

      card.innerHTML = `
        ${giftBowHtml}
        <div class="card-top-bar">
          <span class="card-status-icon">${statusIconHtml}</span>
          ${topCornerBadge}
        </div>
        <div class="card-number-wrapper">
          ${numberWrapperContent}
        </div>
        <div class="card-bottom-info">
          <span class="card-state-pill">${pillText}</span>
          ${reopenHintHtml}
        </div>
      `;

      card.addEventListener('click', () => handleCardClick(card, dayData, isUnlocked));
      dom.grid.appendChild(card);
    }

    updateProgress();
  }

  function markCardAsOpenedUI(cardElement) {
    cardElement.classList.remove('state-available');
    cardElement.classList.add('state-opened');

    const bow = cardElement.querySelector('.gift-bow-svg');
    if (bow) bow.remove();

    const pill = cardElement.querySelector('.card-state-pill');
    if (pill) pill.textContent = '✓ Abierto';

    const bottomInfo = cardElement.querySelector('.card-bottom-info');
    if (bottomInfo && !bottomInfo.querySelector('.card-reopen-hint')) {
      const hint = document.createElement('span');
      hint.className = 'card-reopen-hint';
      hint.textContent = 'Toca para reabrir';
      bottomInfo.appendChild(hint);
    }

    const icon = cardElement.querySelector('.card-status-icon');
    if (icon) {
      icon.innerHTML = `
        <svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      `;
    }
  }

  function handleCardClick(cardElement, dayData, isUnlocked) {
    AudioEngine.initFirstInteraction();

    if (!isUnlocked) {
      AudioEngine.playLockedThud();
      cardElement.classList.remove('is-shaking');
      void cardElement.offsetWidth;
      cardElement.classList.add('is-shaking');
      cardElement.addEventListener('animationend', () => cardElement.classList.remove('is-shaking'), { once: true });
      showToast(`❄️ ¡Aún falta para el ${dayData.day} de diciembre de 2026!`, '🔒');
      return;
    }

    const openedDays = store.getJSON(STORAGE_KEYS.OPENED_DAYS, []);
    const alreadyOpened = openedDays.includes(dayData.day);

    if (!alreadyOpened) {
      const finalizeOpen = () => {
        const list = store.getJSON(STORAGE_KEYS.OPENED_DAYS, []);
        if (!list.includes(dayData.day)) {
          list.push(dayData.day);
          store.setJSON(STORAGE_KEYS.OPENED_DAYS, list);
        }
        markCardAsOpenedUI(cardElement);
        updateProgress();
        openModal(dayData, false);
      };

      if (dayData.isMilestone) {
        triggerMilestoneExplosion(cardElement, finalizeOpen);
      } else {
        AudioEngine.playPop();
        finalizeOpen();
      }
    } else {
      AudioEngine.playPop();
      openModal(dayData, true);
    }
  }

  // 15. EVENTOS GENERALES E INICIALIZACIÓN
  function initEvents() {
    const wakeAudio = () => AudioEngine.initFirstInteraction();
    document.addEventListener('pointerdown', wakeAudio, { once: true });

    if (dom.btnAudioToggle) {
      AudioEngine.updateToggleUI();
      dom.btnAudioToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.toggleMute();
      });
    }

    // PWA beforeinstallprompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });

    const pwaStatusEl = document.getElementById('pwa-install-status');

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      if (dom.btnPwaInstall) dom.btnPwaInstall.classList.add('hidden');
      if (pwaStatusEl) {
        pwaStatusEl.innerHTML = '✅ <strong>¡App instalada!</strong> Ya puedes cerrar el navegador y abrir el ícono <strong>«24 Días Contigo»</strong> en tu pantalla de inicio.';
      }
    });

    if (dom.btnPwaInstall) {
      dom.btnPwaInstall.addEventListener('click', async () => {
        AudioEngine.initFirstInteraction();
        AudioEngine.playPop();

        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          const result = await deferredInstallPrompt.userChoice;
          deferredInstallPrompt = null;

          if (result.outcome === 'accepted') {
            dom.btnPwaInstall.disabled = true;
            dom.btnPwaInstall.textContent = '⏳ Instalando aplicación...';
            if (pwaStatusEl) {
              pwaStatusEl.innerHTML = 'Espera unos segundos a que termine de instalarse, cierra esta página y abre la app <strong>«24 Días Contigo»</strong> desde tu pantalla de inicio.';
            }
          }
        } else if (pwaStatusEl) {
          pwaStatusEl.innerHTML = 'Si abriste este enlace desde WhatsApp, toca los 3 puntos (<strong>⋮</strong>) arriba y elige <strong>"Abrir en Chrome"</strong>, luego toca <strong>"Instalar aplicación"</strong>.';
        }
      });
    }

    // Paso 2 Bienvenida: Notificaciones
    if (dom.btnNotifActivate) {
      dom.btnNotifActivate.addEventListener('click', async () => {
        AudioEngine.initFirstInteraction();
        AudioEngine.playPop();
        if ('Notification' in window) {
          const perm = await Notification.requestPermission();
          updateNotificationBtnUI();
          if (perm === 'granted') {
            showToast('¡Notificaciones activadas! Te avisaremos cada nuevo día.', '🔔');
          }
        }
        store.set(STORAGE_KEYS.NOTIF_STEP_DONE, 'true');
        runWelcomeFlow();
      });
    }

    if (dom.btnNotifSkip) {
      dom.btnNotifSkip.addEventListener('click', () => {
        AudioEngine.initFirstInteraction();
        AudioEngine.playPop();
        store.set(STORAGE_KEYS.NOTIF_STEP_DONE, 'true');
        runWelcomeFlow();
      });
    }

    // Paso 3 Bienvenida: Engranajes de Bóveda
    document.querySelectorAll('.gear-arrow-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        stepGear(btn.dataset.gear, parseInt(btn.dataset.dir, 10));
      });
    });
    setupGearInteractions(dom.gearDay, 'day');
    setupGearInteractions(dom.gearMonth, 'month');
    setupGearInteractions(dom.gearYear, 'year');

    if (dom.btnVaultUnlock) {
      dom.btnVaultUnlock.addEventListener('click', () => {
        AudioEngine.initFirstInteraction();
        if (vaultState.day === 10 && vaultState.month === 7 && vaultState.year === 2026) {
          AudioEngine.playVaultUnlock();
          store.set(STORAGE_KEYS.CALENDAR_UNLOCKED, 'true');
          if (dom.vaultOverlay) dom.vaultOverlay.classList.add('hidden');
          if (dom.appWrapper) dom.appWrapper.classList.remove('is-blurred');
          showToast('🔓 ¡Bóveda desbloqueada! Bienvenida a nuestros 24 días.', '✨');
        } else {
          AudioEngine.playLockedThud();
          if (dom.vaultCard) {
            dom.vaultCard.classList.remove('is-shaking');
            void dom.vaultCard.offsetWidth;
            dom.vaultCard.classList.add('is-shaking');
            dom.vaultCard.addEventListener('animationend', () => dom.vaultCard.classList.remove('is-shaking'), { once: true });
          }
          if (dom.vaultFeedback) {
            dom.vaultFeedback.textContent = 'Fecha incorrecta. Pista: Día / Mes / Año de nuestro comienzo ❤️';
          }
        }
      });
    }

    // Botón superior de Notificaciones
    updateNotificationBtnUI();
    if (dom.btnEnableNotifications) {
      dom.btnEnableNotifications.addEventListener('click', async () => {
        AudioEngine.initFirstInteraction();
        AudioEngine.playPop();
        if (!('Notification' in window)) {
          showToast('Tu navegador no soporta notificaciones nativas.', '🔔');
          return;
        }
        const perm = await Notification.requestPermission();
        updateNotificationBtnUI();
        if (perm === 'granted') {
          showToast('¡Avisos activados! Te notificaremos cada nuevo día.', '🔔');
          checkNewDayUnlocked();
        } else {
          showToast('No se concedió permiso para notificaciones.', '🔕');
        }
      });
    }

    if (dom.btnCloseNewDayBanner && dom.newDayBanner) {
      dom.btnCloseNewDayBanner.addEventListener('click', () => {
        dom.newDayBanner.classList.add('hidden');
      });
    }

    // Modal y Lightbox
    if (dom.modalCloseBtn) dom.modalCloseBtn.addEventListener('click', closeModal);
    if (dom.modalAcceptBtn) dom.modalAcceptBtn.addEventListener('click', closeModal);
    if (dom.modal) {
      dom.modal.addEventListener('click', (e) => {
        if (e.target === dom.modal) closeModal();
      });
    }

    if (dom.lightboxCloseBtn) dom.lightboxCloseBtn.addEventListener('click', closePhotoLightbox);
    if (dom.lightboxOverlayBg) dom.lightboxOverlayBg.addEventListener('click', closePhotoLightbox);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (dom.photoLightbox && !dom.photoLightbox.classList.contains('hidden')) {
          closePhotoLightbox();
        } else if (dom.modal && !dom.modal.classList.contains('hidden')) {
          closeModal();
        }
      }
    });

    // Controles de Vista Previa (?preview=true)
    if (isPreviewMode && dom.previewBanner) {
      dom.previewBanner.classList.remove('hidden');

      if (dom.btnResetStorage) {
        dom.btnResetStorage.addEventListener('click', () => {
          AudioEngine.playPop();
          store.remove(STORAGE_KEYS.OPENED_DAYS);
          store.remove(STORAGE_KEYS.USED_VOUCHERS);
          store.remove(STORAGE_KEYS.QUIZ_DAY5_DONE);
          store.remove(STORAGE_KEYS.CHECKLIST_DAY21);
          store.remove(STORAGE_KEYS.KISS_BANK);
          store.remove(STORAGE_KEYS.WISHBOX_DAY22);
          renderCalendar();
          showToast('Progreso, decoración y módulos reiniciados.', '✨');
        });
      }

      if (dom.btnTestNotif) {
        dom.btnTestNotif.addEventListener('click', async () => {
          AudioEngine.initFirstInteraction();
          AudioEngine.playSpecialChime();
          if (!('Notification' in window)) {
            showToast('Este navegador no soporta notificaciones nativas.', '🔔');
            return;
          }
          let perm = Notification.permission;
          if (perm === 'default') {
            perm = await Notification.requestPermission();
            updateNotificationBtnUI();
          }
          if (perm === 'granted') {
            await sendNativeNotification(
              '¡Prueba exitosa! 🎁',
              'Así te avisaré cada día cuando se desbloquee una nueva sorpresa.'
            );
            if (dom.newDayBanner && dom.newDayBannerText) {
              dom.newDayBannerText.textContent = '🎁 ¡Vista previa de aviso diario activada!';
              dom.newDayBanner.classList.remove('hidden');
            }
            showToast('Notificación enviada a tu dispositivo 🔔', '✅');
          } else {
            showToast('Activa el permiso de notificaciones en los ajustes del navegador.', '🔕');
          }
        });
      }

      if (dom.btnResetVaultApp) {
        dom.btnResetVaultApp.addEventListener('click', () => {
          AudioEngine.playPop();
          store.remove(STORAGE_KEYS.PWA_DISMISSED);
          store.remove(STORAGE_KEYS.NOTIF_STEP_DONE);
          store.remove(STORAGE_KEYS.CALENDAR_UNLOCKED);
          runWelcomeFlow();
          showToast('Pasos iniciales (App, Avisos y Candado) reiniciados.', '🔐');
        });
      }
    }

    setInterval(checkNewDayUnlocked, 30000);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        // Pausa la música al salir a la pantalla de inicio, cambiar de app o bloquear el celular
        AudioEngine.stopBgMusic();
      } else {
        checkNewDayUnlocked();
        const isInstallScreenOpen = dom.pwaOverlay && !dom.pwaOverlay.classList.contains('hidden');
        if (AudioEngine.started && !AudioEngine.muted && !AudioEngine.pausedByMedia && !isInstallScreenOpen) {
          AudioEngine.startBgMusic();
        }
      }
    });

    window.addEventListener('pagehide', () => AudioEngine.stopBgMusic());


    // Atajo secreto: 5 toques rápidos en "24 Días Contigo" para probar notificaciones
    const mainTitleEl = document.querySelector('.header-main-title');
    if (mainTitleEl) {
      mainTitleEl.style.userSelect = 'none';
      mainTitleEl.style.webkitUserSelect = 'none';
      let secretTaps = 0;
      let tapTimer = null;

      mainTitleEl.addEventListener('click', async () => {
        secretTaps++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { secretTaps = 0; }, 1500);

        if (secretTaps >= 5) {
          secretTaps = 0;
          if (!('Notification' in window)) {
            showToast('Este navegador no soporta notificaciones nativas.', '🔔');
            return;
          }
          if (Notification.permission === 'default') {
            await Notification.requestPermission();
            updateNotificationBtnUI();
          }
          if (Notification.permission === 'granted') {
            await sendNativeNotification(
              '¡Prueba exitosa en la App! 🎁',
              'Así te avisaré cada día cuando se desbloquee una nueva sorpresa.'
            );
            showToast('Notificación de prueba enviada 🔔', '✅');
          } else {
            showToast('Permiso de notificaciones bloqueado en el celular.', '🔕');
          }
        }
      });
    }






  }

  function init() {
    registerServiceWorker();
    initEvents();
    renderCalendar();
    runWelcomeFlow();
    checkNewDayUnlocked();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
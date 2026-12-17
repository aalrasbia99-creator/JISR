/*
 * JISR settings storage
 * Keeps browser persistence separate from dashboard interaction logic.
 * Load this file before app.js.
 */
(() => {
  'use strict';

  const SETTINGS_KEY = 'jisr.dashboard.settings.v1';
  const DEFAULTS = Object.freeze({
    lang: 'ar',
    textScale: 100,
    mode: 'standard',
    palette: 'default',
    cvdMode: 'none',
    speechRate: '1',
    activeProfile: 'custom'
  });

  const VALID_MODES = new Set(['standard', 'contrast', 'reading']);
  const VALID_PALETTES = new Set(['default', 'colorSafe']);
  const VALID_CVD_MODES = new Set(['none', 'protanopia', 'deuteranopia', 'tritanopia']);
  const VALID_PROFILES = new Set(['visual', 'reading', 'focus', 'keyboard', 'custom']);
  const VALID_RATES = new Set(['0.85', '1', '1.15', '1.3']);

  function read() {
    try {
      const raw = window.localStorage.getItem(SETTINGS_KEY);
      if (!raw) return { ...DEFAULTS, hasSaved: false };

      const saved = JSON.parse(raw);
      return {
        lang: saved.lang === 'en' ? 'en' : 'ar',
        textScale: Number.isFinite(Number(saved.textScale))
          ? Math.min(135, Math.max(85, Number(saved.textScale)))
          : DEFAULTS.textScale,
        mode: VALID_MODES.has(saved.mode) ? saved.mode : DEFAULTS.mode,
        palette: VALID_PALETTES.has(saved.palette) ? saved.palette : DEFAULTS.palette,
        cvdMode: VALID_CVD_MODES.has(saved.cvdMode) ? saved.cvdMode : DEFAULTS.cvdMode,
        speechRate: VALID_RATES.has(String(saved.speechRate)) ? String(saved.speechRate) : DEFAULTS.speechRate,
        activeProfile: VALID_PROFILES.has(saved.activeProfile) ? saved.activeProfile : DEFAULTS.activeProfile,
        hasSaved: true
      };
    } catch (error) {
      // Storage may be unavailable in private or restricted browser contexts.
      return { ...DEFAULTS, hasSaved: false, storageUnavailable: true };
    }
  }

  function save(settings) {
    try {
      if (!settings || typeof settings !== 'object' || Array.isArray(settings)) return false;
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      return true;
    } catch (error) {
      return false;
    }
  }

  window.JISR_STORAGE = Object.freeze({ read, save });
})();

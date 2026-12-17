'use strict';

const $ = id => document.getElementById(id);

let lang = 'en';
let scale = 100;
let states = { contrast: false, color: false, reading: false, keyboard: false };
let activeProfile = 'custom';
let cvdMode = 'none';

const VALID_PROFILES = ['visual', 'reading', 'focus', 'keyboard', 'custom'];
const VALID_CVD_MODES = ['none', 'protanopia', 'deuteranopia', 'tritanopia'];
const ACCESSIBILITY_STATE_KEYS = ['contrast', 'color', 'reading', 'keyboard'];

const CVD_MATRICES = {
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.011820, 0.042940, 0.968881],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.303900]
};

const labels = {
  en: {
    intro: 'Make this page work better for you.',
    textLabel: 'Text size',
    textHint: 'Scale text across the page',
    contrastLabel: 'High contrast',
    contrastHint: 'Increase text clarity',
    colorLabel: 'Color-safe palette',
    colorHint: 'Use distinct, clear colors',
    readingLabel: 'Reading focus',
    readingHint: 'Reduce visual distractions',
    speakLabel: 'Read page aloud',
    speakHint: 'Listen to page text',
    stopLabel: 'Stop reading',
    stopHint: 'Stop speech playback',
    ready: 'Ready on this tab',
    applied: 'Saved accessibility settings applied to this tab.',
    note: 'Changes apply to the current tab only.',
    reset: 'Reset',
    language: 'عربي',
    keyboardLabel: 'Keyboard focus',
    keyboardHint: 'Make focus easier to see',
    profileLabel: 'Quick profile',
    profileCustom: 'Custom settings',
    profileVisual: 'Visual clarity',
    profileReading: 'Comfortable reading',
    profileFocus: 'Quiet focus',
    profileKeyboard: 'Keyboard navigation',
    applyProfile: 'Apply',
    cvdLabel: 'Color vision preview',
    cvdHint: 'Preview only—not a diagnosis or a correction.',
    cvdNone: 'Normal vision',
    cvdProtanopia: 'Protanopia simulation',
    cvdDeuteranopia: 'Deuteranopia simulation',
    cvdTritanopia: 'Tritanopia simulation',
    error: 'This page does not allow extension changes.',
    speechUnsupported: 'Read-aloud is not supported by this browser or page.',
    speechNoText: 'No readable text was found on this page.',
    speechNoVoices: 'No speech voices are available. Check your system speech settings.',
    speechNoMatchingVoice: 'No voice matching this page language is available on this device.',
    speechStarted: 'Read-aloud started.',
    speechStopped: 'Reading stopped.'
  },
  ar: {
    intro: 'اجعل هذه الصفحة أسهل للاستخدام.',
    textLabel: 'حجم النص',
    textHint: 'تكبير نصوص الصفحة',
    contrastLabel: 'تباين عالٍ',
    contrastHint: 'تحسين وضوح النص',
    colorLabel: 'ألوان مناسبة لعمى الألوان',
    colorHint: 'استخدام ألوان واضحة ومتميزة',
    readingLabel: 'وضع القراءة',
    readingHint: 'تقليل المشتتات البصرية',
    speakLabel: 'قراءة الصفحة صوتياً',
    speakHint: 'الاستماع إلى نص الصفحة',
    stopLabel: 'إيقاف القراءة',
    stopHint: 'إيقاف تشغيل الصوت',
    ready: 'جاهز في علامة التبويب',
    applied: 'تم تطبيق إعدادات الوصول المحفوظة على هذه الصفحة.',
    note: 'تُطبّق التغييرات على علامة التبويب الحالية فقط.',
    reset: 'إعادة ضبط',
    language: 'EN',
    keyboardLabel: 'تركيز لوحة المفاتيح',
    keyboardHint: 'إبراز موضع التركيز بوضوح',
    profileLabel: 'ملف وصول سريع',
    profileCustom: 'إعدادات مخصصة',
    profileVisual: 'وضوح الرؤية',
    profileReading: 'القراءة المريحة',
    profileFocus: 'التركيز الهادئ',
    profileKeyboard: 'التنقل بلوحة المفاتيح',
    applyProfile: 'تطبيق',
    cvdLabel: 'محاكاة رؤية الألوان',
    cvdHint: 'محاكاة توضيحية فقط؛ لا تشخّص الحالة ولا تصحّح الرؤية.',
    cvdNone: 'رؤية طبيعية',
    cvdProtanopia: 'محاكاة Protanopia (ضعف الأحمر)',
    cvdDeuteranopia: 'محاكاة Deuteranopia (ضعف الأخضر)',
    cvdTritanopia: 'محاكاة Tritanopia (ضعف الأزرق والأصفر)',
    error: 'لا تسمح هذه الصفحة بتطبيق تغييرات الإضافة.',
    speechUnsupported: 'ميزة القراءة الصوتية غير مدعومة في هذا المتصفح أو الصفحة.',
    speechNoText: 'لم يتم العثور على نص قابل للقراءة في هذه الصفحة.',
    speechNoVoices: 'لا توجد أصوات نطق متاحة. تحققي من إعدادات الصوت في النظام.',
    speechNoMatchingVoice: 'لا يوجد صوت متوافق مع لغة هذه الصفحة على هذا الجهاز.',
    speechStarted: 'بدأت القراءة الصوتية.',
    speechStopped: 'تم إيقاف القراءة.'
  }
};

function tr(key) {
  return labels[lang]?.[key] ?? labels.en[key] ?? key;
}

function logError(context, error) {
  console.error(`[JISR] ${context}`, error);
}

function setStatus(message) {
  const status = $('status');
  if (status) status.textContent = message;
}

function renderLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  Object.keys(labels[lang]).forEach(key => {
    const element = $(key);
    if (element && !['language', 'reset', 'error', 'ready', 'applied', 'speechUnsupported', 'speechNoText', 'speechNoVoices', 'speechNoMatchingVoice', 'speechStarted', 'speechStopped'].includes(key)) {
      element.textContent = tr(key);
    }
  });

  if ($('language')) $('language').textContent = tr('language');
  if ($('reset')) $('reset').textContent = tr('reset');
  setStatus(tr('ready'));
}

async function inject(func, args = []) {
  if (!chrome?.tabs || !chrome?.scripting) {
    throw new Error('Chrome tabs or scripting API is unavailable in this extension context.');
  }

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    throw new Error('No active browser tab is available.');
  }

  return chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func,
    args
  });
}

function getInjectedResult(results) {
  return Array.isArray(results) && results.length > 0 ? results[0].result : undefined;
}

function normalizeAccessibilityStates(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return {
    contrast: source.contrast === true,
    color: source.color === true,
    reading: source.reading === true,
    keyboard: source.keyboard === true
  };
}

function syncPopupControls() {
  if ($('scale')) $('scale').textContent = `${scale}%`;

  for (const id of ACCESSIBILITY_STATE_KEYS) {
    const control = $(id);
    if (control) control.setAttribute('aria-pressed', String(states[id]));
  }

  if ($('profile')) {
    $('profile').value = VALID_PROFILES.includes(activeProfile) ? activeProfile : 'custom';
  }

  if ($('cvdMode')) $('cvdMode').value = cvdMode;
}

async function applyColorVisionMode(mode, persist = true, updateStatus = true) {
  if (!VALID_CVD_MODES.includes(mode)) mode = 'none';

  await inject((selectedMode, matrices) => {
    const body = document.body;
    if (!body) throw new Error('Page body is unavailable.');

    if (selectedMode === 'none') {
      if (body.dataset.jisrOriginalFilterSaved === 'true') {
        const original = body.dataset.jisrOriginalFilter || 'none';
        if (original === 'none') body.style.removeProperty('filter');
        else body.style.setProperty('filter', original, 'important');
        delete body.dataset.jisrOriginalFilter;
        delete body.dataset.jisrOriginalFilterSaved;
      }

      const definitions = document.getElementById('jisr-cvd-definitions');
      if (definitions) definitions.remove();
      delete body.dataset.jisrCvdMode;
      return;
    }

    if (body.dataset.jisrOriginalFilterSaved !== 'true') {
      body.dataset.jisrOriginalFilter = getComputedStyle(body).filter || 'none';
      body.dataset.jisrOriginalFilterSaved = 'true';
    }

    let svg = document.getElementById('jisr-cvd-definitions');
    if (!svg) {
      const namespace = 'http://www.w3.org/2000/svg';
      svg = document.createElementNS(namespace, 'svg');
      svg.id = 'jisr-cvd-definitions';
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      Object.assign(svg.style, {
        position: 'absolute',
        width: '0',
        height: '0',
        overflow: 'hidden',
        pointerEvents: 'none'
      });

      const definitions = document.createElementNS(namespace, 'defs');
      svg.appendChild(definitions);

      for (const [name, values] of Object.entries(matrices)) {
        const filter = document.createElementNS(namespace, 'filter');
        filter.id = `jisr-cvd-${name}`;
        filter.setAttribute('color-interpolation-filters', 'linearRGB');
        filter.setAttribute('x', '-10%');
        filter.setAttribute('y', '-10%');
        filter.setAttribute('width', '120%');
        filter.setAttribute('height', '120%');

        const colorMatrix = document.createElementNS(namespace, 'feColorMatrix');
        colorMatrix.setAttribute('type', 'matrix');
        colorMatrix.setAttribute('values', [
          values[0], values[1], values[2], 0, 0,
          values[3], values[4], values[5], 0, 0,
          values[6], values[7], values[8], 0, 0,
          0, 0, 0, 1, 0
        ].join(' '));

        filter.appendChild(colorMatrix);
        definitions.appendChild(filter);
      }

      body.appendChild(svg);
    }

    body.style.setProperty('filter', `url(#jisr-cvd-${selectedMode})`, 'important');
    body.dataset.jisrCvdMode = selectedMode;
  }, [mode, CVD_MATRICES]);

  cvdMode = mode;
  if ($('cvdMode')) $('cvdMode').value = mode;
  if (persist) await chrome.storage.local.set({ cvdMode: mode });
  if (updateStatus) setStatus(tr('applied'));
}

function buildPageCss(rules, textScaleEnabled) {
  let css = '';

  if (textScaleEnabled) {
    css += '[data-jisr-scale-target="true"]{font-size:calc(var(--jisr-base-font-size,16px) * var(--jisr-text-scale,1))!important;}';
  }

  if (rules.contrast) {
    css += '.jisr-contrast body,.jisr-contrast body *{color:#000!important;background-color:#fff!important;border-color:#000!important;text-shadow:none!important;box-shadow:none!important}' +
      '.jisr-contrast a,.jisr-contrast button{outline:2px solid #000!important}';
  }

  if (rules.color) {
    css += '.jisr-color-safe{color-scheme:light!important;background-color:#fff9e8!important;color:#172b4d!important}' +
      '.jisr-color-safe body{background-color:#fff9e8!important;color:#172b4d!important;min-height:100vh!important}' +
      '.jisr-color-safe body *:not(svg):not(path){color:#24364b!important;text-shadow:none!important}' +
      '.jisr-color-safe :is(h1,h2,h3,h4,h5,h6){color:#123d68!important}' +
      '.jisr-color-safe :is(a,a:visited){color:#005ea8!important;text-decoration:underline!important;text-decoration-thickness:.08em!important;text-underline-offset:.16em!important}' +
      '.jisr-color-safe :is(button,[role=button],input[type=button],input[type=submit]){background:#e4f0ff!important;color:#003b73!important;border:2px solid #005ea8!important}' +
      '.jisr-color-safe :is(button,[role=button],input[type=button],input[type=submit]) *{color:inherit!important}' +
      '.jisr-color-safe :is(input:not([type=button]):not([type=submit]),select,textarea){background:#fff!important;color:#172b4d!important;border:2px solid #426b91!important}' +
      '.jisr-color-safe :is(mark,.jisr-highlight){background:#ffdf80!important;color:#352600!important}' +
      '.jisr-color-safe :focus-visible{outline:3px solid #b54708!important;outline-offset:3px!important}' +
      '.jisr-color-safe hr{border-color:#7890a8!important}' +
      '.jisr-color-safe :is(pre,code){background:#edf3fa!important;color:#17324d!important}';
  }

  if (rules.reading) {
    css += '.jisr-reading main,.jisr-reading article{max-width:900px!important;margin-inline:auto!important;line-height:1.9!important}.jisr-reading nav,.jisr-reading aside,[role="complementary"]{opacity:.35!important}';
  }

  if (rules.keyboard) {
    css += '.jisr-keyboard :focus-visible{outline:3px solid #7b4bd1!important;outline-offset:3px!important;box-shadow:0 0 0 2px #fff!important}';
  }

  return css;
}

async function applyScale() {
  try {
    const currentRules = { ...states };
    const pageCss = buildPageCss(currentRules, true);

    await inject((value, rules, cssText) => {
      const root = document.documentElement;
      if (!root) throw new Error('Document root is unavailable.');

      let style = document.getElementById('jisr-access-style');
      if (!style) {
        style = document.createElement('style');
        style.id = 'jisr-access-style';
        root.appendChild(style);
      }

      const previousScale = Number(root.dataset.jisrTextScale || '1') || 1;
      const nextScale = Math.max(0.85, Math.min(1.5, Number(value) / 100));
      const skippedTags = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'META', 'LINK', 'SVG', 'PATH', 'DEFS', 'SYMBOL', 'TITLE']);

      const markTextElements = container => {
        const candidates = [];
        if (container && container.nodeType === Node.ELEMENT_NODE) {
          candidates.push(container);
          if (container.querySelectorAll) candidates.push(...container.querySelectorAll('*'));
        }

        for (const element of candidates) {
          if (!(element instanceof HTMLElement) || skippedTags.has(element.tagName)) continue;
          if (element.hasAttribute('data-jisr-scale-target')) continue;

          const computedSize = Number.parseFloat(getComputedStyle(element).fontSize);
          if (!Number.isFinite(computedSize) || computedSize <= 0) continue;

          const baseSize = computedSize / previousScale;
          element.style.setProperty('--jisr-base-font-size', `${baseSize}px`);
          element.setAttribute('data-jisr-scale-target', 'true');
        }
      };

      markTextElements(root);
      root.dataset.jisrTextScale = String(nextScale);
      root.style.setProperty('--jisr-text-scale', String(nextScale));
      style.dataset.rules = JSON.stringify(rules);
      style.dataset.textScale = 'true';
      style.textContent = cssText;
      root.classList.toggle('jisr-contrast', !!rules.contrast);
      root.classList.toggle('jisr-color-safe', !!rules.color);
      root.classList.toggle('jisr-reading', !!rules.reading);
      root.classList.toggle('jisr-keyboard', !!rules.keyboard);

      if (window.__jisrScaleObserver) window.__jisrScaleObserver.disconnect();
      window.__jisrScaleObserver = new MutationObserver(mutations => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) markTextElements(node);
        }
      });
      window.__jisrScaleObserver.observe(root, { childList: true, subtree: true });
    }, [scale, currentRules, pageCss]);

    if ($('scale')) $('scale').textContent = `${scale}%`;
    setStatus(tr('applied'));
    return true;
  } catch (error) {
    logError('Unable to apply text scaling and saved accessibility styles to the active tab.', error);
    setStatus(tr('error'));
    return false;
  }
}

async function toggleClass(key, enabled) {
  if (!ACCESSIBILITY_STATE_KEYS.includes(key)) {
    logError('Unknown accessibility setting requested.', new Error(String(key)));
    setStatus(tr('error'));
    return;
  }

  try {
    const nextStates = { ...states, [key]: enabled };
    const pageCss = buildPageCss(nextStates, false);

    await inject((rules, cssText) => {
      const root = document.documentElement;
      if (!root) throw new Error('Document root is unavailable.');

      let style = document.getElementById('jisr-access-style');
      if (!style) {
        style = document.createElement('style');
        style.id = 'jisr-access-style';
        root.appendChild(style);
      }

      const scaleEnabled = style.dataset.textScale === 'true';
      const scaleRule = scaleEnabled
        ? '[data-jisr-scale-target="true"]{font-size:calc(var(--jisr-base-font-size,16px) * var(--jisr-text-scale,1))!important;}'
        : '';

      style.dataset.rules = JSON.stringify(rules);
      style.textContent = scaleRule + cssText;
      root.classList.toggle('jisr-contrast', !!rules.contrast);
      root.classList.toggle('jisr-color-safe', !!rules.color);
      root.classList.toggle('jisr-reading', !!rules.reading);
      root.classList.toggle('jisr-keyboard', !!rules.keyboard);
    }, [nextStates, pageCss]);

    states = nextStates;
    const control = $(key);
    if (control) control.setAttribute('aria-pressed', String(enabled));
    setStatus(tr('applied'));
    activeProfile = 'custom';
    if ($('profile')) $('profile').value = 'custom';
    await chrome.storage.local.set({ accessibilityStates: states, activeProfile });
  } catch (error) {
    logError(`Unable to toggle the ${key} accessibility setting.`, error);
    setStatus(tr('error'));
  }
}

const ACCESS_PROFILES = {
  visual: { scale: 115, states: { contrast: true, color: true, reading: false, keyboard: false } },
  reading: { scale: 120, states: { contrast: false, color: false, reading: true, keyboard: false } },
  focus: { scale: 110, states: { contrast: false, color: true, reading: true, keyboard: false } },
  keyboard: { scale: 110, states: { contrast: false, color: false, reading: false, keyboard: true } }
};

async function applyAccessibilityProfile(name) {
  if (name === 'custom') return;

  const profile = ACCESS_PROFILES[name];
  if (!profile) {
    logError('Unknown accessibility profile requested.', new Error(String(name)));
    setStatus(tr('error'));
    return;
  }

  try {
    scale = profile.scale;
    states = { ...profile.states };
    activeProfile = name;

    await chrome.storage.local.set({
      textScale: scale,
      accessibilityStates: states,
      activeProfile
    });

    const applied = await applyScale();
    for (const id of ACCESSIBILITY_STATE_KEYS) {
      const control = $(id);
      if (control) control.setAttribute('aria-pressed', String(!!states[id]));
    }

    if ($('profile')) $('profile').value = activeProfile;
    if ($('scale')) $('scale').textContent = `${scale}%`;
    if (!applied) setStatus(tr('error'));
    else setStatus(tr('applied'));
  } catch (error) {
    logError(`Unable to apply the ${name} accessibility profile.`, error);
    setStatus(tr('error'));
  }
}

async function readPageAloud() {
  try {
    const results = await inject(async () => {
      const synth = window.speechSynthesis;
      const Utterance = window.SpeechSynthesisUtterance;

      if (!synth || typeof Utterance !== 'function') {
        return { ok: false, reason: 'unsupported' };
      }

      const readableContainer = document.querySelector('main') || document.body;
      const text = String(readableContainer?.innerText || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 12000);

      if (!text) return { ok: false, reason: 'no_text' };

      synth.cancel();

      let voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
      if (!voices.length && typeof synth.addEventListener === 'function') {
        await new Promise(resolve => {
          let settled = false;
          let timeoutId;

          const finish = () => {
            if (settled) return;
            settled = true;
            synth.removeEventListener('voiceschanged', finish);
            if (timeoutId) window.clearTimeout(timeoutId);
            resolve();
          };

          synth.addEventListener('voiceschanged', finish);
          timeoutId = window.setTimeout(finish, 1200);
        });
        voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
      }

      if (!voices.length) return { ok: false, reason: 'no_voices' };

      const documentLanguage = String(document.documentElement.lang || 'en').toLowerCase();
      const speechText = documentLanguage.startsWith('ar')
  ? text.replace(/[0-9]/g, digit => '٠١٢٣٤٥٦٧٨٩'[Number(digit)])
  : text;
      const speechLanguage = documentLanguage.startsWith('ar')
        ? 'ar-SA'
        : documentLanguage.startsWith('en')
          ? 'en-US'
          : documentLanguage;
      const languagePrefix = speechLanguage.slice(0, 2).toLowerCase();

      const matchingVoice = voices.find(voice =>
        String(voice.lang || '').toLowerCase() === speechLanguage.toLowerCase()
      ) || voices.find(voice =>
        String(voice.lang || '').toLowerCase().startsWith(languagePrefix)
      );

      if (!matchingVoice) {
        return {
          ok: false,
          reason: 'no_matching_voice',
          requestedLanguage: speechLanguage,
          availableLanguages: voices.map(voice => voice.lang).filter(Boolean)
        };
      }

      const utterance = new Utterance(speechText);
      utterance.lang = speechLanguage;
      utterance.voice = matchingVoice;
      utterance.rate = 1;
      utterance.volume = 1;
      utterance.pitch = 1;

      utterance.onstart = () => {
        console.info('[JISR] Read-aloud started.', {
          language: speechLanguage,
          voice: matchingVoice.name
        });
      };
      utterance.onend = () => {
        console.info('[JISR] Read-aloud completed.');
      };
      utterance.onerror = event => {
        console.error('[JISR] Browser speech synthesis reported an error.', event?.error || event);
      };

      try {
        synth.speak(utterance);
      } catch (error) {
        console.error('[JISR] Unable to start speech synthesis in the page.', error);
        return { ok: false, reason: 'start_failed' };
      }

      return {
        ok: true,
        language: speechLanguage,
        voiceName: matchingVoice.name || 'System voice'
      };
    });

    const result = getInjectedResult(results);
    if (!result?.ok) {
      const messageKey = {
        unsupported: 'speechUnsupported',
        no_text: 'speechNoText',
        no_voices: 'speechNoVoices',
        no_matching_voice: 'speechNoMatchingVoice',
        start_failed: 'speechUnsupported'
      }[result?.reason] || 'error';

      if (result?.reason === 'no_matching_voice') {
        console.warn('[JISR] No voice matched the active page language.', {
          requestedLanguage: result.requestedLanguage,
          availableLanguages: result.availableLanguages
        });
      }

      setStatus(tr(messageKey));
      if ($('stop')) $('stop').disabled = true;
      return;
    }

    if ($('stop')) $('stop').disabled = false;
    setStatus(tr('speechStarted'));
  } catch (error) {
    logError('Unable to start read-aloud on the active tab.', error);
    setStatus(tr('error'));
    if ($('stop')) $('stop').disabled = true;
  }
}

async function stopPageSpeech() {
  try {
    const results = await inject(() => {
      const synth = window.speechSynthesis;
      if (!synth || typeof synth.cancel !== 'function') {
        return { ok: false, reason: 'unsupported' };
      }

      synth.cancel();
      return { ok: true };
    });

    const result = getInjectedResult(results);
    if (!result?.ok) {
      setStatus(tr('speechUnsupported'));
      return;
    }

    if ($('stop')) $('stop').disabled = true;
    setStatus(tr('speechStopped'));
  } catch (error) {
    logError('Unable to stop read-aloud on the active tab.', error);
    setStatus(tr('error'));
  }
}

async function resetCurrentTab() {
  try {
    await inject(() => {
      const root = document.documentElement;
      if (!root) throw new Error('Document root is unavailable.');

      const style = document.getElementById('jisr-access-style');
      root.classList.remove('jisr-contrast', 'jisr-color-safe', 'jisr-reading', 'jisr-keyboard');
      root.querySelectorAll('[data-jisr-scale-target="true"]').forEach(element => {
        element.removeAttribute('data-jisr-scale-target');
        element.style.removeProperty('--jisr-base-font-size');
      });
      root.style.removeProperty('--jisr-text-scale');
      delete root.dataset.jisrTextScale;

      if (window.__jisrScaleObserver) {
        window.__jisrScaleObserver.disconnect();
        delete window.__jisrScaleObserver;
      }
      if (style) style.remove();

      const body = document.body;
      if (body?.dataset.jisrOriginalFilterSaved === 'true') {
        const original = body.dataset.jisrOriginalFilter || 'none';
        if (original === 'none') body.style.removeProperty('filter');
        else body.style.setProperty('filter', original, 'important');
        delete body.dataset.jisrOriginalFilter;
        delete body.dataset.jisrOriginalFilterSaved;
      }

      document.getElementById('jisr-cvd-definitions')?.remove();
      if (body) delete body.dataset.jisrCvdMode;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    });

    scale = 100;
    states = { contrast: false, color: false, reading: false, keyboard: false };
    activeProfile = 'custom';
    cvdMode = 'none';

    await chrome.storage.local.set({
      textScale: 100,
      accessibilityStates: states,
      activeProfile,
      cvdMode: 'none'
    });

    if ($('cvdMode')) $('cvdMode').value = 'none';
    if ($('profile')) $('profile').value = 'custom';
    if ($('scale')) $('scale').textContent = '100%';
    if ($('stop')) $('stop').disabled = true;

    for (const id of ACCESSIBILITY_STATE_KEYS) {
      const control = $(id);
      if (control) control.setAttribute('aria-pressed', 'false');
    }

    setStatus(tr('ready'));
  } catch (error) {
    logError('Unable to reset JISR settings on the active tab.', error);
    setStatus(tr('error'));
  }
}

$('applyProfile')?.addEventListener('click', async () => {
  await applyAccessibilityProfile($('profile')?.value || 'custom');
});

$('plus')?.addEventListener('click', async () => {
  try {
    scale = Math.min(150, scale + 5);
    activeProfile = 'custom';
    if ($('profile')) $('profile').value = 'custom';
    await chrome.storage.local.set({ textScale: scale, activeProfile });
    await applyScale();
  } catch (error) {
    logError('Unable to increase page text size.', error);
    setStatus(tr('error'));
  }
});

$('minus')?.addEventListener('click', async () => {
  try {
    scale = Math.max(85, scale - 5);
    activeProfile = 'custom';
    if ($('profile')) $('profile').value = 'custom';
    await chrome.storage.local.set({ textScale: scale, activeProfile });
    await applyScale();
  } catch (error) {
    logError('Unable to decrease page text size.', error);
    setStatus(tr('error'));
  }
});

$('contrast')?.addEventListener('click', () => toggleClass('contrast', !states.contrast));
$('color')?.addEventListener('click', () => toggleClass('color', !states.color));
$('reading')?.addEventListener('click', () => toggleClass('reading', !states.reading));
$('keyboard')?.addEventListener('click', () => toggleClass('keyboard', !states.keyboard));

$('cvdMode')?.addEventListener('change', async () => {
  try {
    await applyColorVisionMode($('cvdMode').value);
  } catch (error) {
    logError('Unable to apply the color-vision preview.', error);
    setStatus(tr('error'));
  }
});

$('speak')?.addEventListener('click', readPageAloud);
$('stop')?.addEventListener('click', stopPageSpeech);
$('reset')?.addEventListener('click', resetCurrentTab);

$('language')?.addEventListener('click', async () => {
  try {
    lang = lang === 'en' ? 'ar' : 'en';
    await chrome.storage.local.set({ language: lang });
    renderLanguage();
  } catch (error) {
    logError('Unable to save the popup language preference.', error);
    setStatus(tr('error'));
  }
});

async function initializePopup() {
  try {
    const saved = await chrome.storage.local.get({
      textScale: 100,
      language: 'en',
      activeProfile: 'custom',
      cvdMode: 'none',
      accessibilityStates: {
        contrast: false,
        color: false,
        reading: false,
        keyboard: false
      }
    });

    const savedScale = Number(saved.textScale);
    scale = Number.isFinite(savedScale)
      ? Math.max(85, Math.min(150, savedScale))
      : 100;
    lang = saved.language === 'ar' ? 'ar' : 'en';
    states = normalizeAccessibilityStates(saved.accessibilityStates);
    activeProfile = VALID_PROFILES.includes(saved.activeProfile) ? saved.activeProfile : 'custom';
    cvdMode = VALID_CVD_MODES.includes(saved.cvdMode) ? saved.cvdMode : 'none';

    renderLanguage();
    syncPopupControls();

    // Reapply the saved text scale and display modes to the currently active tab.
    // This is needed because injected page styles disappear when the page reloads.
    const pageStylesApplied = await applyScale();
    if (!pageStylesApplied) return;

    // Restore the saved color-vision preview separately from the shared page CSS.
    if (cvdMode !== 'none') {
      await applyColorVisionMode(cvdMode, false, false);
    }

    setStatus(tr('applied'));
  } catch (error) {
    logError('Popup initialization or saved-settings restoration failed.', error);
    renderLanguage();
    setStatus(tr('error'));
  }
}

initializePopup();
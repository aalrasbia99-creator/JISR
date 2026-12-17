// Load static dashboard data from js/config.js before this file.
if (!window.JISR_CONFIG?.translations || !window.JISR_CONFIG?.accessProfiles) {
  throw new Error('JISR configuration is missing. Check that js/config.js loads before app.js.');
}
if (!window.JISR_STORAGE?.read || !window.JISR_STORAGE?.save) {
  throw new Error('JISR storage service is missing. Check that js/storage.js loads before app.js.');
}
if (!window.JISR_SPEECH?.create) {
  throw new Error('JISR speech service is missing. Check that js/speech.js loads before app.js.');
}
if (!window.JISR_PROFILES?.create) {
  throw new Error('JISR profiles service is missing. Check that js/profiles.js loads before app.js.');
}
const copy = window.JISR_CONFIG.translations;

let lang = 'ar';
let textScale = 100;
let mode = 'standard';
let palette = 'default';
let cvdMode = 'none';
let activeProfile = 'custom';
let toastTimer;
const $ = (id) => document.getElementById(id);
const preview = $('sampleSite');
const appShell = document.querySelector('.app-shell');

function t(key){ return copy[lang][key] || copy.ar[key] || key; }

// Delegate settings persistence to js/storage.js.
function readSavedSettings(){
  return window.JISR_STORAGE.read();
}

function updateSavedStatus(state){
  const status = $('savedStatus');
  if(!status) return;
  const label = status.querySelector('[data-i18n="saved"]') || status.querySelector('.saved-label');
  if(!label) return;
  label.textContent = state === 'error' ? t('saveError') : state === 'restored' ? t('restored') : t('saved');
  status.classList.toggle('save-error', state === 'error');
}

function saveSettings(){
  const settings = {
    lang,
    textScale,
    mode,
    palette,
    cvdMode,
    speechRate: $('speechRate')?.value || '1',
    activeProfile
  };
  const saved = window.JISR_STORAGE.save(settings);
  updateSavedStatus(saved ? 'saved' : 'error');
  return saved;
}
function notify(message = t('toastText')){
  const toast = $('toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>toast.classList.remove('show'), 2200);
}
function applyTextScale(){
  preview.style.fontSize = `${textScale}%`;
  preview.querySelector('.sample-content h2').style.fontSize = `${27 * textScale / 100}px`;
  preview.querySelector('.sample-content p').style.fontSize = `${10 * textScale / 100}px`;
  $('sizeValue').textContent = `${textScale}%`;
  $('sizeFill').style.width = `${(textScale - 85) / 50 * 100}%`;
}
function applyMode(){
  preview.classList.toggle('high-contrast', mode === 'contrast');
  preview.classList.toggle('reading-mode', mode === 'reading');
  appShell.classList.toggle('high-contrast', mode === 'contrast');
  appShell.classList.toggle('reading-mode', mode === 'reading');
  document.querySelectorAll('.mode-option').forEach(btn=>{
    const active = btn.dataset.mode === mode;
    btn.classList.toggle('selected', active); btn.setAttribute('aria-pressed', String(active));
  });
}
function applyPalette(){
  preview.classList.toggle('color-safe', palette === 'colorSafe');
  appShell.classList.toggle('color-safe', palette === 'colorSafe');
  document.querySelectorAll('.palette-option').forEach(btn=>{
    const active = btn.dataset.palette === palette;
    btn.classList.toggle('selected', active); btn.setAttribute('aria-pressed', String(active));
  });
}
function applyColorVisionPreview(){
  preview.classList.remove('cvd-protanopia','cvd-deuteranopia','cvd-tritanopia');
  if(cvdMode !== 'none') preview.classList.add(`cvd-${cvdMode}`);
  const select = $('cvdMode');
  if(select) select.value = cvdMode;
}
const profiles = window.JISR_PROFILES.create({
  accessProfiles: window.JISR_CONFIG.accessProfiles,
  getActiveProfile: () => activeProfile,
  setActiveProfile: name => { activeProfile = name; },
  setProfileValues: profile => {
    textScale = profile.textScale;
    mode = profile.mode;
    palette = profile.palette;
    cvdMode = 'none';
  },
  applyProfileValues: () => {
    applyTextScale();
    applyMode();
    applyPalette();
    applyColorVisionPreview();
  },
  appShell,
  translate: t,
  saveSettings,
  notify
});

function setLanguage(next){
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.dataset.i18n;
    if(copy[lang][key] !== undefined){
      if(key === 'sampleHeadline') el.innerHTML = t(key); else el.textContent = t(key);
    }
  });
  document.querySelectorAll('.lang-btn').forEach(btn=>{
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active); btn.setAttribute('aria-pressed', String(active));
  });
  document.title = lang === 'ar' ? 'JISR | جِسر' : 'JISR | Accessibility for everyone';
  applyTextScale();
  profiles.updateButtons();
}
const speech = window.JISR_SPEECH.create({
  getText: () => [...preview.querySelectorAll('h2,p')]
    .map(element => element.innerText.trim())
    .filter(Boolean)
    .join('. '),
  getLanguage: () => lang,
  getRate: () => $('speechRate')?.value || '1',
  translate: t,
  setFeedback: message => {
    const feedback = $('voiceFeedback');
    if (feedback) feedback.textContent = message;
  },
  setStopEnabled: enabled => {
    const stopButton = $('stopButton');
    if (stopButton) stopButton.disabled = !enabled;
  },
  notify
});

function speakPreview(){
  speech.speak();
}

function stopSpeech(){
  speech.stop();
}
function resetAll(){
  textScale = 100; mode = 'standard'; palette = 'default'; cvdMode = 'none'; profiles.markCustom();
  applyTextScale(); applyMode(); applyPalette(); applyColorVisionPreview(); saveSettings(); stopSpeech(); notify(t('toastText'));
}
$('increaseText').addEventListener('click',()=>{textScale=Math.min(135,textScale+5);profiles.markCustom();applyTextScale();saveSettings();notify();});
$('decreaseText').addEventListener('click',()=>{textScale=Math.max(85,textScale-5);profiles.markCustom();applyTextScale();saveSettings();notify();});
$('resetText').addEventListener('click',()=>{textScale=100;profiles.markCustom();applyTextScale();saveSettings();notify();});
$('readButton').addEventListener('click',speakPreview);
$('stopButton').addEventListener('click',stopSpeech);
$('speechRate').addEventListener('change',()=>{saveSettings();if(speech.isSpeaking())speakPreview();});
document.querySelectorAll('.mode-option').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.mode;profiles.markCustom();applyMode();saveSettings();notify();}));
document.querySelectorAll('.palette-option').forEach(btn=>btn.addEventListener('click',()=>{palette=btn.dataset.palette;profiles.markCustom();applyPalette();saveSettings();notify();}));
$('cvdMode').addEventListener('change',()=>{cvdMode=$('cvdMode').value;profiles.markCustom();applyColorVisionPreview();saveSettings();notify(t('cvdTitle'));});
document.querySelectorAll('.lang-btn').forEach(btn=>btn.addEventListener('click',()=>{setLanguage(btn.dataset.lang);saveSettings();}));
$('helpButton').addEventListener('click',()=>notify(t('helpMessage')));
// Use a deliberate three-modifier chord to avoid common browser/OS Alt shortcuts.
// Keyboard shortcuts are ignored while the user is typing into an editable control.
function handleDashboardShortcut(event){
  const hasRequiredModifiers = event.ctrlKey && event.altKey && event.shiftKey && !event.metaKey;
  if(!hasRequiredModifiers) return;

  const target = event.target;
  const isEditing = target instanceof HTMLElement && (
    target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
  );
  if(isEditing) return;

  switch(event.code){
    case 'KeyM':
      event.preventDefault();
      if(speech.isSpeaking()) stopSpeech();
      else speakPreview();
      notify();
      break;
    case 'KeyH':
      event.preventDefault();
      mode = mode === 'contrast' ? 'standard' : 'contrast';
      profiles.markCustom();
      applyMode();
      saveSettings();
      notify();
      break;
    case 'KeyO':
      event.preventDefault();
      resetAll();
      break;
    default:
      break;
  }
}
// Capture the event early so page-level handlers do not swallow the dashboard shortcut.
window.addEventListener('keydown', handleDashboardShortcut, true);

// Restore the last saved preferences before rendering the initial dashboard state.
const restoredSettings = readSavedSettings();
lang = restoredSettings.lang;
textScale = restoredSettings.textScale;
mode = restoredSettings.mode;
palette = restoredSettings.palette;
cvdMode = restoredSettings.cvdMode;
activeProfile = restoredSettings.activeProfile;
$('speechRate').value = restoredSettings.speechRate;
setLanguage(lang);
applyTextScale();
applyMode();
applyPalette();
applyColorVisionPreview();
profiles.updateButtons();
updateSavedStatus(restoredSettings.hasSaved ? 'restored' : (restoredSettings.storageUnavailable ? 'error' : 'saved'));

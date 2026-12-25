/**
 * Runs before paint (injected in <head>) to set the correct theme class with
 * zero flash of the wrong theme. Reads the saved preference, falls back to the
 * OS setting, and mirrors the result onto `color-scheme` so native UI matches.
 */
export const THEME_STORAGE_KEY = "studydex-theme";

export const themeScript = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var m=s||'system';var d=m==='dark'||(m!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var el=document.documentElement;el.classList.toggle('dark',d);el.style.colorScheme=d?'dark':'light';el.setAttribute('data-theme',d?'dark':'light');}catch(e){}})();`;

// Activates the palette before the first frame, otherwise the page is drawn without a palette for a moment after a
// reload. It is loaded as blocking script from the head of "index.html" and therefore runs before the application.
// It duplicates the logic of "src/theme/theme-mode.ts" on purpose, because it has to run before the application is
// loaded. A change of the storage-key or of the attribute must be done in both files.
(function applyThemeMode() {
  var themeMode = localStorage.getItem('theme');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var isDark = themeMode === 'dark' || (themeMode !== 'light' && prefersDark);
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
})();

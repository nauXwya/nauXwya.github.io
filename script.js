(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const avatarEl = document.querySelector('.avatar');
  if (avatarEl) {
    avatarEl.addEventListener('error', function () {
      if (avatarEl.dataset.fallbackApplied) return;
      avatarEl.dataset.fallbackApplied = 'true';
      avatarEl.src = 'https://github.com/nauXwya.png';
    });
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (_) {}
  }

  function toggleTheme() {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(current === 'dark' ? 'light' : 'dark');
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }

  document.addEventListener('keydown', function (event) {
    if (
      event.key.toLowerCase() === 't' &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
    ) {
      toggleTheme();
    }
  });
})();

(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const avatarEl = document.querySelector('.avatar');
  const iconEl = document.querySelector('link[rel="icon"]');

  if (avatarEl) {
    avatarEl.addEventListener('error', function () {
      if (avatarEl.dataset.fallbackApplied) return;
      avatarEl.dataset.fallbackApplied = 'true';
      avatarEl.src = 'https://github.com/nauXwya.png';
    });
  }

  fetch('https://unavatar.io/x/nauXwyd?json')
    .then(function (res) {
      return res.ok ? res.json() : null;
    })
    .then(function (data) {
      if (!data || typeof data.url !== 'string') return;
      if (!data.url.startsWith('https://pbs.twimg.com/')) return;
      if (avatarEl && avatarEl.src !== data.url) {
        avatarEl.dataset.fallbackApplied = '';
        avatarEl.src = data.url;
      }
      if (iconEl && iconEl.href !== data.url) {
        iconEl.href = data.url;
      }
    })
    .catch(function () {});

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

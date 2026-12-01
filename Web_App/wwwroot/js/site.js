// Подсветка активного пункта меню по текущему URL.
(function () {
  const normalize = (value) => value.replace(/\/+$/, '').toLowerCase();
  const current = normalize(window.location.pathname);

  document.querySelectorAll('.navbar .nav-link[href]').forEach((link) => {
    try {
      const href = normalize(new URL(link.href, window.location.origin).pathname);
      if (href === current) link.classList.add('active');
    } catch {
      /* ignore malformed href */
    }
  });
})();

// Автоматическое скрытие уведомлений через 6 секунд.
document.querySelectorAll('.alert-dismissible').forEach((element) => {
  if (typeof bootstrap === 'undefined') return;
  setTimeout(() => bootstrap.Alert.getOrCreateInstance(element).close(), 6000);
});

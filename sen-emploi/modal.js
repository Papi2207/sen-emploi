/* Modal « Inscription SENEMPLOI 2024 » — s'ouvre depuis tous les boutons « S'inscrire » */
(function () {
  var modal = document.getElementById('registerModal');
  if (!modal) return;
  var form = document.getElementById('registerForm');
  var loading = document.getElementById('registerLoading');
  var ok = document.getElementById('registerOk');
  var lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    ok.classList.add('hidden'); loading.classList.add('hidden');
    modal.classList.remove('hidden'); modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    var first = form.querySelector('input'); if (first) first.focus();
  }
  function close() {
    modal.classList.add('hidden'); modal.classList.remove('flex');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('[data-register]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var mobile = document.getElementById('mobileMenu');     // referme le menu mobile (pages secondaires)
      if (mobile) mobile.classList.add('hidden');
      open();
    });
  });
  document.getElementById('registerClose').addEventListener('click', close);
  document.getElementById('registerCancel').addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });   // clic sur le fond
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.classList.contains('hidden')) close(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ok.classList.add('hidden'); loading.classList.remove('hidden');
    // DÉMO : à remplacer par un vrai envoi (fetch vers ton backend, Formspree, etc.)
    setTimeout(function () {
      loading.classList.add('hidden'); ok.classList.remove('hidden'); form.reset();
    }, 900);
  });
})();

(function () {
  'use strict';

  // Nachrichten des Formulars, beschrieben in
  // https://github.com/PauseAI/pauseai-website/blob/main/docs/ONBOARDING_EMBED.md
  var formular = document.getElementById('anmeldeformular');
  if (!formular) return;

  // Das Formular kann unsere Seite nicht selbst nach oben scrollen. Ohne das hier stünde man
  // nach dem Absenden mitten in der nächsten Ansicht.
  function zumAnfang() {
    if (formular.getBoundingClientRect().top < 0) formular.scrollIntoView();
  }

  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://pauseai.info' || e.source !== formular.contentWindow) return;
    var d = e.data;
    if (!d) return;
    if (d.type === 'pauseai-embed-resize' && Number.isFinite(d.height) && d.height > 0) {
      // Nach dem langen Freiwilligenformular kommt keine eigene Nachricht, die Höhe fällt aber auf
      // weniger als die Hälfte. Dann folgt „Schau in dein Postfach“, das niemand übersehen soll.
      var fertig = d.height < formular.offsetHeight / 2;
      formular.style.height = d.height + 'px';
      if (fertig) zumAnfang();
    }
    if (d.event === 'onboarding_signup_complete') zumAnfang();
  });
})();

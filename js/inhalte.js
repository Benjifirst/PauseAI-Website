/* ============================================================
   HIER PFLEGEN: Links, Kontakt und Termine
   Für neue Termine nur diese Datei ändern.
   ============================================================ */

window.PAUSEAI_AT = {

  // Anmeldung zum wöchentlichen Online-Call (Luma → Google Meet).
  // Muss auf eine Seite mit allen Terminen zeigen, nicht auf ein einzelnes Event:
  // der Luma-Kalender von PauseAI Austria.
  // Leer lassen = Knopf führt zum Kontaktbereich.
  callLink: 'https://luma.com/pauseAI_austria',

  // WhatsApp-Gruppe von PauseAI Österreich. Leer = wird ausgeblendet.
  whatsapp: 'https://chat.whatsapp.com/JxvFMVZ1MMQ5mFDlwAmSYH',

  // Kontakt-E-Mail (offizielle PauseAI-Adresse). Leer = wird ausgeblendet.
  email: 'austria@pauseai.info',

  // Der regelmäßige Online-Call
  wochenCall: {
    wochentag: 4,          // 0 = Sonntag, 4 = Donnerstag
    beginn: '19:00',       // Wiener Zeit
    dauerMinuten: 60,
    // Donnerstage ohne Call (JJJJ-MM-TT). Die Seite springt dann zum nächsten Termin.
    ausfaelle: ['2026-12-24', '2026-12-31'],
    // Donnerstage mit anderer Uhrzeit (JJJJ-MM-TT: 'HH:MM'). Vergangene Einträge stören nicht.
    andereZeit: { '2026-11-26': '18:30' }
  },

  // Einzelne Termine. Vergangene werden automatisch ausgeblendet.
  // Format:
  // {
  //   datum: '2026-12-03',          // JJJJ-MM-TT
  //   bis: '2026-12-04',            // optional: letzter Tag bei mehrtägigen Terminen
  //   beginn: '18:30',
  //   ende: '20:00',                // optional: Endzeit
  //   titel: 'Vortragsabend: Was ist KI-Risiko?',
  //   etikett: 'Demonstrationsteilnahme', // optional: Etikett beim Titel (sonst „Als Nächstes“ beim ersten Termin)
  //   untertitel: 'Ein Einstieg für alle, die neugierig sind.',
  //   ort: 'Wien, Ort folgt',
  //   ortOffen: true,               // optional: Ort steht noch nicht fest (wird dezent markiert)
  //   link: '',                     // optional: Anmeldung oder Details
  //   en: {                         // optional: englische Fassung für die Seite /en/.
  //     titel: 'Talk: What is AI risk?',   // Was hier fehlt, steht dort auf Deutsch.
  //     untertitel: 'An introduction for anyone who is curious.',
  //     etikett: 'Demonstration'
  //   }
  // },
  termine: [
    {
      datum: '2026-12-16',
      beginn: '07:00',
      ende: '08:59',
      titel: 'Bei der Demonstration vor dem Tiroler Landhaus',
      etikett: 'Demonstrationsteilnahme',
      untertitel: 'Ein paar von uns sind Teil der Demo vor dem Landhaus und verteilen Flyer.',
      ort: 'Tiroler Landhaus, Eduard-Wallnöfer-Platz 3, 6020 Innsbruck',
      link: '',
      en: {
        titel: 'At the demonstration outside the Tyrolean state parliament',
        etikett: 'Demonstration',
        untertitel: 'Some of us are joining the demonstration and handing out flyers.'
      }
    },
    {
      datum: '2026-12-01',
      beginn: '18:00',
      titel: 'Live-Treffen PauseAI',
      untertitel: 'Zum Kennenlernen und Austauschen.',
      ort: 'Café Eiles, Josefstädter Straße 2, 1080 Wien',
      link: '',
      en: {
        titel: 'PauseAI in-person meetup',
        untertitel: 'A chance to meet and exchange ideas.',
        ort: 'Café Eiles, Josefstädter Straße 2, 1080 Vienna'
      }
    }
  ]
};

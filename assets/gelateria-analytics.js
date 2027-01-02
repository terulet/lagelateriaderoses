(() => {
  'use strict';
  const id = 'G-NLHBEPV5KH';
  if (!/^G-[A-Z0-9]{6,}$/.test(id || '')) return;
  if (new URLSearchParams(location.search).has('boab_qa')) return;

  const key = 'gelateria_analytics_consent';
  const words = {
    es: ['Medición de visitas', 'Si aceptas Google Analytics, mediremos visitas y clics en Cómo llegar, teléfono y WhatsApp.', 'Aceptar analítica', 'Rechazar analítica', 'Preferencias de analítica', 'Cookies y datos', 'Google Analytics usa _ga y _ga_* para medir el uso del sitio. Pueden durar hasta dos años. Guardamos tu elección hasta doce meses y puedes cambiarla aquí en cualquier momento. Aparte y sin cookies, contamos cuántas veces se pulsa WhatsApp, teléfono o correo, sin guardar direcciones IP ni datos personales.', 'Cómo usa Google los datos'],
    ca: ['Mesura de visites', 'Si acceptes Google Analytics, mesurarem les visites i els clics a Com arribar, telèfon i WhatsApp.', 'Acceptar l’analítica', 'Rebutjar l’analítica', 'Preferències d’analítica', 'Galetes i dades', 'Google Analytics fa servir _ga i _ga_* per mesurar l’ús del web. Poden durar fins a dos anys. Desem la teva tria fins a dotze mesos i la pots canviar aquí en qualsevol moment. A part i sense galetes, comptem quantes vegades es prem WhatsApp, telèfon o correu, sense desar adreces IP ni dades personals.', 'Com utilitza Google les dades'],
    en: ['Visit measurement', 'If you accept Google Analytics, we measure visits and clicks on directions, phone and WhatsApp.', 'Accept analytics', 'Reject analytics', 'Analytics preferences', 'Cookies and data', 'Google Analytics uses _ga and _ga_* to measure website usage. They can last up to two years. We store your choice for up to twelve months and you can change it here at any time. Separately and without cookies, we count how many times WhatsApp, phone or email is tapped, without storing IP addresses or personal data.', 'How Google uses data'],
    fr: ['Mesure des visites', 'Si vous acceptez Google Analytics, nous mesurons les visites et les clics sur Itinéraire, téléphone et WhatsApp.', 'Accepter la mesure', 'Refuser la mesure', 'Préférences de mesure', 'Cookies et données', 'Google Analytics utilise _ga et _ga_* pour mesurer l’usage du site. Ces cookies peuvent durer jusqu’à deux ans. Votre choix est mémorisé jusqu’à douze mois et vous pouvez le modifier ici à tout moment. À part et sans cookies, nous comptons le nombre de clics sur WhatsApp, téléphone ou e-mail, sans conserver d’adresse IP ni de données personnelles.', 'Utilisation des données par Google'],
    de: ['Besuchsmessung', 'Wenn Sie Google Analytics akzeptieren, messen wir Besuche und Klicks auf Wegbeschreibung, Telefon und WhatsApp.', 'Analyse akzeptieren', 'Analyse ablehnen', 'Analyse-Einstellungen', 'Cookies und Daten', 'Google Analytics misst die Websitenutzung mit _ga und _ga_*. Diese Cookies können bis zu zwei Jahre bestehen. Ihre Auswahl wird bis zu zwölf Monate gespeichert und kann hier jederzeit geändert werden. Unabhängig davon zählen wir ohne Cookies, wie oft WhatsApp, Telefon oder E-Mail angeklickt wird, ohne IP-Adressen oder personenbezogene Daten zu speichern.', 'So verwendet Google Daten'],
    nl: ['Bezoekmeting', 'Als je Google Analytics accepteert, meten we bezoeken en klikken op Route, telefoon en WhatsApp.', 'Analyse accepteren', 'Analyse weigeren', 'Analysevoorkeuren', 'Cookies en gegevens', 'Google Analytics gebruikt _ga en _ga_* om websitegebruik te meten. Deze cookies kunnen tot twee jaar meegaan. We bewaren je keuze maximaal twaalf maanden en je kunt die hier altijd wijzigen. Daarnaast tellen we zonder cookies hoe vaak op WhatsApp, telefoon of e-mail wordt geklikt, zonder IP-adressen of persoonsgegevens op te slaan.', 'Hoe Google gegevens gebruikt']
  };
  const [title, description, accept, reject, preferences, policy, explanation, more] =
    words[document.documentElement.lang.split('-')[0]] || words.es;
  const consentDuration = 365 * 24 * 60 * 60 * 1000;
  let loaded = false;
  let choice;
  let pageLocation;
  let referringOrigin;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved?.id === id && Number.isFinite(saved.expires) && saved.expires > Date.now()) {
      choice = saved.choice;
    } else if (saved) {
      localStorage.removeItem(key);
      removeAnalyticsCookies();
    }
  } catch { return; }

  function analytics() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const source = new URL(location.href);
    const page = new URL(source.origin);
    page.pathname = source.pathname;
    for (const name of ['utm_source', 'utm_medium', 'utm_campaign']) {
      const value = source.searchParams.get(name);
      if (value && /^[A-Za-z0-9_.-]{1,60}$/.test(value)) page.searchParams.set(name, value);
    }
    const referringPage = document.referrer && new URL(document.referrer);
    const referrer = referringPage && ['https:', 'http:'].includes(referringPage.protocol)
      ? referringPage.origin + '/' : '';
    pageLocation = page.href;
    referringOrigin = referrer;
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      send_page_view: false, page_location: page.href, page_referrer: referrer,
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    window.gtag('event', 'page_view', { page_location: page.href, page_referrer: referrer });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.append(tag);
  }

  document.addEventListener('click', event => {
    if (!loaded || choice !== 'accepted' || !(event.target instanceof Element)) return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    const destination = new URL(link.href);
    let name;
    if (destination.protocol === 'tel:') name = 'phone_click';
    else if (['wa.me', 'api.whatsapp.com'].includes(destination.hostname)) name = 'whatsapp_click';
    else if (destination.hostname === 'www.google.com'
             && (destination.pathname === '/maps' || destination.pathname.startsWith('/maps/'))) name = 'directions_click';
    if (name) window.gtag('event', name, {page_location: pageLocation, page_referrer: referringOrigin});
  }, true);

  function removeAnalyticsCookies() {
    for (const name of document.cookie.split(';').map(part => part.split('=')[0].trim())) {
      if (name !== '_ga' && !name.startsWith('_ga_')) continue;
      document.cookie = name + '=; Path=/; Max-Age=0';
      document.cookie = name + '=; Path=/; Max-Age=0; Domain=' + location.hostname.replace(/^www\./, '');
    }
  }

  function button(label, action) {
    const node = document.createElement('button');
    node.type = 'button';
    node.textContent = label;
    node.addEventListener('click', action);
    return node;
  }

  const banner = document.createElement('section');
  banner.className = 'gelateria-analytics-banner';
  banner.setAttribute('aria-label', title);
  banner.hidden = true;
  const heading = document.createElement('strong');
  heading.textContent = title;
  const note = document.createElement('p');
  note.textContent = description;
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = policy;
  const information = document.createElement('p');
  const link = document.createElement('a');
  link.href = 'https://policies.google.com/technologies/partner-sites?hl='
    + encodeURIComponent(document.documentElement.lang.split('-')[0]);
  link.textContent = more;
  information.append(explanation + ' ', link);
  details.append(summary, information);
  function save(value) {
    try {
      localStorage.setItem(key, JSON.stringify({ choice: value, id, expires: Date.now() + consentDuration }));
    } catch { return; }
    choice = value;
    banner.hidden = true;
    settings.focus({ preventScroll: true });
    if (value === 'accepted') analytics();
    else {
      window['ga-disable-' + id] = true;
      removeAnalyticsCookies();
      if (loaded) location.reload();
    }
  }
  const controls = document.createElement('div');
  controls.append(button(accept, () => save('accepted')), button(reject, () => save('rejected')));
  banner.append(heading, note, details, controls);
  document.body.append(banner);
  const settings = button(preferences, () => { banner.hidden = false; controls.querySelector('button').focus(); });
  settings.className = 'gelateria-analytics-settings';
  (document.querySelector('footer') || document.body).append(settings);
  if (choice === 'accepted') analytics();
  else if (choice !== 'rejected') banner.hidden = false;
})();

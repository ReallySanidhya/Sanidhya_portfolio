(() => {
  if (location.hostname !== 'sanidhya-portfolio-chi.vercel.app') return;
  const id = 'G-L8DM3KFG2X';
  const key = 'portfolio-analytics-v1';
  const notice = document.querySelector('#analyticsNotice');
  const settings = document.querySelector('#analyticsSettings');
  let enabled = false;

  function enable() {
    if (enabled) return;
    enabled = true;
    window["ga-disable-" + id] = false;
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    // Omit URL fragments and arbitrary query strings from reports.
    const page = new URL(location.origin + location.pathname);
    const query = new URLSearchParams(location.search);
    for (const name of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']) {
      const value = query.get(name);
      if (value && /^[a-z0-9 _-]{1,80}$/i.test(value)) page.searchParams.set(name, value);
    }
    gtag('config', id, {
      page_location: page.href,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: 90 * 86400
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }

  function choose(value) {
    try { localStorage.setItem(key, value); } catch {}
    notice.hidden = true;
    if (value === 'allow') return enable();
    if (!enabled) return;
    enabled = false;
    window['ga-disable-' + id] = true;
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      for (const domain of ['', '; Domain=' + location.hostname]) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
  }
  settings.hidden = false;
  settings.onclick = () => {
    notice.hidden = !notice.hidden;
    if (!notice.hidden) notice.querySelector('button').focus();
  };
  notice.querySelectorAll('button').forEach(b => b.onclick = () => choose(b.value));
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  if (choice === 'allow') enable();
  else if (!choice && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1') notice.hidden = false;

  function track(event) {
    if (!enabled || (event.type === 'auxclick' && event.button !== 1)) return;
    const el = event.target.closest('a, button');
    if (!el) return;
    const project = el.closest('article')?.querySelector('.project b').textContent;
    const send = name => window.gtag('event', name, project ? {project_name: project} : {});
    if (el.matches('.project') && el.getAttribute('aria-expanded') === 'true') send('project_open');
    else if (el.matches('#resumeLink')) send('resume_view');
    else if (el.matches('#resume a[download]')) send('resume_download');
    else if (el.matches('#resume a')) send('resume_pdf_open');
    else if (el.hostname === 'www.linkedin.com') send('linkedin_click');
    else if (el.hostname === 'github.com') send('github_click');
    else if (el.hostname === 'www.youtube.com') send('video_resume_click');
    else if (project && el.matches('.actions a, #show')) send('demo_click');
  }
  document.addEventListener('click', track);
  document.addEventListener('auxclick', track);
})();

// Page templates. Plain functions that return HTML strings; no dependencies.
import { site, home, work, tools, toolsPage } from './content.mjs';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

/* ── Icons: lucide, one size and stroke, coloured by their text ── */

const ICONS = {
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  menu: '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  circle: '<circle cx="12" cy="12" r="9"/>',
  'circle-dot': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
  sword: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
  flask: '<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.6a1 1 0 0 0 .9 1.4h12.8a1 1 0 0 0 .9-1.4L14.2 10.4a2 2 0 0 1-.2-.9V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/>',
};

const icon = (name, cls = '') =>
  `<svg class="icon${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const mark = `<svg class="brand-mark" viewBox="0 0 20 20" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M2 16.5h16" stroke="#1f1b16" stroke-width="1.5"/><path d="M4.5 16v-4M8.5 16v-4M16.5 16v-4" stroke="#1f1b16" stroke-width="1.5"/><path d="M12.5 16V5" stroke="#8a6410" stroke-width="2"/></svg>`;

/* ── Fig. 1: client and server timelines for lag compensation ── */

function lagFigure({ compact = false } = {}) {
  const W = compact ? 340 : 560;
  const H = compact ? 268 : 336;
  const x0 = compact ? 68 : 84;
  const x1 = W - 4;
  const step = compact ? 12 : 18;
  const yA = compact ? 44 : 52;
  const yB = compact ? 188 : 252;
  const xFire = x0 + step * (compact ? 3 : 4);
  const xSrv = xFire + step * 9;
  const xHit = xSrv + step * 9;
  const midY = (yA + yB) / 2;

  const ticks = (y) => {
    let out = '';
    for (let i = 0, x = x0; x <= x1; i += 1, x += step) {
      const major = i % 5 === 0;
      out += `<path class="lag-tick${major ? ' lag-tick--major' : ''}" d="M${x} ${y}v${major ? 8 : 4}"/>`;
    }
    return out;
  };
  const d = (ms) => `style="--d:${ms}ms"`;

  return `<svg class="lag ${compact ? 'lag--compact' : 'lag--full'}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two timelines, shooter and server. The shooter fires at tick 1042. The input reaches the server 150 milliseconds later, at tick 1051. The server rewinds nine ticks, checks the hit at tick 1042, and sends back a confirmed hit.">
  ${ticks(yA)}${ticks(yB)}
  <path class="lag-lane" d="M${x0} ${yA}H${x1}"/>
  <path class="lag-lane" d="M${x0} ${yB}H${x1}"/>
  <text class="lag-lane-label" x="0" y="${yA + 4}">Shooter</text>
  <text class="lag-lane-label" x="0" y="${yB + 4}">Server</text>

  <circle class="lag-dot pop" ${d(200)} cx="${xFire}" cy="${yA}" r="4"/>
  <text class="pop" ${d(200)} x="${xFire}" y="${yA - 18}" text-anchor="middle">${compact ? 'Fire' : 'Fire · tick 1042'}</text>

  <path class="lag-wire draw" ${d(350)} pathLength="1" d="M${xFire} ${yA}L${xSrv} ${yB}"/>
  <text class="pop" ${d(700)} x="${(xFire + xSrv) / 2 - 12}" y="${midY + 4}" text-anchor="end">${compact ? '150 ms' : 'input · 150 ms'}</text>

  <rect class="lag-window pop" ${d(1250)} x="${xFire}" y="${yB - 9}" width="${xSrv - xFire}" height="18"/>
  <rect class="lag-ring pop" ${d(1250)} x="${xFire - 4}" y="${yB - 4}" width="8" height="8"/>
  <path class="lag-rewind pop" ${d(1250)} d="M${xSrv} ${yB + 8}C${xSrv - 24} ${yB + 56} ${xFire + 24} ${yB + 56} ${xFire} ${yB + 10}"/>
  <path class="lag-arrow pop" ${d(1250)} d="M${xFire} ${yB + 18}V${yB + 10}l6.6 4.5"/>
  <text class="pop" ${d(1350)} x="${(xFire + xSrv) / 2}" y="${yB + 68}" text-anchor="middle">${compact ? 'rewind 9 ticks' : 'rewind 9 ticks, check the hit'}</text>

  <circle class="lag-ring pop" ${d(1000)} cx="${xSrv}" cy="${yB}" r="4.5"/>
  ${compact ? '' : `<text class="pop" ${d(1050)} x="${xSrv + 14}" y="${yB + 26}">tick 1051</text>`}

  <path class="lag-wire lag-wire--back draw" ${d(1700)} pathLength="1" d="M${xSrv} ${yB}L${xHit} ${yA}"/>
  <text class="pop" ${d(2000)} x="${(xSrv + xHit) / 2 + 12}" y="${midY + 4}">result</text>
  <circle class="lag-hit pop" ${d(2350)} cx="${xHit}" cy="${yA}" r="5.5"/>
  <text class="lag-strong pop" ${d(2400)} x="${compact ? x1 : xHit}" y="${yA - 18}" text-anchor="${compact ? 'end' : 'middle'}">Hit confirmed</text>
</svg>`;
}

/* ── Tool schematics: small drawings of what each package handles ── */

function schematic(kind) {
  if (kind === 'inventory') {
    const slots = [
      ['sword'], ['shield'], ['flask', '12'], ['gem', '3', true], [],
      ['key'], ['coins', '240'], [], [], [],
      [], [], [], [], [],
    ];
    return `<div class="inv">
      <div class="inv-grid">${slots
        .map(([name, count, pick]) =>
          `<span class="inv-slot${pick ? ' inv-slot--pick' : ''}">${name ? icon(name) : ''}${count ? `<i>${count}</i>` : ''}</span>`)
        .join('')}</div>
      <div class="inv-weight"><span>Weight</span><span></span><span>18.4 / 40.0</span></div>
    </div>`;
  }
  if (kind === 'map') {
    let grid = '';
    for (let x = 0; x <= 264; x += 24) grid += `<path class="map-grid" d="M${x} 0V168"/>`;
    for (let y = 0; y <= 168; y += 24) grid += `<path class="map-grid" d="M0 ${y}H264"/>`;
    return `<svg class="map" viewBox="0 0 264 168">
      ${grid}
      <rect class="map-b" x="26" y="26" width="44" height="44" rx="4"/>
      <rect class="map-b2" x="98" y="2" width="20" height="44" rx="4"/>
      <rect class="map-lot" x="26" y="122" width="44" height="20" rx="4"/>
      <rect class="map-b2" x="98" y="122" width="44" height="20" rx="4"/>
      <rect class="map-b" x="170" y="50" width="20" height="20" rx="4"/>
      <rect class="map-locked" x="194" y="98" width="68" height="68" rx="4"/>
      <text x="228" y="136" text-anchor="middle">locked</text>
      <path class="map-road" d="M12 96H156V24H228"/>
      <circle class="map-hub" cx="12" cy="96" r="6"/>
      <circle class="map-hub" cx="228" cy="24" r="6"/>
      <rect class="map-car" x="106" y="90" width="18" height="12" rx="3"/>
    </svg>`;
  }
  return `<div class="queue">
    <div class="queue-head"><span>Multi-build</span><span>1 of 3 done</span></div>
    <ul>
      <li>${icon('check')}<span>GooglePlayAAB</span><span>4m 12s</span></li>
      <li class="is-now">${icon('circle-dot')}<span>AppStore</span><span>building</span></li>
      <li class="is-wait">${icon('circle')}<span>Addressables to S3</span><span>queued</span></li>
    </ul>
  </div>`;
}

/* ── Shared chrome ── */

function layout({ title, description, path, root, current = '', isHome = false, body, contact, jsonLd }) {
  const homeHref = isHome ? '#top' : `${root}index.html`;
  const anchor = (id) => (isHome ? `#${id}` : `${root}index.html#${id}`);
  const canonical = `${site.url}/${path === 'index.html' ? '' : path.replace(/index\.html$/, '')}`;
  const navLink = (label, href, key) =>
    `<a class="nav-link" href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`;
  const c = contact || home.contact;
  const ext = (label, href) =>
    `<a href="${href}" target="_blank" rel="noopener noreferrer"><span>${label}</span>${icon('arrow-up-right')}</a>`;

  return `<!doctype html>
<!-- Generated by _src/build.mjs. Edit _src/content.mjs or _src/templates.mjs, then run: node _src/build.mjs -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/${site.portrait}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#f7f4ee">
<link rel="icon" type="image/svg+xml" href="${root}assets/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Serif:wght@400&display=swap">
<link rel="stylesheet" href="${root}assets/site.css">
<script src="${root}assets/site.js" defer></script>${jsonLd ? `\n<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${homeHref}">${mark}<span>${site.name}</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon('menu', 'icon-open')}${icon('x', 'icon-close')}</button>
    <nav class="nav" id="site-nav" aria-label="Main">
      ${navLink('Work', anchor('work'), 'work')}
      ${navLink('Services', anchor('services'), 'services')}
      ${navLink('Tools', `${root}tools/index.html`, 'tools')}
      ${navLink('About', anchor('about'), 'about')}
      <a class="btn btn-primary btn-sm" href="#contact">Contact</a>
    </nav>
  </div>
</header>
<div class="scrim" aria-hidden="true"></div>

<main id="main">
${body}
</main>

<section class="contact" id="contact" aria-labelledby="contact-title">
  <div class="wrap">
    <div class="split">
      <div class="a">
        <h2 id="contact-title">${c.heading}</h2>
        <p class="contact-text">${c.text}</p>
      </div>
      <div class="b">
        <p class="contact-mail">${site.email}</p>
        <div class="contact-actions">
          <a class="btn btn-primary" href="mailto:${site.email}">${icon('mail')}Email me</a>
          <button class="btn btn-secondary" type="button" data-copy="${site.email}">${icon('copy', 'icon-idle')}${icon('check', 'icon-done')}<span data-label aria-live="polite">Copy address</span></button>
        </div>
        <div class="contact-links">
          ${ext('LinkedIn', site.links.linkedin)}
          ${ext('GitHub', site.links.github)}
          ${ext('YouTube', site.links.youtube)}
          ${ext('CV (PDF)', site.links.cv)}
        </div>
      </div>
    </div>
    <footer class="site-footer">
      <div class="ruler ruler--on-ink" aria-hidden="true"></div>
      <div class="foot-row">
        <span>© ${site.year} ${site.name}</span>
        <nav class="foot-nav" aria-label="Footer">
          <a href="${anchor('work')}">Work</a>
          <a href="${anchor('services')}">Services</a>
          <a href="${root}tools/index.html">Tools</a>
          <a href="${anchor('about')}">About</a>
          <a href="${site.links.docs}">Docs</a>
          <a href="${site.links.assetStore}" target="_blank" rel="noopener noreferrer">Asset Store</a>
        </nav>
      </div>
    </footer>
  </div>
</section>
</body>
</html>
`;
}

const secHead = (heading, note, id) => `<header class="sec-head">
      <div class="ruler" aria-hidden="true"></div>
      <div class="sec-head-row">
        <h2 id="${id}-title">${heading}</h2>
        ${note ? `<p class="sec-note">${note}</p>` : ''}
      </div>
    </header>`;

const figs = (items) =>
  `<dl class="figs">${items.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;

const extBtn = (label, href, cls = 'btn-secondary') =>
  `<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow-up-right')}</a>`;

/* ── Home ── */

// A site-relative image address gets the page's root in front; a full URL is left alone
const imgSrc = (root, src) => (/^https?:\/\//.test(src) ? src : `${root}${src}`);
const stillSize = (s) => `width="${s.w || 1280}" height="${s.h || 720}"`;

function workCard(w, root) {
  const c = w.card;
  const cls = { lead: ' card--lead', wide: ' card--wide', narrow: ' card--narrow', text: ' card--wide card--text' }[c.layout] || '';
  const media = w.still
    ? `<div class="card-media"><img${w.still.crop === 'right' ? ' class="crop-right"' : ''} src="${imgSrc(root, w.still.src)}" alt="${esc(w.still.alt)}" ${stillSize(w.still)} loading="lazy" decoding="async"></div>`
    : '';
  return `<article class="card${cls}" data-reveal>
        ${media}
        <div class="card-body">
          <p class="meta">${c.meta}</p>
          <h3 class="card-title"><a href="${root}work/${w.slug}.html">${w.title}</a></h3>
          <p class="card-desc">${c.text}</p>
          ${c.figures ? figs(c.figures) : ''}
          <p class="card-foot"><span class="more">Read the case study${icon('arrow-right')}</span></p>
        </div>
      </article>`;
}

function toolCard(t, root) {
  return `<article class="card" data-reveal>
        <div class="schem" aria-hidden="true">${schematic(t.schematic)}</div>
        <div class="card-body">
          <p class="meta tool-status${t.status.live ? ' tool-status--live' : ''}">${t.status.label}</p>
          <h3 class="card-title"><a href="${root}tools/${t.slug}.html">${t.name}</a></h3>
          <p class="card-desc">${t.short}</p>
          <p class="card-foot tool-links">
            ${t.store ? `<a class="link" href="${t.store}" target="_blank" rel="noopener noreferrer">Asset Store</a>` : ''}
            <a class="link" href="${t.docs}">Documentation</a>
          </p>
        </div>
      </article>`;
}

export function homePage() {
  const root = '';
  const h = home;

  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-copy">
        <h1 id="hero-title">${h.hero.heading}</h1>
        <p class="lede">${h.hero.lede}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#contact">${h.hero.primary}</a>
          <a class="btn btn-secondary" href="#work">${h.hero.secondary}</a>
        </div>
      </div>
      <figure class="fig hero-fig">
        ${lagFigure()}
        ${lagFigure({ compact: true })}
        <figcaption>${h.hero.figure}</figcaption>
      </figure>
    </div>
    <div class="proof">
      <div class="ruler" aria-hidden="true"></div>
      <dl class="proof-row">
        ${h.proof.map((p) => `<div class="proof-cell"><dt>${p.label}</dt><dd class="num">${p.value}</dd><dd class="meta">${p.note}</dd></div>`).join('\n        ')}
      </dl>
    </div>
  </div>
</section>

<section class="section" id="work" aria-labelledby="work-title">
  <div class="wrap">
    ${secHead(h.work.heading, h.work.note, 'work')}
    <div class="work-grid">
      ${work.map((w) => workCard(w, root)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tight" id="services" aria-labelledby="services-title">
  <div class="wrap">
    ${secHead(h.services.heading, h.services.note, 'services')}
    <div>
      ${h.services.items.map((s) => `<div class="svc split" data-reveal>
        <h3 class="a">${s.title}</h3>
        <div class="b">
          <p>${s.text}</p>
          <p class="svc-ex"><a class="more" href="${root}${s.example.href}">${s.example.label}${icon('arrow-right')}</a></p>
        </div>
      </div>`).join('\n      ')}
      <p class="svc-note">${h.services.fulltime} <a class="link" href="${site.links.cv}" target="_blank" rel="noopener noreferrer">Download my CV</a></p>
    </div>
  </div>
</section>

<section class="section section--tight" id="tools" aria-labelledby="tools-title">
  <div class="wrap">
    ${secHead(h.tools.heading, h.tools.note, 'tools')}
    <div class="tool-grid">
      ${tools.map((t) => toolCard(t, root)).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tight" id="about" aria-labelledby="about-title">
  <div class="wrap">
    ${secHead(h.about.heading, '', 'about')}
    <div class="split">
      <div class="a"><div class="portrait"><img src="${root}${site.portrait}" alt="Illustrated portrait of AliReza Khishvand" width="1024" height="1024" loading="lazy" decoding="async"></div></div>
      <div class="b prose">
        ${h.about.paragraphs.map((p) => `<p>${p}</p>`).join('\n        ')}
      </div>
    </div>
    <dl class="stack" data-reveal>
      ${h.about.stack.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>

<section class="section section--tight" id="experience" aria-labelledby="experience-title">
  <div class="wrap">
    ${secHead(h.experience.heading, '', 'experience')}
    <ol>
      ${h.experience.items.map((x) => `<li class="xp" data-reveal>
        <p class="xp-when meta">${x.when}</p>
        <div class="xp-who"><h3>${x.who}</h3><p>${x.role}</p></div>
        <p class="xp-what">${x.what}</p>
      </li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="section section--tight" id="recommendations" aria-labelledby="recommendations-title">
  <div class="wrap">
    ${secHead(h.quotes.heading, '', 'recommendations')}
    <div class="quotes">
      ${h.quotes.items.map((q) => `<figure class="quote" data-reveal>
        <blockquote><p>“${q.text}”</p></blockquote>
        <figcaption><b>${q.name}</b>${q.role}</figcaption>
      </figure>`).join('\n      ')}
    </div>
    <p class="quotes-src"><a class="more" href="${site.links.linkedin}" target="_blank" rel="noopener noreferrer">${h.quotes.source}${icon('arrow-up-right')}</a></p>
  </div>
</section>

<section class="section section--tight" id="videos" aria-labelledby="videos-title">
  <div class="wrap">
    ${secHead(h.videos.heading, h.videos.note, 'videos')}
    <div class="vid-row">
      ${h.videos.items.map((v) => `<a class="vid" href="${v.href}" target="_blank" rel="noopener noreferrer">
        <div class="vid-thumb"><img src="${imgSrc(root, v.img)}" alt="${esc(v.alt)}" width="1280" height="720" loading="lazy" decoding="async"><span class="play-chip">${icon('play')}YouTube</span></div>
        <p class="vid-title">${v.title}</p>
      </a>`).join('\n      ')}
    </div>
    <p class="quotes-src"><a class="more" href="${site.links.youtube}" target="_blank" rel="noopener noreferrer">${h.videos.channel}${icon('arrow-up-right')}</a></p>
  </div>
</section>
`;

  return layout({
    title: h.title,
    description: site.description,
    path: 'index.html',
    root,
    isHome: true,
    body,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.name,
      jobTitle: site.role,
      url: site.url + '/',
      image: `${site.url}/${site.portrait}`,
      sameAs: [site.links.linkedin, site.links.github, site.links.youtube, site.links.assetStore],
    },
  });
}

/* ── Case study ── */

const caseSec = (heading, inner) => `<section class="case-sec">
      <div class="split">
        <h2 class="a">${heading}</h2>
        <div class="b">${inner}</div>
      </div>
    </section>`;

const points = (items) => `<ul class="points">${items.map((p) => `<li>${p}</li>`).join('')}</ul>`;

export function workPage(w, index) {
  const root = '../';
  const prev = work[(index - 1 + work.length) % work.length];
  const next = work[(index + 1) % work.length];

  const video = w.video
    ? `<figure class="fig case-fig">
      <div class="video">
        <button class="video-btn" type="button" data-video="${w.video.id}" data-title="${esc(w.video.caption)}">
          <img${w.still.crop === 'right' ? ' class="crop-right"' : ''} src="${imgSrc(root, w.still.src)}" alt="${esc(w.still.alt)}" ${stillSize(w.still)}>
          <span class="play-chip">${icon('play')}${w.video.label}</span>
        </button>
      </div>
      <figcaption><b>Fig. 1</b> ${w.video.caption}. The video loads from YouTube when you press play.</figcaption>
    </figure>`
    : '';

  const actions = [
    w.video ? extBtn('Watch on YouTube', `https://www.youtube.com/watch?v=${w.video.id}`) : '',
    ...w.links.map((l) => extBtn(l.label, l.href)),
  ].join('');

  const body = `
<article>
  <div class="wrap">
    <header class="page-head">
      <nav class="crumbs meta" aria-label="Breadcrumb"><a href="${root}index.html#work">Work</a><span aria-hidden="true">/</span><span aria-current="page">${w.name}</span></nav>
      <h1 class="page-title">${w.title}</h1>
      <p class="lede">${w.lede}</p>
      <p class="page-meta meta">${w.meta}</p>
      ${actions ? `<div class="page-actions">${actions}</div>` : ''}
    </header>

    <dl class="facts">
      ${w.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n      ')}
    </dl>
    ${video}

    <div class="case-body">
    ${caseSec(w.aboutHeading || 'About the game', `<div class="prose">${w.about.map((p) => `<p>${p}</p>`).join('')}</div>`)}
    ${caseSec('What I built', `${w.builtIntro ? `<div class="prose"><p>${w.builtIntro}</p></div>` : ''}
          <ol class="built">${w.built.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`)}
    ${w.problems ? caseSec('Problems I solved', w.problems.map(([p, s]) => `<div class="prob">
            <div><h3 class="meta">Problem</h3><p>${p}</p></div>
            <div><h3 class="meta">Solution</h3><p>${s}</p></div>
          </div>`).join('')) : ''}
    ${w.learned ? caseSec('What I took from it', points(w.learned)) : ''}
    ${caseSec('Results', `<div class="results">${figs(w.results.figures)}${points(w.results.points)}</div>`)}
    </div>

    <nav class="pager" aria-label="More work">
      <a class="more" href="${prev.slug}.html">${icon('arrow-left')}${prev.name}</a>
      <a class="more" href="${next.slug}.html">${next.name}${icon('arrow-right')}</a>
    </nav>
  </div>
</article>
`;

  return layout({
    title: `${w.title}, a case study by ${site.name}`,
    description: strip(w.lede),
    path: `work/${w.slug}.html`,
    root,
    current: 'work',
    body,
    contact: {
      heading: 'Working on something similar?',
      text: 'I take contract Unity work and multiplayer consulting. Send a few lines about the project and what you need.',
    },
  });
}

/* ── Tools ── */

const toolContact = {
  heading: 'Questions about a package?',
  text: 'For a bug or a feature request, email me your package version and Unity version. For contract work on your own game, the same address works.',
};

export function toolsIndexPage() {
  const root = '../';
  const body = `
<div class="wrap">
  <header class="page-head">
    <nav class="crumbs meta" aria-label="Breadcrumb"><a href="${root}index.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Tools</span></nav>
    <h1 class="page-title">${toolsPage.title}</h1>
    <p class="lede">${toolsPage.lede}</p>
    <div class="page-actions">
      ${extBtn('Publisher page on the Asset Store', site.links.assetStore, 'btn-primary')}
      <a class="btn btn-secondary" href="${site.links.docs}">Read the docs</a>
    </div>
  </header>

  <div class="tool-list">
    ${tools.map((t) => `<article class="card tool-row" data-reveal>
      <div class="schem" aria-hidden="true">${schematic(t.schematic)}</div>
      <div class="card-body">
        <p class="meta tool-status${t.status.live ? ' tool-status--live' : ''}">${t.status.label}</p>
        <h2 class="card-title"><a href="${t.slug}.html">${t.name}</a></h2>
        <p class="card-desc">${t.short}</p>
        <p class="meta">${t.meta}</p>
        <p class="card-foot tool-links">
          ${t.store ? `<a class="link" href="${t.store}" target="_blank" rel="noopener noreferrer">Asset Store</a>` : ''}
          <a class="link" href="${t.docs}">Documentation</a>
        </p>
      </div>
    </article>`).join('\n    ')}
  </div>

  <section class="section" aria-labelledby="support-title">
    ${secHead(toolsPage.support.heading, toolsPage.support.text, 'support')}
    <div class="doc-links">
      <a href="${site.links.docs}"><b>Documentation</b><span>Quick starts, manuals and changelogs for every package</span>${icon('arrow-up-right')}</a>
      <a href="mailto:${site.email}"><b>Support</b><span>${site.email}</span>${icon('arrow-up-right')}</a>
      <a href="${site.links.youtube}" target="_blank" rel="noopener noreferrer"><b>YouTube</b><span>ZeroToGame by AliReza</span>${icon('arrow-up-right')}</a>
    </div>
  </section>
</div>
`;
  return layout({
    title: `ZeroToGame tools for Unity, by ${site.name}`,
    description: strip(toolsPage.lede),
    path: 'tools/index.html',
    root,
    current: 'tools',
    body,
    contact: toolContact,
  });
}

export function toolPage(t, index) {
  const root = '../';
  const prev = tools[(index - 1 + tools.length) % tools.length];
  const next = tools[(index + 1) % tools.length];

  const body = `
<article>
  <div class="wrap">
    <header class="page-head tool-hero">
      <div class="a">
        <nav class="crumbs meta" aria-label="Breadcrumb"><a href="index.html">Tools</a><span aria-hidden="true">/</span><span aria-current="page">${t.name}</span></nav>
        <h1 class="page-title">${t.name}</h1>
        <p class="lede">${t.lede}</p>
        <p class="page-meta meta tool-status${t.status.live ? ' tool-status--live' : ''}">${t.status.label}</p>
        <p class="tool-req meta">${t.meta}</p>
        <div class="page-actions">
          ${t.store ? extBtn('Get it on the Asset Store', t.store, 'btn-primary') : ''}
          <a class="btn ${t.store ? 'btn-secondary' : 'btn-primary'}" href="${t.docs}">Read the docs</a>
        </div>
      </div>
      <div class="b"><div class="schem" aria-hidden="true">${schematic(t.schematic)}</div></div>
    </header>

    ${caseSec('At a glance', `<dl class="glance">${t.glance.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`)}
    ${caseSec('Documentation', `<div class="doc-links">
          <a href="${t.docs}quickstart/"><b>Quick start</b><span>${t.startTime}</span>${icon('arrow-up-right')}</a>
          <a href="${t.docs}manual/"><b>Manual</b><span>Full reference for every public type and setting</span>${icon('arrow-up-right')}</a>
          <a href="${t.docs}changelog/"><b>Changelog</b><span>Version history</span>${icon('arrow-up-right')}</a>
        </div>`)}
    ${caseSec('Namespaces', `<div class="prose"><p>${t.namespaces}</p></div>`)}

    <nav class="pager" aria-label="More tools">
      <a class="more" href="${prev.slug}.html">${icon('arrow-left')}${prev.name}</a>
      <a class="more" href="${next.slug}.html">${next.name}${icon('arrow-right')}</a>
    </nav>
  </div>
</article>
`;
  return layout({
    title: `${t.name} for Unity, a ZeroToGame tool`,
    description: strip(t.short),
    path: `tools/${t.slug}.html`,
    root,
    current: 'tools',
    body,
    contact: toolContact,
  });
}

/* ── Not found ── */

export function notFoundPage() {
  const root = '/';
  const body = `
<div class="wrap lost">
  <p class="meta">Error 404</p>
  <h1>This page isn’t here</h1>
  <p class="lede">The address may be old, or the page may have moved when the site was rebuilt.</p>
  <div class="page-actions">
    <a class="btn btn-primary" href="/">Go to the home page</a>
    <a class="btn btn-secondary" href="/tools/">ZeroToGame tools</a>
  </div>
</div>
`;
  return layout({
    title: `Page not found, ${site.name}`,
    description: 'This page does not exist.',
    path: '404.html',
    root,
    body,
  }).replace(/index\.html#/g, '#').replace(/href="\/index\.html"/g, 'href="/"').replace(/href="\/tools\/index\.html"/g, 'href="/tools/"');
}

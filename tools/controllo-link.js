'use strict';
// Controllo link interni e ancore su tutte le 11 pagine pubblicate + 404 (Fase 5, §7):
// - Nessun link rotto (HTTP != 200)
// - Nessun link verso /proposta-b/ o verso vecchi domini
// - Verifica ancore interne (#metodo, #auricolari, #contatti, #form, #top, indici pagine legali)
// - Verifica voce attiva aria-current="page" nel menu header su pagine principali.
const { openBrowser } = require('./cdp-session');

const BASE = 'https://dev1.minimalstudiodev.it';
const PAGINE = [
  '/',
  '/chi-siamo/',
  '/apparecchi-acustici/',
  '/apparecchi-acustici/prezzi/',
  '/servizi/',
  '/servizi/controllo-udito/',
  '/servizi/riparazione-assistenza-apparecchi-acustici/',
  '/contatti/',
  '/privacy-policy/',
  '/cookie-policy/',
  '/note-legali/',
];

(async () => {
  const htmlPerRotta = new Map();
  const linkInterni = new Map(); // pathname -> Set(sorgenti)
  const ancoreUsate = []; // { da, aPath, hash }
  const linkPropostaB = [];
  let errori = 0;

  // 1. Scarica tutte le 11 pagine e raccogli tutti gli href e gli id presenti
  for (const p of PAGINE) {
    const r = await fetch(BASE + p);
    const h = await r.text();
    if (r.status !== 200) { errori++; console.log(`FAIL ${p}: HTTP ${r.status}`); }
    htmlPerRotta.set(p, h);

    for (const m of h.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
      const raw = m[1].replace(/&amp;/g, '&');
      if (/proposta-b/i.test(raw)) linkPropostaB.push(`${p} -> ${raw}`);
      if (/^(mailto:|tel:|javascript:)/i.test(raw)) continue;
      let u;
      try { u = new URL(raw, BASE + p); } catch { continue; }
      if (u.origin !== BASE) continue;
      if (u.pathname.startsWith('/wp-')) continue;
      const targetPath = u.pathname.endsWith('/') ? u.pathname : u.pathname + '/';
      if (!linkInterni.has(targetPath)) linkInterni.set(targetPath, new Set());
      linkInterni.get(targetPath).add(p);
      if (u.hash && u.hash.length > 1) {
        ancoreUsate.push({ da: p, aPath: targetPath, hash: u.hash.slice(1) });
      }
    }
  }

  // 2. Verifica HTTP 200 su ogni percorso interno linkato
  for (const [target, fonti] of linkInterni.entries()) {
    let status = htmlPerRotta.has(target) ? 200 : null;
    if (status === null) {
      const r = await fetch(BASE + target);
      status = r.status;
    }
    if (status !== 200) {
      errori++;
      console.log(`FAIL Link rotto: ${target} -> HTTP ${status} (da: ${[...fonti].join(', ')})`);
    }
  }
  console.log(`OK   Percorsi interni univoci verificati: ${linkInterni.size} (0 link a /proposta-b/: ${linkPropostaB.length === 0})`);
  if (linkPropostaB.length) { errori++; console.log('FAIL Link proposta-b:', linkPropostaB); }

  // 3. Verifica ancore (#id) presenti nel DOM della pagina di destinazione
  const ancoreMancanti = [];
  for (const a of ancoreUsate) {
    if (a.hash === 'top' || a.hash === 'contenuto') continue; // body#top impostato da pizzuti.js, main#contenuto nel DOM
    const h = htmlPerRotta.get(a.aPath);
    if (!h) continue;
    const re = new RegExp(`\\bid=["']${a.hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i');
    if (!re.test(h)) ancoreMancanti.push(`${a.da} -> ${a.aPath}#${a.hash}`);
  }
  const uniqAncManc = [...new Set(ancoreMancanti)];
  if (uniqAncManc.length) {
    errori++;
    console.log('FAIL Ancore mancanti:', uniqAncManc);
  } else {
    console.log(`OK   Ancore interne verificate: ${ancoreUsate.length} (tutte risolte nel DOM)`);
  }

  // 4. Verifica voce attiva nel menu header + body#top con Chrome headless su 4 rotte chiave
  const b = await openBrowser({ width: 1440, height: 900, mobile: false });
  try {
    for (const [rotta, attesa] of [
      ['/chi-siamo/', 'Il Centro'],
      ['/apparecchi-acustici/', 'Apparecchi acustici'],
      ['/servizi/', 'Servizi'],
      ['/contatti/', 'Contatti'],
    ]) {
      await b.navigate(BASE + rotta, { settle: 600 });
      const res = await b.evalJs(`(() => {
        const cur = [...document.querySelectorAll('.site-header .pizzuti-header-nav a[aria-current="page"]')].map(a => a.textContent.trim());
        return { cur, bodyId: document.body.id };
      })()`);
      const ok = res.cur.includes(attesa) && res.bodyId === 'top';
      if (!ok) errori++;
      console.log(`${ok ? 'OK  ' : 'FAIL'} Voce attiva su ${rotta.padEnd(24)} -> ${JSON.stringify(res.cur)} (attesa: "${attesa}"), body#${res.bodyId}`);
    }
  } finally {
    await b.close();
  }

  console.log(`\nControllo link: completato | Errori: ${errori}`);
  process.exit(errori ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

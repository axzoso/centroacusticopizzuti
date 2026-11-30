'use strict';
// Verifica SEO completa sulle 11 pagine pubblicate + 404 (Fase 5, §7):
// - HTTP 200 su tutte le 11 pagine, HTTP 404 su rotta inesistente
// - <title> e <meta name="description"> esatti (confronto con mockup/dist/) e UNICI tra le 11 pagine
// - Un solo H1 per pagina, Open Graph presenti, alt valorizzato su tutte le <img>
// - FAQPage JSON-LD sulle 4 pagine con FAQ; noindex attivo; LocalBusiness soppresso finché restano campi esempio.
const fs = require('fs');
const path = require('path');

const BASE = 'https://dev1.minimalstudiodev.it';
const distDir = path.resolve(__dirname, '..', 'mockup', 'dist');
const PAGINE = [
  { percorso: '/', file: 'index.html', faq: false },
  { percorso: '/chi-siamo/', file: 'chi-siamo/index.html', faq: false },
  { percorso: '/apparecchi-acustici/', file: 'apparecchi-acustici/index.html', faq: true },
  { percorso: '/apparecchi-acustici/prezzi/', file: 'apparecchi-acustici/prezzi/index.html', faq: true },
  { percorso: '/servizi/', file: 'servizi/index.html', faq: false },
  { percorso: '/servizi/controllo-udito/', file: 'servizi/controllo-udito/index.html', faq: true },
  { percorso: '/servizi/riparazione-assistenza-apparecchi-acustici/', file: 'servizi/riparazione-assistenza-apparecchi-acustici/index.html', faq: true },
  { percorso: '/contatti/', file: 'contatti/index.html', faq: false },
  { percorso: '/privacy-policy/', file: 'privacy-policy/index.html', faq: false },
  { percorso: '/cookie-policy/', file: 'cookie-policy/index.html', faq: false },
  { percorso: '/note-legali/', file: 'note-legali/index.html', faq: false },
];

const dec = (s) => String(s || '')
  .replace(/&#8217;|&#x2019;/g, '’').replace(/&#8211;|&#x2013;/g, '–')
  .replace(/&#038;|&amp;/g, '&').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"');

(async () => {
  const titles = new Map();
  const descs = new Map();
  let errori = 0;

  for (const p of PAGINE) {
    const mHtml = fs.readFileSync(path.join(distDir, p.file), 'utf8');
    const expTitle = dec((/<title>([\s\S]*?)<\/title>/i.exec(mHtml) || [])[1] || '').trim();
    const expDesc = dec((/<meta name="description" content="([^"]*)"/i.exec(mHtml) || [])[1] || '').trim();

    const r = await fetch(BASE + p.percorso);
    const h = await r.text();
    const gotTitle = dec((/<title>([\s\S]*?)<\/title>/i.exec(h) || [])[1] || '').trim();
    const gotDesc = dec((/<meta name="description" content="([^"]*)"/i.exec(h) || [])[1] || '').trim();
    const h1Count = (h.match(/<h1\b/gi) || []).length;
    const hasOgTitle = /<meta property="og:title"/i.test(h);
    const hasOgImg = /<meta property="og:image"/i.test(h);
    const hasNoindex = /<meta name=['"]robots['"][^>]*noindex/i.test(h);
    const hasFaqLd = /"FAQPage"/i.test(h);
    const hasLocalBiz = /"LocalBusiness"/i.test(h);
    const imgs = [...h.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    const senzaAlt = imgs.filter((tag) => !/\balt="[^"]+"/i.test(tag));

    titles.set(gotTitle, (titles.get(gotTitle) || 0) + 1);
    descs.set(gotDesc, (descs.get(gotDesc) || 0) + 1);

    const ok = r.status === 200 && gotTitle === expTitle && gotDesc === expDesc
      && h1Count === 1 && hasOgTitle && hasOgImg && hasNoindex && !hasLocalBiz
      && (!p.faq || hasFaqLd) && senzaAlt.length === 0;
    if (!ok) errori++;

    console.log(
      `${ok ? 'OK  ' : 'FAIL'} ${p.percorso.padEnd(46)} | HTTP ${r.status} | title:${gotTitle === expTitle ? 'OK' : 'DIFF'} | desc:${gotDesc === expDesc ? 'OK' : 'DIFF'} | H1:${h1Count} | img:${imgs.length}(noAlt:${senzaAlt.length}) | FAQ:${hasFaqLd ? 'sì' : 'no'} | noindex:${hasNoindex ? 'sì' : 'NO'}`
    );
    if (!ok) {
      console.log('     DETTAGLI:', JSON.stringify({ gotTitle, expTitle, gotDesc, expDesc, hasOgTitle, hasOgImg, hasNoindex, hasFaqLd, hasLocalBiz, senzaAlt }));
    }
  }

  const dupT = [...titles.entries()].filter(([, n]) => n > 1);
  const dupD = [...descs.entries()].filter(([, n]) => n > 1);
  if (dupT.length || dupD.length) {
    errori++;
    console.log('FAIL Duplicati SEO:', { dupT, dupD });
  }

  // 404
  const r404 = await fetch(BASE + '/rotta-inesistente-seo-404/');
  const h404 = await r404.text();
  const t404 = dec((/<title>([\s\S]*?)<\/title>/i.exec(h404) || [])[1] || '').trim();
  const ok404 = r404.status === 404 && /Pagina non trovata/i.test(t404);
  if (!ok404) errori++;
  console.log(`${ok404 ? 'OK  ' : 'FAIL'} /rotta-inesistente-seo-404/                    | HTTP ${r404.status} | title="${t404}"`);

  console.log(`\nVerifica SEO: ${PAGINE.length} pagine + 404 | Title unici: ${titles.size}/${PAGINE.length} | Desc uniche: ${descs.size}/${PAGINE.length} | Errori: ${errori}`);
  process.exit(errori ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

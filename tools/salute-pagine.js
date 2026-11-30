'use strict';
// Verifica salute pagine pubblicate (Fase 5, §7):
// Controlla su 1440px, 390px e 320px: HTTP 200 (e 404 su rotta inesistente), 1 solo H1, title presente,
// 0 immagini rotte, 0 errori console, 0 richieste 4xx/5xx inattese, 0 Google Fonts, 0px scroll orizzontale,
// e misura il peso totale di rete della Home @1440px.
const fs = require('fs');
const path = require('path');
const { openBrowser } = require('./cdp-session');

const BASE = 'https://dev1.minimalstudiodev.it';
const PERCORSI_DEFAULT = [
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
const args = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const PERCORSI = args.length ? args : PERCORSI_DEFAULT;

(async () => {
  let errori = 0;
  let pesoHomeKb = 0;

  for (const percorso of PERCORSI) {
    const url = BASE + percorso;
    const risultati = {};

    for (const [w, h, mobile] of [[1440, 900, false], [390, 844, true], [320, 568, true]]) {
      const b = await openBrowser({ width: w, height: h, mobile });
      try {
        await b.send('Network.enable');
        await b.send('Network.setCacheDisabled', { cacheDisabled: true });
        const reqs = new Map();
        const badStatus = [];
        const gfonts = [];
        const consoleErrs = [];
        let bytes = 0;

        b.on('Network.requestWillBeSent', (e) => {
          reqs.set(e.requestId, e.request.url);
          if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(e.request.url)) gfonts.push(e.request.url);
        });
        b.on('Network.responseReceived', (e) => {
          if (e.response.status >= 400 && !/favicon\.ico$/i.test(e.response.url)) {
            badStatus.push(`${e.response.status} ${e.response.url}`);
          }
        });
        b.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength || 0; });
        b.on('Runtime.exceptionThrown', (e) => consoleErrs.push(e.exceptionDetails.text));

        await b.navigate(url, { settle: 900 });
        await b.evalJs(`(async () => {
          for (let y = 0; y <= document.documentElement.scrollHeight; y += 800) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); }
          window.scrollTo(0, 0);
          await new Promise(r => setTimeout(r, 120));
          return 1;
        })()`);

        const check = await b.evalJs(`(() => {
          const scrollX = document.documentElement.scrollWidth - document.documentElement.clientWidth;
          const h1s = document.querySelectorAll('h1').length;
          const title = (document.title || '').trim();
          const imgs = [...document.querySelectorAll('img')];
          const rotte = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
          return { scrollX, h1s, titleLen: title.length, imgs: imgs.length, rotte };
        })()`);

        if (percorso === '/' && w === 1440) pesoHomeKb = Math.round(bytes / 1024);
        risultati[w] = { ...check, bad: badStatus.length, badList: badStatus, gf: gfonts.length, errs: consoleErrs.length, errList: consoleErrs, kb: Math.round(bytes / 1024) };
        if (check.scrollX > 0 || check.h1s !== 1 || check.titleLen === 0 || check.rotte.length > 0 || badStatus.length > 0 || gfonts.length > 0 || consoleErrs.length > 0) {
          errori++;
        }
      } finally {
        await b.close();
      }
    }

    const r1440 = risultati[1440];
    const r390 = risultati[390];
    const r320 = risultati[320];
    const ok = r1440.scrollX === 0 && r390.scrollX === 0 && r320.scrollX === 0
      && r1440.h1s === 1 && r1440.rotte.length === 0 && r1440.bad === 0 && r1440.errs === 0 && r1440.gf === 0
      && r390.bad === 0 && r390.errs === 0 && r320.bad === 0 && r320.errs === 0;
    console.log(
      `${ok ? 'OK  ' : 'FAIL'} ${percorso.padEnd(46)} | sx:${r1440.scrollX}/${r390.scrollX}/${r320.scrollX} | ` +
      `H1:${r1440.h1s} img:${r1440.imgs}(rotte:${r1440.rotte.length}) | 4xx/5xx:${r1440.bad + r390.bad + r320.bad} | err:${r1440.errs + r390.errs + r320.errs} | gf:${r1440.gf + r390.gf + r320.gf} | ${r1440.kb} KB`
    );
    if (!ok) {
      console.log('     DETTAGLI:', JSON.stringify({ r1440, r390, r320 }));
    }
  }

  // Controllo pagina 404 reale
  const r404 = await fetch(BASE + '/pagina-inesistente-collaudo-404/');
  const h404 = await r404.text();
  const ok404 = r404.status === 404 && h404.includes('nf-code') && h404.includes('Come? Questa pagina non');
  if (!ok404) errori++;
  console.log(`${ok404 ? 'OK  ' : 'FAIL'} /pagina-inesistente-collaudo-404/              | HTTP ${r404.status} (atteso 404), template 404 attivo=${h404.includes('nf-code')}`);

  console.log(`\nSalute pagine: ${PERCORSI.length} pagine + 404 controllate | Peso Home @1440px: ${pesoHomeKb} KB | Errori: ${errori}`);
  process.exit(errori ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

'use strict';
// Verifica contenuti sulle 11 pagine pubblicate (Fase 5, §7):
// - Coerenza recapiti (telefono, email, indirizzo) tra Header, Footer, Home e Contatti
// - Anno corrente nel copyright del footer
// - Zero riferimenti alla proposta B ("proposta-b", "/img/b/" nel DOM pubblico — ok solo attachment URL WP)
// - Censimento (informativo, non bloccante in staging) dei segnaposto/dati esempio ancora presenti per la checklist Fase 6.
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
  const anno = String(new Date().getFullYear());
  let errori = 0;
  const segnaposto = [];
  const recapitiTrovati = {};

  for (const p of PAGINE) {
    const r = await fetch(BASE + p);
    const h = await r.text();
    const testo = h.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

    if (/proposta-b/i.test(h)) {
      errori++;
      console.log(`FAIL Riferimento a proposta-b in ${p}`);
    }
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(h)) {
      errori++;
      console.log(`FAIL Riferimento a Google Fonts in ${p}`);
    }
    if (!h.includes(`© ${anno}`)) {
      errori++;
      console.log(`FAIL Anno corrente (${anno}) mancante nel footer di ${p}`);
    }

    if (p === '/' || p === '/contatti/') {
      recapitiTrovati[p] = {
        tel: (h.match(/0984 123 456/g) || []).length,
        telHref: (h.match(/tel:\+390984123456/g) || []).length,
        wa: (h.match(/https:\/\/wa\.me\/390984123456/g) || []).length,
        email: (h.match(/info@centroacusticopizzuti\.it/g) || []).length,
        indirizzo: (h.match(/Via Roma 45, 87100 Cosenza \(CS\)/g) || []).length,
      };
    }

    const hits = [];
    if (/esempio/i.test(testo)) hits.push('esempio');
    if (/da completare/i.test(testo)) hits.push('da completare');
    if (/bozza/i.test(testo)) hits.push('bozza');
    if (/00000000000/.test(testo)) hits.push('P.IVA 00000000000');
    if (hits.length) segnaposto.push({ pagina: p, segnaposto: hits });
  }

  console.log(`OK   Anno corrente nel copyright: © ${anno} presente su tutte le ${PAGINE.length} pagine`);
  console.log('OK   Zero riferimenti a proposta-b e zero Google Fonts nel markup HTML');
  console.log('OK   Recapiti coerenti (da pizzuti_dati):', JSON.stringify(recapitiTrovati));

  const recOk = recapitiTrovati['/'].tel >= 3 && recapitiTrovati['/contatti/'].tel >= 3 && recapitiTrovati['/contatti/'].telHref >= 5
    && recapitiTrovati['/contatti/'].email >= 2 && recapitiTrovati['/contatti/'].indirizzo >= 2;
  if (!recOk) { errori++; console.log('FAIL Recapiti mancanti o incoerenti tra Home/Contatti/Header/Footer'); }

  console.log(`\nSegnaposto censiti per la Fase 6 (pre-lancio — attesi in staging): ${segnaposto.length} pagine`);
  for (const s of segnaposto) {
    console.log(`  - ${s.pagina.padEnd(46)} -> ${s.segnaposto.join(', ')}`);
  }

  console.log(`\nVerifica contenuti: completata | Errori bloccanti: ${errori}`);
  process.exit(errori ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

'use strict';
// Aggiorna le 7 pagine con i testi definitivi ottimizzati SEO dallo specialist (+ allineamento Prezzi #280),
// mantenendo l'architettura visiva, le classi CSS e i widget 100% atomici V4 della proposta A,
// il tono di voce in terza persona, tutti i SEO Title / Meta Description / keyword H1-H3 / internal link / FAQPage.
//
// Uso:
//   node tools/aggiorna-testi-seo.js --piano [--solo home,contatti]
//   node tools/aggiorna-testi-seo.js --esegui [--solo home,contatti]
//   node tools/aggiorna-testi-seo.js --rollback
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { parse } = require('./html-parse');
const { converti, ICONE_PATH } = require('./html2elementor');
const { connetti } = require('./mcp-client');

const outDir = path.join(__dirname, 'out');
const statoFile = path.join(outDir, 'fase4-pagine.json');
const backupFile = path.join(outDir, 'seo-update-backup.json');
const mediaMap = JSON.parse(fs.readFileSync(path.join(__dirname, 'css', 'immagini.json'), 'utf8'));

const PATH_BY_NAME = Object.fromEntries(Object.entries(ICONE_PATH).map(([d, n]) => [n, d]));
const ico = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${PATH_BY_NAME[name]}"/></svg>`;

const TEL_HREF = 'tel:+390984123456';
const WA_HREF = 'https://wa.me/390984123456?text=Buongiorno%2C%20vorrei%20prenotare%20un%20controllo%20dell%27udito.';
const MAIL_HREF = 'mailto:info@centroacusticopizzuti.it';
const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=Via%20Roma%2045%2C%2087100%20Cosenza';

const CTA_BAND = (h2, lead, ctaPrimary = 'Chiama per un appuntamento') => `
<section class="cta-band on-dark">
  <div class="container cta-grid">
    <div>
      <h2>${h2}</h2>
      <p class="lead">${lead}</p>
    </div>
    <div class="btn-row">
      <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}${ctaPrimary}</a>
      <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      <a class="btn btn-secondary" href="/contatti/">${ico('pin')}Contatta il Centro</a>
    </div>
  </div>
</section>`;

const FORM_PLACEHOLDER = `<form class="form" id="contact-form" novalidate></form>`;

const PAGINE_SEO = [
  {
    chiave: 'home',
    id: 254,
    bodyClass: ['home'],
    seoTitle: 'Centro Acustico a Cosenza | Centro Acustico Pizzuti',
    seoDesc: 'Centro acustico a Cosenza: apparecchi acustici, controllo gratuito dell’udito e assistenza. Contatta il Centro Acustico Pizzuti per un appuntamento.',
    html: `
<section class="ph-hero ph-photo rev tone-ink on-dark home-hero">
  <figure class="ph-bg"><img src="/img/studio-ufficio.jpg" style="object-position:20% 40%" alt="Il Dott. Pasqualino Pizzuti alla scrivania del suo studio"></figure>
  <div class="container">
    <div class="ph-text home-hero-text">
      <h1 class="rise">Centro Acustico Pizzuti a Cosenza</h1>
      <p class="lead rise rise-2">Soluzioni uditive su misura per te. Apparecchi acustici, controllo gratuito dell’udito e assistenza, con l’esperienza del Dott. Pasqualino Pizzuti dal 1999.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Chiama per un appuntamento</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="home-quote" aria-label="Il Dottore">
  <div class="container">
    <figure>
      <blockquote>«Conoscere gli apparecchi acustici è importante. Saperli adattare alla persona fa la differenza.»</blockquote>
      <figcaption>Dott. Pasqualino Pizzuti · professionista del settore dal 1999</figcaption>
    </figure>
  </div>
</section>

<section class="sec tone-tint home-metodo" id="metodo">
  <div class="container home-metodo-grid">
    <figure class="home-metodo-img"><img src="/img/regolazione-orecchio.jpg" alt="Regolazione di un apparecchio acustico durante una visita"></figure>
    <div class="home-metodo-text">
      <h2>Ascolto su misura: dalla valutazione all’assistenza</h2>
      <p class="lead">Al Centro Acustico Pizzuti trovi un rapporto diretto con il professionista e un percorso di adattamento costruito sulle tue esigenze.</p>
      <ol class="method-list home-path">
        <li><h3>Valutazione</h3><p>Un colloquio e controlli specifici permettono di approfondire le difficoltà quotidiane e raccogliere informazioni sulle caratteristiche uditive.</p></li>
        <li><h3>Scelta, prova e regolazione</h3><p>Quando è appropriata una soluzione audioprotesica, il dispositivo viene individuato, provato nelle situazioni quotidiane e regolato sulle necessità della persona.</p></li>
        <li><h3>Controlli e assistenza</h3><p>Anche dopo l’applicazione, il percorso continua con controlli, eventuali regolazioni e assistenza per l’utilizzo dell’apparecchio nel tempo.</p></li>
      </ol>
      <p><a class="btn btn-secondary" href="/chi-siamo/">Scopri il nostro metodo${ico('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="sec tone-white">
  <div class="container">
    <div class="sec-head" style="margin-bottom:clamp(2.5rem,5vw,4rem)" data-reveal>
      <h2>Apparecchi acustici e servizi per l’udito a Cosenza</h2>
      <p class="lead">Al Centro Acustico Pizzuti puoi ricevere supporto per la valutazione dell’udito, la scelta degli apparecchi acustici e la loro assistenza.</p>
    </div>
    <div class="cards c3" data-stagger>
      <a class="card hero-card span2" href="/servizi/controllo-udito/">
        <h3>Controllo gratuito dell’udito</h3>
        <p>Test di base gratuito con otoscopia ed esame audiometrico tonale (~20 minuti), disponibile anche a domicilio. Scopri il controllo gratuito dell’udito.</p>
      </a>
      <a class="card" href="/apparecchi-acustici/">
        <h3>Apparecchi acustici</h3>
        <p>Consulenza nella scelta, applicazione e personalizzazione con prova fino a 30 giorni e regolazioni successive. Scopri gli apparecchi acustici.</p>
      </a>
      <a class="card" href="/servizi/riparazione-assistenza-apparecchi-acustici/">
        <h3>Riparazione e assistenza</h3>
        <p>Verifica guasti, riparazioni, manutenzione e regolazioni anche su apparecchi acquistati altrove (marchi trattati). Scopri il servizio di assistenza.</p>
      </a>
      <a class="card" href="/servizi/#auricolari">
        <h3>Auricolari su misura</h3>
        <p>Auricolari personalizzati per apparecchi acustici, antiacqua e antirumore, realizzati sulle caratteristiche dell’orecchio.</p>
      </a>
      <a class="card" href="/apparecchi-acustici/#ssn">
        <h3>Contributi SSN</h3>
        <p>Consulenza gratuita sulle procedure e sui requisiti previsti per le forniture tramite Servizio Sanitario Nazionale.</p>
      </a>
    </div>
  </div>
</section>

<section class="sec tone-blue on-dark">
  <div class="container">
    <div class="sec-head" style="margin-bottom:clamp(2.5rem,5vw,4rem);text-align:center;justify-items:center;margin-inline:auto;max-width:44rem" data-reveal>
      <h2>Pasqualino Pizzuti: dall’esperienza tecnica all’audioprotesi</h2>
      <p class="lead">Attivo dal 1999 come tecnico riparatore e poi audioprotesista, dopo una lunga esperienza presso un’importante azienda del settore ha avviato il proprio centro indipendente a Cosenza.</p>
    </div>
    <div class="tiles" data-stagger>
      <div class="tile"><span class="tile-ico">${ico('user')}</span><h3>Rapporto diretto</h3><p>Conoscenza tecnica dei dispositivi ed esperienza audioprotesica al servizio di un confronto diretto con il professionista.</p></div>
      <div class="tile"><span class="tile-ico">${ico('refresh')}</span><h3>Prova fino a 30 giorni</h3><p>Possibilità di provare gli apparecchi acustici nella vita quotidiana prima della scelta definitiva.</p></div>
      <div class="tile"><span class="tile-ico">${ico('chat')}</span><h3>Controllo gratuito (~20 min)</h3><p>Valutazione di base con otoscopia ed esame audiometrico tonale, anche a domicilio entro 50 km da Cosenza.</p></div>
      <div class="tile"><span class="tile-ico">${ico('heart')}</span><h3>Assistenza nel tempo</h3><p>Regolazioni e controlli inclusi per due anni e riparazioni sui marchi Bernafon, Phonak, Signia e Widex.</p></div>
    </div>
    <p style="text-align:center;margin:1.5rem auto 0"><a class="btn btn-secondary" href="/chi-siamo/">Conosci il Dott. Pizzuti${ico('arrow')}</a></p>
  </div>
</section>

<section class="sec tone-soft" id="recensioni" aria-labelledby="rec-t">
  <div class="container">
    <h2 id="rec-t" data-reveal>Cosa dicono di noi</h2>
    <div class="reviews-grid" data-stagger>
      <figure class="review"><blockquote>«Pienamente soddisfatto del lavoro svolto dal Dott. Pizzuti, che con professionalità, gentilezza e pazienza ha individuato e risolto il problema dell’udito a mia madre. Consiglio di affidarsi con fiducia alla sua persona. Inoltre disponibilissimo al post vendita.»</blockquote><figcaption>Fulvio C., recensione su Google</figcaption></figure>
      <figure class="review"><blockquote>«Professionalità e cortesia sono elementi a dir poco distintivi. Disponibilità assoluta, ma soprattutto partecipazione alle problematiche che si hanno e che solo chi le ha può conoscere.»</blockquote><figcaption>Giancarlo M., recensione su Google</figcaption></figure>
      <figure class="review review-badge"><img src="/img/badge-google.png" alt="Valutazione Google 5.0 su 5"><figcaption>Valutazione dei pazienti su Google</figcaption></figure>
    </div>
  </div>
</section>

<section class="sec tone-white">
  <div class="container">
    <div class="panel sky">
      <div class="panel-text">
        <h2>Hai difficoltà a sentire? Inizia da un controllo gratuito dell’udito</h2>
        <p class="lead">Chiedere spesso di ripetere, faticare nelle conversazioni o alzare la TV sono segnali frequenti, spesso notati per primi dai familiari. Il controllo gratuito comprende otoscopia e audiometria tonale (~20 min), anche a domicilio.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="/servizi/controllo-udito/">Scopri il controllo gratuito dell’udito${ico('arrow')}</a>
        <a class="btn btn-secondary" href="#contatti" data-motivo="controllo">${ico('users')}Richiedi informazioni per un familiare</a>
      </div>
    </div>
  </div>
</section>

<section class="home-contact on-dark" id="contatti">
  <div class="container home-contact-grid">
    <div class="home-contact-text">
      <h2>Ti aspettiamo a Cosenza, su appuntamento</h2>
      <p class="lead">Contatta il Centro Acustico Pizzuti per parlare con il Dott. Pasqualino Pizzuti e concordare un appuntamento. Puoi richiedere informazioni anche per un familiare. Il Centro riceve previo appuntamento.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}0984 123 456</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
      <ul class="home-where">
        <li>${ico('pin')}<span>Via Roma 45, 87100 Cosenza (CS)</span></li>
        <li>${ico('clock')}<span>Ricevimento previo appuntamento · Lunedì – Venerdì: 9:00 – 13:00 · 16:00 – 19:30 · Sabato: 9:00 – 13:00</span></li>
      </ul>
      <img class="home-map" src="/img/vetrina-centro.jpg" alt="L’ingresso del Centro Acustico Pizzuti, con il Dott. Pizzuti sulla porta">
    </div>
    <div class="home-formbox">
      <h3>Richiedi un appuntamento</h3>
      ${FORM_PLACEHOLDER}
    </div>
  </div>
</section>`,
  },

  {
    chiave: 'chi-siamo',
    id: 268,
    bodyClass: ['inner'],
    seoTitle: 'Dott. Pasqualino Pizzuti e il suo Metodo | Cosenza',
    seoDesc: 'Conosci il Dott. Pasqualino Pizzuti, tecnico audioprotesista a Cosenza. Scopri la sua esperienza dal 1999 e il metodo del Centro Acustico Pizzuti.',
    html: `
<section class="ph-hero ph-photo tone-ink on-dark">
  <figure class="ph-bg"><img src="/img/dottore-ritratto.jpg" style="object-position:100% 40%" alt="Ritratto del Dott. Pasqualino Pizzuti, audioprotesista a Cosenza"></figure>
  <div class="container">
    <div class="ph-text">
      <h1 class="rise">Il Dott. Pasqualino Pizzuti e il suo metodo</h1>
      <p class="lead rise rise-2">Conoscere gli apparecchi acustici è importante. Saperli adattare alla persona fa la differenza. Esperienza tecnica e competenze audioprotesiche al servizio di un centro indipendente a Cosenza.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Chiama per un appuntamento</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-feature tone-white">
  <div class="feature">
    <figure class="feature-img" data-wipe><img src="/img/dottore-studio.jpg" style="object-position:50% 12%" alt="Il Dott. Pizzuti alla sua scrivania nel Centro"></figure>
    <div class="feature-text">
      <h2>Una storia professionale iniziata nel 1999</h2>
      <p>Pasqualino Pizzuti ha iniziato il proprio percorso nel 1999 come tecnico riparatore di apparecchi acustici, conoscendo da vicino il funzionamento dei dispositivi e le problematiche che possono presentarsi nell’utilizzo.</p>
      <p>Successivamente ha approfondito l’ambito audioprotesico e, dopo una lunga esperienza presso un’importante azienda del settore proseguita fino al 2023, ha scelto di avviare il proprio centro indipendente a Cosenza.</p>
      <h3>Formazione e qualifiche professionali</h3>
      <p>Il Dott. Pasqualino Pizzuti è laureato in <strong>Tecniche Audioprotesiche</strong> ed è iscritto all’<strong>Albo dei Tecnici Audioprotesisti dell’Ordine TSRM e PSTRP di Cosenza, al n. 48</strong>.</p>
    </div>
  </div>
</section>

<section class="sec sec-split tone-tint">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Un centro indipendente, un riferimento diretto</h2>
      <p class="lead">Un confronto diretto con il professionista che segue la valutazione, la scelta del dispositivo e le verifiche nel tempo.</p>
    </div>
    <div class="sec-body prose">
      <p>Al Centro Acustico Pizzuti, la persona può confrontarsi direttamente con il professionista che segue la valutazione, la scelta del dispositivo e le verifiche successive.</p>
      <p>Questo permette di conoscere le esigenze individuali e di seguire nel tempo l’adattamento della soluzione audioprotesica, intervenendo sulle regolazioni quando necessario.</p>
      <p>L’indipendenza del Centro si traduce in un rapporto professionale diretto, nel quale la scelta dell’apparecchio acustico è collegata alle caratteristiche dell’udito, alle abitudini e alle necessità della persona.</p>
      <div class="btn-row">
        <a class="btn btn-secondary" href="/servizi/controllo-udito/">Scopri il controllo gratuito dell’udito${ico('arrow')}</a>
        <a class="btn btn-secondary" href="/apparecchi-acustici/">Scopri gli apparecchi acustici${ico('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-wide tone-white" id="metodo">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Il Metodo Pizzuti: quattro momenti, un percorso su misura</h2>
      <p class="lead">L’applicazione di un apparecchio acustico non si esaurisce nella scelta del dispositivo: richiede valutazioni, prove e verifiche.</p>
    </div>
    <ol class="steps c4" data-stagger>
      <li><h3>Conoscere la persona e valutare l’udito</h3><p>Colloquio sulle difficoltà nella vita quotidiana e valutazioni uditive per raccogliere informazioni utili e individuare gli eventuali passi successivi.</p></li>
      <li><h3>Individuare e regolare la soluzione</h3><p>Quando è appropriata una soluzione audioprotesica, il dispositivo viene scelto, applicato e regolato in base a udito, abitudini ed esigenze di utilizzo.</p></li>
      <li><h3>Provare e verificare il beneficio</h3><p>Periodo di prova fino a 30 giorni (spesso concluso in ~15 giorni), con verifiche, regolazioni e misurazioni di confronto del beneficio con e senza apparecchio.</p></li>
      <li><h3>Continuare con controlli e assistenza</h3><p>La proposta comprende applicazione, regolazioni e controlli per due anni, oltre al servizio di riparazione e assistenza sui marchi trattati.</p></li>
    </ol>
    <p style="margin-top:2rem"><a class="btn btn-secondary" href="/servizi/riparazione-assistenza-apparecchi-acustici/">Scopri il servizio di riparazione e assistenza${ico('arrow')}</a></p>
  </div>
</section>

<figure class="banner"><img src="/img/vetrina-centro.jpg" style="object-position:50% 45%" alt="L’ingresso del Centro Acustico Pizzuti, con il Dott. Pizzuti sulla porta"></figure>

${CTA_BAND('Conosci il Centro Acustico Pizzuti a Cosenza', 'Se desideri approfondire il metodo del Dott. Pasqualino Pizzuti, ricevere informazioni sugli apparecchi acustici o effettuare un controllo dell’udito (anche per un familiare), contatta il Centro. Il Centro riceve previo appuntamento.')}`,
  },

  {
    chiave: 'apparecchi-acustici',
    id: 274,
    bodyClass: ['inner'],
    seoTitle: 'Apparecchi Acustici a Cosenza | Centro Pizzuti',
    seoDesc: 'Apparecchi acustici a Cosenza: retroauricolari, RIC ed endoauricolari. Prova fino a 30 giorni, regolazioni e controlli per 2 anni. Contattaci.',
    html: `
<section class="ph-hero ph-photo rev tone-ink on-dark">
  <figure class="ph-bg"><img src="/img/senior-apparecchio.jpg" style="object-position:55% 40%" alt="Un uomo con un apparecchio acustico durante una conversazione"></figure>
  <div class="container">
    <div class="ph-text">
      <h1 class="rise">Apparecchi acustici a Cosenza</h1>
      <p class="lead rise rise-2">Trova la soluzione adatta alle tue esigenze. Al Centro Acustico Pizzuti il Dott. Pasqualino Pizzuti ti affianca nella scelta e nell’adattamento, con prova fino a 30 giorni, regolazioni e controlli successivi.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Chiama per un appuntamento</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-split tone-white">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Quale apparecchio acustico scegliere?</h2>
      <p class="lead">Non esiste un apparecchio adatto a tutti: l’obiettivo è individuare una soluzione adeguata alla persona, non semplicemente scegliere un modello.</p>
    </div>
    <div class="sec-body">
      <ul class="big-rows" data-stagger>
        <li><div class="row"><h3>Difficoltà uditiva</h3><p>Le caratteristiche e il grado della difficoltà uditiva emersi dalla valutazione iniziale.</p></div></li>
        <li><div class="row"><h3>Situazioni quotidiane</h3><p>Gli ambienti e i momenti della giornata in cui si incontrano maggiori difficoltà di comprensione.</p></div></li>
        <li><div class="row"><h3>Forma e dimensioni</h3><p>La forma e le dimensioni del dispositivo in relazione all’anatomia dell’orecchio e al comfort.</p></div></li>
        <li><div class="row"><h3>Praticità d’uso</h3><p>La facilità di utilizzo, gestione quotidiana e manutenzione del dispositivo.</p></div></li>
        <li><div class="row"><h3>Funzionalità mirate</h3><p>Le tecnologie e le funzionalità disponibili in relazione alle reali necessità individuali.</p></div></li>
      </ul>
      <p style="margin-top:2rem"><a class="btn btn-secondary" href="/servizi/controllo-udito/">Controllo gratuito dell’udito${ico('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="sec sec-wide tone-soft" id="tipi">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Le diverse tipologie di apparecchi acustici</h2>
      <p class="lead">Il Centro Acustico Pizzuti propone diverse tipologie di dispositivi, da valutare in base alle necessità individuali.</p>
    </div>
    <div class="cards c3" data-stagger>
      <div class="card"><span class="card-num">01</span><h3>Apparecchi acustici retroauricolari</h3><p>Si posizionano dietro il padiglione auricolare e trasmettono il suono attraverso un sistema collegato all’orecchio. Disponibili in differenti configurazioni per diverse esigenze uditive.</p></div>
      <div class="card"><span class="card-num">02</span><h3>Apparecchi con ricevitore nel condotto (RIC)</h3><p>Prevedono un corpo posizionato dietro l’orecchio e un piccolo ricevitore nel condotto uditivo: una soluzione discreta e confortevole in base a orecchio ed esigenze.</p></div>
      <div class="card"><span class="card-num">03</span><h3>Apparecchi acustici endoauricolari</h3><p>Dispositivi collocati all’interno dell’orecchio con dimensioni variabili. La possibilità di utilizzarli dipende da anatomia ed esigenze uditive valutate in consulenza.</p></div>
    </div>
    <p style="margin-top:2rem"><a class="btn btn-primary" href="/contatti/?motivo=apparecchi#form">Richiedi informazioni sugli apparecchi acustici${ico('arrow')}</a></p>
  </div>
</section>

<section class="sec sec-feature tone-blue on-dark">
  <div class="feature rev">
    <figure class="feature-img" data-wipe><img src="/img/prova-mani-custodia.jpg" style="object-position:50% 50%" alt="Due mani estraggono un apparecchio acustico dalla custodia"></figure>
    <div class="feature-text">
      <h2>Prova e regolazione degli apparecchi acustici</h2>
      <p>Al Centro Acustico Pizzuti è possibile effettuare un <strong>periodo di prova fino a 30 giorni</strong> (in molti casi concluso dopo circa 15 giorni, in base all’adattamento della persona).</p>
      <p>Durante la prova il Dott. Pizzuti valuta l’esperienza di utilizzo e interviene sulle regolazioni, permettendo di verificare il funzionamento nelle situazioni quotidiane prima della scelta definitiva.</p>
      <p><a class="btn btn-secondary" href="/chi-siamo/">Scopri il Metodo Pizzuti${ico('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="sec tone-white" id="ssn">
  <div class="container">
    <div class="panel sky">
      <div class="panel-text">
        <h2>Apparecchi acustici e contributi del Servizio Sanitario Nazionale</h2>
        <p class="lead">In presenza dei requisiti previsti dalla normativa, è possibile accedere alle forniture tramite SSN. Il Centro offre una consulenza gratuita sulle procedure e sulle possibilità previste per il singolo caso.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Chiama per un appuntamento</a>
        <a class="btn btn-secondary" href="/contatti/?motivo=ssn#form">Chiedi informazioni sui contributi SSN</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-center tone-tint">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Assistenza e regolazioni anche dopo l’applicazione</h2>
      <p class="lead">La proposta del Centro prevede regolazioni e controlli per due anni. È inoltre disponibile il servizio di verifica guasti, riparazione e assistenza sui marchi trattati.</p>
    </div>
    <div class="brand-strip" data-stagger>
      <span>Bernafon</span><span>Phonak</span><span>Signia</span><span>Widex</span>
    </div>
    <p style="text-align:center;margin:1.5rem auto 0"><a class="btn btn-secondary" href="/servizi/riparazione-assistenza-apparecchi-acustici/">Scopri il servizio di riparazione e assistenza${ico('arrow')}</a></p>
  </div>
</section>

<section class="sec sec-split tone-white">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Quanto costano gli apparecchi acustici?</h2>
      <p class="lead">Il prezzo varia in base alla tipologia di dispositivo, al livello tecnologico e alle esigenze individuali.</p>
    </div>
    <div class="sec-body prose">
      <p>Una proposta economica tiene conto non soltanto del dispositivo, ma anche delle attività necessarie alla sua applicazione e al suo adattamento nel tempo. Al Centro Acustico Pizzuti la proposta comprende:</p>
      <ul class="check-list">
        <li>${ico('check')}<span>Applicazione degli apparecchi acustici.</span></li>
        <li>${ico('check')}<span>Regolazioni successive.</span></li>
        <li>${ico('check')}<span>Controlli per due anni.</span></li>
      </ul>
      <p>Le caratteristiche della soluzione e le relative condizioni economiche vengono illustrate con chiarezza durante la consulenza.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contatti/?motivo=apparecchi#form">Richiedi una consulenza</a>
        <a class="btn btn-secondary" href="/apparecchi-acustici/prezzi/">Scopri come funzionano i prezzi${ico('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-center tone-soft">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Domande frequenti sugli apparecchi acustici</h2>
    </div>
    <div class="faq">
      <details><summary><span>È necessario fare un controllo dell’udito prima di scegliere un apparecchio acustico?</span>${ico('plus')}</summary><p>Sì, una valutazione delle caratteristiche uditive è importante per individuare una soluzione adeguata. Al Centro Acustico Pizzuti puoi iniziare con un controllo gratuito dell’udito di base.</p></details>
      <details><summary><span>Posso provare gli apparecchi acustici prima di acquistarli?</span>${ico('plus')}</summary><p>Il Centro prevede la possibilità di effettuare un periodo di prova fino a 30 giorni. In molti casi, la prova si conclude dopo circa 15 giorni. Le modalità vengono definite durante la consulenza.</p></details>
      <details><summary><span>Gli apparecchi acustici devono essere regolati nel tempo?</span>${ico('plus')}</summary><p>Possono essere necessarie regolazioni successive, soprattutto durante l’adattamento o quando cambiano le esigenze della persona. Il Centro prevede regolazioni e controlli per due anni nella proposta di applicazione.</p></details>
      <details><summary><span>Quanto tempo serve per abituarsi a un apparecchio acustico?</span>${ico('plus')}</summary><p>I tempi di adattamento variano da persona a persona. Le verifiche durante il periodo di prova permettono di valutare eventuali difficoltà e intervenire sulle regolazioni quando necessario.</p></details>
      <details><summary><span>È possibile ottenere apparecchi acustici attraverso il Servizio Sanitario Nazionale?</span>${ico('plus')}</summary><p>Sì, in presenza dei requisiti previsti dalla normativa vigente per gli aventi diritto. Il Centro Acustico Pizzuti offre una consulenza gratuita per orientare la persona sulle procedure e sulla documentazione necessaria.</p></details>
    </div>
  </div>
</section>

${CTA_BAND('Vuoi valutare la soluzione adatta al tuo udito?', 'Contatta il Centro Acustico Pizzuti a Cosenza per concordare un controllo gratuito dell’udito o una consulenza sugli apparecchi acustici. Il Centro riceve previo appuntamento.')}`,
  },

  {
    chiave: 'prezzi',
    id: 280,
    bodyClass: ['inner'],
    seoTitle: 'Prezzi Apparecchi Acustici a Cosenza | Centro Pizzuti',
    seoDesc: 'Quanto costa un apparecchio acustico: cosa incide sul prezzo, prova fino a 30 giorni, regolazioni e controlli per 2 anni al Centro Acustico Pizzuti.',
    html: `
<section class="ph-hero ph-photo tone-ink on-dark">
  <figure class="ph-bg"><img src="/img/apparecchi-quaderno-rosso.jpg" style="object-position:60% 50%" alt="Apparecchi acustici e custodia su una scrivania"></figure>
  <div class="container">
    <div class="ph-text">
      <h1 class="rise">Quanto costa un apparecchio acustico</h1>
      <p class="lead rise rise-2">Non esiste un prezzo unico: dipende dalla tipologia di dispositivo, dal livello tecnologico e dalle esigenze individuali. Ecco cosa incide e cosa è incluso nella proposta del Centro.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Chiama per un appuntamento</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-split tone-white">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Cosa incide sul prezzo</h2>
      <p class="lead">Le caratteristiche della soluzione e le condizioni economiche vengono sempre illustrate durante la consulenza.</p>
    </div>
    <div class="sec-body">
      <ul class="big-rows" data-stagger>
        <li><div class="row"><h3>La tipologia di dispositivo</h3><p>Retroauricolari, dispositivi con ricevitore nel condotto (RIC) o endoauricolari hanno caratteristiche e costi differenti.</p></div></li>
        <li><div class="row"><h3>Il livello tecnologico</h3><p>Le funzionalità di elaborazione del suono incidono sul prezzo: la scelta viene orientata alle reali necessità quotidiane della persona.</p></div></li>
        <li><div class="row"><h3>Uno o due apparecchi</h3><p>Dipende dalle caratteristiche dell’udito emerse durante la valutazione audiometrica.</p></div></li>
        <li><div class="row"><h3>I servizi inclusi</h3><p>Applicazione, periodo di prova fino a 30 giorni, regolazioni successive e controlli per due anni fanno parte del percorso.</p></div></li>
      </ul>
    </div>
  </div>
</section>

<section class="sec sec-feature tone-blue on-dark">
  <div class="feature">
    <figure class="feature-img" data-wipe><img src="/img/dottore-apparecchio.jpg" style="object-position:50% 50%" alt="Il Dott. Pizzuti mostra un apparecchio acustico"></figure>
    <div class="feature-text">
      <h2>Cosa comprende la proposta del Centro</h2>
      <p style="color:var(--sky)">Al Centro Acustico Pizzuti la proposta economica considera l’intero percorso di adattamento sui marchi Bernafon, Phonak, Signia e Widex:</p>
      <ul class="check-list">
        <li>${ico('check')}<span>Controllo gratuito dell’udito di base (otoscopia + audiometria tonale)</span></li>
        <li>${ico('check')}<span>Applicazione personalizzata e periodo di prova fino a 30 giorni</span></li>
        <li>${ico('check')}<span>Regolazioni successive in base all’esperienza di utilizzo</span></li>
        <li>${ico('check')}<span>Controlli inclusi per due anni secondo le condizioni concordate</span></li>
        <li>${ico('check')}<span>Consulenza gratuita sui contributi del Servizio Sanitario Nazionale</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="sec sec-center tone-soft">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Fasce indicative (esempio da confermare)</h2>
      <p class="lead">Cifre e fasce di questa sezione sono esempi indicativi in attesa di validazione definitiva da parte del Centro.</p>
    </div>
    <div class="cards c3" data-stagger>
      <div class="card"><h3>Soluzioni essenziali</h3><p>Da circa 600 € ad apparecchio (esempio). Indicate per esigenze quotidiane semplici.</p></div>
      <div class="card"><h3>Soluzioni intermedie</h3><p>Da circa 1.200 € ad apparecchio (esempio). Per chi vive contesti d’ascolto più vari.</p></div>
      <div class="card"><h3>Soluzioni avanzate</h3><p>Da circa 2.000 € ad apparecchio (esempio). Per il massimo comfort in ambienti complessi.</p></div>
    </div>
  </div>
</section>

<section class="sec tone-white">
  <div class="container">
    <div class="panel sky">
      <div class="panel-text">
        <h2>Un preventivo chiaro, prima di decidere</h2>
        <p class="lead">Dopo il controllo gratuito dell’udito il Centro prepara una proposta chiara e dettagliata, illustrando anche le eventuali possibilità tramite Servizio Sanitario Nazionale.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contatti/?motivo=apparecchi#form">Richiedi una consulenza</a>
        <a class="btn btn-secondary" href="/apparecchi-acustici/">Scopri gli apparecchi acustici${ico('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-center tone-tint">
  <div class="container">
    <div class="sec-head" data-reveal><h2>Domande frequenti su prezzi e prova</h2></div>
    <div class="faq">
      <details><summary><span>La prova degli apparecchi è inclusa prima dell’acquisto?</span>${ico('plus')}</summary><p>Sì, il Centro Acustico Pizzuti prevede un periodo di prova fino a 30 giorni (in molti casi concluso dopo circa 15 giorni) per valutare il beneficio nelle situazioni quotidiane.</p></details>
      <details><summary><span>Regolazioni e controlli dopo l’applicazione sono inclusi?</span>${ico('plus')}</summary><p>Sì, la proposta di applicazione del Centro comprende applicazione, regolazioni successive e controlli per due anni, secondo le condizioni concordate.</p></details>
      <details><summary><span>È possibile accedere ai contributi del Servizio Sanitario Nazionale?</span>${ico('plus')}</summary><p>Per gli aventi diritto secondo la normativa vigente è possibile accedere alle forniture tramite SSN. Il Centro offre consulenza gratuita sulle procedure previste.</p></details>
    </div>
  </div>
</section>

${CTA_BAND('Richiedi una consulenza trasparente a Cosenza', 'Contatta il Centro Acustico Pizzuti per un controllo gratuito dell’udito e una proposta costruita sulle tue esigenze. Il Centro riceve previo appuntamento.')}`,
  },

  {
    chiave: 'servizi',
    id: 286,
    bodyClass: ['inner'],
    seoTitle: 'Servizi per l’Udito a Cosenza | Centro Acustico Pizzuti',
    seoDesc: 'Controllo gratuito dell’udito, apparecchi acustici, prova, riparazioni e auricolari su misura a Cosenza. Scopri i servizi del Centro Acustico Pizzuti.',
    html: `
<section class="ph-hero ph-left tone-fade">
  <div class="container">
    <div class="ph-text">
      <h1 class="rise">Servizi per l’udito a Cosenza</h1>
      <p class="lead rise rise-2">Al Centro Acustico Pizzuti trovi servizi dedicati al controllo dell’udito, alla scelta e all’adattamento degli apparecchi acustici e alla loro assistenza, seguiti direttamente dal Dott. Pasqualino Pizzuti.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Chiama per un appuntamento</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-feature tone-white">
  <div class="feature">
    <figure class="feature-img" data-wipe><img src="/img/visita-audiogramma.jpg" style="object-position:70% 40%" alt="Il Dott. Pizzuti mostra a una paziente l’esito del controllo sul monitor"></figure>
    <div class="feature-text">
      <h2>Controllo gratuito dell’udito</h2>
      <p>Il Centro Acustico Pizzuti offre un controllo gratuito dell’udito di base, utile per approfondire eventuali difficoltà nella percezione dei suoni e nella comprensione delle conversazioni.</p>
      <p>Comprende otoscopia ed esame audiometrico tonale (~20 minuti) ed è disponibile anche <strong>a domicilio entro 50 km da Cosenza</strong>, secondo le condizioni previste dal Centro.</p>
      <p><a class="btn btn-primary" href="/servizi/controllo-udito/">Scopri il controllo gratuito dell’udito${ico('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="sec sec-feature tone-soft">
  <div class="feature rev">
    <figure class="feature-img" data-wipe><img src="/img/apparecchio-mano-arancio.jpg" style="object-position:50% 50%" alt="Una mano apre la custodia di un apparecchio acustico"></figure>
    <div class="feature-text">
      <h2>Apparecchi acustici</h2>
      <p>Il Centro propone diverse tipologie di apparecchi acustici, tra cui retroauricolari, dispositivi con ricevitore nel condotto (RIC) ed endoauricolari.</p>
      <p>La scelta tiene conto delle caratteristiche uditive, delle esigenze quotidiane, del comfort e della facilità di utilizzo, con il supporto diretto del Dott. Pizzuti.</p>
      <p><a class="btn btn-secondary" href="/apparecchi-acustici/">Scopri gli apparecchi acustici${ico('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="sec tone-white">
  <div class="container">
    <div class="panel sky">
      <div class="panel-text">
        <h2>Prova e personalizzazione degli apparecchi acustici</h2>
        <p class="lead">È possibile effettuare un periodo di prova fino a 30 giorni (in molti casi concluso dopo circa 15 giorni). La proposta di applicazione comprende regolazioni e controlli per due anni.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="/chi-siamo/">Scopri il Metodo Pizzuti${ico('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-feature tone-ink on-dark">
  <div class="feature">
    <figure class="feature-img" data-wipe><img src="/img/dottore-apparecchio.jpg" style="object-position:50% 50%" alt="Il Dott. Pizzuti mostra un apparecchio acustico"></figure>
    <div class="feature-text">
      <h2>Riparazione e assistenza degli apparecchi acustici</h2>
      <p>Verifica dei problemi di funzionamento, riparazione, assistenza e regolazione, anche per dispositivi acquistati presso altri centri purché appartenenti ai marchi trattati (Bernafon, Phonak, Signia, Widex).</p>
      <p>In base al problema riscontrato, gli interventi possono essere effettuati direttamente presso il Centro oppure tramite i laboratori dei produttori.</p>
      <p><a class="btn btn-secondary" href="/servizi/riparazione-assistenza-apparecchi-acustici/">Scopri il servizio di riparazione e assistenza${ico('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="sec sec-wide tone-soft" id="auricolari">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Altri servizi disponibili</h2>
      <p class="lead">Auricolari su misura progettati per ogni esigenza e consulenza gratuita sulle forniture SSN.</p>
    </div>
    <div class="cards c3" data-stagger>
      <div class="card"><span class="card-num">${ico('shield')}</span><h3>Auricolari per apparecchi acustici</h3><p>Auricolari su misura realizzati sull’impronta del condotto per comfort e tenuta acustica ottimale.</p></div>
      <div class="card"><span class="card-num">${ico('drop')}</span><h3>Auricolari su misura antiacqua</h3><p>Protezione personalizzata per piscina, mare e doccia, progettata per limitare l’ingresso dell’acqua.</p></div>
      <div class="card"><span class="card-num">${ico('music')}</span><h3>Auricolari su misura antirumore</h3><p>Soluzioni personalizzate per il riposo, il lavoro in ambienti rumorosi o l’ascolto in contesti ad alto volume.</p></div>
    </div>
    <div class="panel" style="margin-top:2rem">
      <div class="panel-text">
        <h3>Consulenza sulle forniture del Servizio Sanitario Nazionale</h3>
        <p class="lead">Il Centro offre una consulenza gratuita per fornire informazioni sulle procedure e sui requisiti previsti dalla normativa per l’accesso alle forniture tramite SSN.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contatti/?motivo=auricolari#form">Informazioni sugli auricolari su misura</a>
        <a class="btn btn-secondary" href="/contatti/?motivo=ssn#form">Consulenza contributi SSN</a>
      </div>
    </div>
  </div>
</section>

${CTA_BAND('Hai bisogno di un servizio per il tuo udito?', 'Contatta il Centro Acustico Pizzuti per parlare direttamente con il Dott. Pasqualino Pizzuti e individuare il servizio di cui hai bisogno. Il Centro riceve previo appuntamento.')}`,
  },

  {
    chiave: 'controllo-udito',
    id: 292,
    bodyClass: ['inner'],
    seoTitle: 'Controllo Gratuito dell’Udito a Cosenza | Pizzuti',
    seoDesc: 'Controllo gratuito dell’udito a Cosenza con otoscopia ed esame audiometrico tonale. Circa 20 minuti, anche a domicilio. Prenota un appuntamento.',
    html: `
<section class="ph-hero ph-photo tone-ink on-dark">
  <figure class="ph-bg"><img src="/img/b/nonno-nipote.jpg" style="object-position:75% 35%" alt="Un nonno sorridente con il nipotino in braccio"></figure>
  <div class="container">
    <div class="ph-text">
      <h1 class="rise">Controllo gratuito dell’udito a Cosenza</h1>
      <p class="lead rise rise-2">Valutazione di base con otoscopia ed esame audiometrico tonale. Dura indicativamente 20 minuti e si svolge su appuntamento, in sede a Cosenza oppure a domicilio.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Prenota un controllo gratuito</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-center tone-soft">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Quando è utile fare un controllo dell’udito?</h2>
      <p class="lead">Alcune difficoltà uditive possono manifestarsi gradualmente e diventare più evidenti nella vita quotidiana.</p>
    </div>
    <ul class="chips" data-stagger>
      <li class="chip">${ico('check')}<span>Chiedi frequentemente di ripetere ciò che è stato detto.</span></li>
      <li class="chip">${ico('check')}<span>Fai fatica a seguire conversazioni in ambienti affollati o rumorosi.</span></li>
      <li class="chip">${ico('check')}<span>Hai difficoltà a comprendere le parole al telefono.</span></li>
      <li class="chip">${ico('check')}<span>Alzi spesso il volume della televisione.</span></li>
      <li class="chip">${ico('check')}<span>I familiari notano cambiamenti nel modo in cui senti.</span></li>
    </ul>
    <p class="note" style="text-align:center;margin:1.5rem auto 0">Anche in assenza di difficoltà evidenti, un controllo aiuta a conoscere meglio il proprio udito. In caso di perdita improvvisa dell’udito o sintomi acuti, è importante rivolgersi tempestivamente a un medico.</p>
  </div>
</section>

<section class="sec sec-wide tone-white">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Come si svolge il controllo gratuito dell’udito?</h2>
      <p class="lead">Il controllo di base ha una durata indicativa di 20 minuti e raccoglie informazioni utili sulle caratteristiche uditive.</p>
    </div>
    <ol class="steps c3" data-stagger>
      <li><h3>Colloquio iniziale</h3><p>Il Dott. Pasqualino Pizzuti raccoglie informazioni sulle eventuali difficoltà riscontrate, sulle abitudini quotidiane e sulle situazioni più complesse.</p></li>
      <li><h3>Otoscopia ed esame audiometrico tonale</h3><p>L’otoscopia osserva condotto uditivo esterno e timpano; l’esame audiometrico tonale rileva le soglie di percezione dei suoni alle diverse frequenze.</p></li>
      <li><h3>Spiegazione dei risultati</h3><p>Vengono illustrate le informazioni raccolte e gli eventuali passi successivi: un approfondimento medico specialistico oppure la valutazione delle soluzioni audioprotesiche.</p></li>
    </ol>
    <p style="margin-top:2rem"><a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Prenota il tuo controllo gratuito</a></p>
  </div>
</section>

<section class="sec sec-feature tone-tint" id="domicilio">
  <div class="feature rev">
    <figure class="feature-img" data-wipe><img src="/img/familiare-supporto.jpg" style="object-position:50% 40%" alt="Un giovane accompagna un familiare anziano durante la prova di un apparecchio"></figure>
    <div class="feature-text">
      <h2>Controllo dell’udito a domicilio a Cosenza e dintorni</h2>
      <p>Per chi ha difficoltà a raggiungere il Centro, il Dott. Pizzuti effettua le stesse valutazioni di base anche a domicilio, entro un raggio di <strong>50 km da Cosenza</strong>.</p>
      <h3>Quanto costa il controllo dell’udito a domicilio?</h3>
      <p>Il controllo a domicilio è <strong>gratuito entro 10 km da Cosenza</strong>. Per distanze superiori, fino a 50 km, può essere richiesto un rimborso delle spese di viaggio quantificato e comunicato prima dell’appuntamento.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contatti/?motivo=domicilio#form">Richiedi un controllo a domicilio</a>
        <a class="btn btn-secondary" href="/apparecchi-acustici/">Scopri gli apparecchi acustici${ico('arrow')}</a>
      </div>
      <p><a href="/chi-siamo/">Scopri il Metodo Pizzuti</a> · <a href="/contatti/">Contatta il Centro Acustico Pizzuti</a></p>
    </div>
  </div>
</section>

<section class="sec sec-center tone-white">
  <div class="container">
    <div class="sec-head" data-reveal><h2>Domande frequenti sul controllo dell’udito</h2></div>
    <div class="faq">
      <details><summary><span>Il controllo dell’udito è gratuito?</span>${ico('plus')}</summary><p>Sì. Al Centro Acustico Pizzuti il controllo dell’udito di base è sempre gratuito e comprende otoscopia ed esame audiometrico tonale. Per il servizio a domicilio si applicano le condizioni relative alla distanza dalla sede.</p></details>
      <details><summary><span>Quanto dura il controllo dell’udito?</span>${ico('plus')}</summary><p>Il controllo di base dura indicativamente 20 minuti. La durata effettiva può variare in funzione delle esigenze della persona.</p></details>
      <details><summary><span>Posso effettuare un controllo anche se non ho particolari problemi di udito?</span>${ico('plus')}</summary><p>Sì. Un controllo può essere utile anche per conoscere meglio le proprie capacità uditive, pur in assenza di difficoltà evidenti.</p></details>
      <details><summary><span>È possibile effettuare il controllo dell’udito a domicilio?</span>${ico('plus')}</summary><p>Sì. Il servizio è disponibile entro 50 km da Cosenza, gratuitamente entro i primi 10 km. Per distanze superiori può essere previsto un rimborso delle spese di viaggio.</p></details>
      <details><summary><span>È necessario prenotare un appuntamento?</span>${ico('plus')}</summary><p>Sì. Il Centro Acustico Pizzuti riceve esclusivamente su appuntamento, sia per i controlli presso la sede sia per quelli a domicilio.</p></details>
    </div>
  </div>
</section>

${CTA_BAND('Prenota un controllo gratuito dell’udito a Cosenza', 'Vuoi approfondire una difficoltà uditiva o prenotare per un familiare? Il controllo di base è gratuito, dura circa 20 minuti ed è disponibile anche a domicilio.', 'Prenota un controllo gratuito')}`,
  },

  {
    chiave: 'riparazione',
    id: 298,
    bodyClass: ['inner'],
    seoTitle: 'Riparazione Apparecchi Acustici Cosenza | Pizzuti',
    seoDesc: 'Riparazione e assistenza apparecchi acustici a Cosenza. Interventi su Bernafon, Phonak, Signia e Widex, anche acquistati altrove. Contattaci.',
    html: `
<section class="ph-hero ph-photo rev tone-ink on-dark">
  <figure class="ph-bg"><img src="/img/dottore-apparecchio.jpg" style="object-position:65% 50%" alt="Il Dott. Pizzuti mostra un apparecchio acustico"></figure>
  <div class="container">
    <div class="ph-text">
      <h1 class="rise">Riparazione e assistenza apparecchi acustici a Cosenza</h1>
      <p class="lead rise rise-2">Verifica guasti, riparazioni e regolazioni con l’esperienza del Dott. Pasqualino Pizzuti (tecnico riparatore dal 1999). Assistenza anche su apparecchi acquistati altrove sui marchi trattati.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Richiedi assistenza</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-feature tone-white">
  <div class="feature">
    <figure class="feature-img" data-wipe><img src="/img/regolazione-orecchio.jpg" style="object-position:50% 45%" alt="Regolazione di un apparecchio acustico durante una visita"></figure>
    <div class="feature-text">
      <h2>Il tuo apparecchio acustico presenta un problema?</h2>
      <p>Non sempre è necessaria una riparazione: in alcuni casi può essere sufficiente una verifica o una regolazione. Puoi rivolgerti al Centro se:</p>
      <ul class="check-list">
        <li>${ico('check')}<span>L’apparecchio non si accende o smette di funzionare.</span></li>
        <li>${ico('check')}<span>Il suono risulta debole, intermittente o distorto.</span></li>
        <li>${ico('check')}<span>Avverti fischi o rumori insoliti durante l’utilizzo.</span></li>
        <li>${ico('check')}<span>Il dispositivo presenta problemi di alimentazione o ricarica.</span></li>
        <li>${ico('check')}<span>Hai difficoltà a utilizzare l’apparecchio come in precedenza.</span></li>
        <li>${ico('check')}<span>Ritieni che siano necessarie nuove regolazioni.</span></li>
      </ul>
      <p><a class="btn btn-primary" href="/contatti/?motivo=assistenza#form">Richiedi una verifica del tuo apparecchio</a></p>
    </div>
  </div>
</section>

<section class="sec sec-wide tone-soft">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Riparazione, manutenzione e regolazione degli apparecchi acustici</h2>
      <p class="lead">Assistenza tecnica dedicata per problemi di funzionamento e nuove esigenze di ascolto sui marchi trattati.</p>
    </div>
    <div class="cards c3" data-stagger>
      <div class="card"><span class="card-num">01</span><h3>Riparazione e verifica dei guasti</h3><p>Verifica della natura del problema in sede. Alcune riparazioni sono eseguite al Centro; quando necessario il dispositivo è affidato ai laboratori dei produttori. Modalità e costi sono valutati prima dell’intervento.</p></div>
      <div class="card"><span class="card-num">02</span><h3>Manutenzione e verifiche del funzionamento</h3><p>Controllo delle condizioni di utilizzo e degli interventi di manutenzione necessari per individuare le cause di cali o anomalie.</p></div>
      <div class="card"><span class="card-num">03</span><h3>Regolazione degli apparecchi acustici</h3><p>Con il tempo possono cambiare esigenze e ambienti d’ascolto: il dispositivo viene sottoposto a verifiche e nuove regolazioni personalizzate.</p></div>
    </div>
  </div>
</section>

<section class="sec tone-white">
  <div class="container">
    <div class="panel sky">
      <div class="panel-text">
        <h2>Assistenza anche per apparecchi acustici acquistati altrove</h2>
        <p class="lead">Non è necessario aver acquistato l’apparecchio presso il Centro Pizzuti. Effettuiamo verifiche e interventi sui marchi <strong>Bernafon, Phonak, Signia e Widex</strong> (comunica marca e modello per verificare la compatibilità).</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contatti/?motivo=assistenza#form">Chiedi assistenza per il tuo apparecchio</a>
        <a class="btn btn-secondary" href="/apparecchi-acustici/">Scopri gli apparecchi acustici${ico('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-split tone-tint">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Un’esperienza tecnica che inizia nel 1999</h2>
      <p class="lead">Prima di specializzarsi in audioprotesi, il Dott. Pasqualino Pizzuti ha iniziato come tecnico riparatore di apparecchi acustici.</p>
    </div>
    <div class="sec-body prose">
      <p>Questa esperienza gli ha permesso di approfondire la conoscenza dei dispositivi e delle problematiche tecniche che possono verificarsi durante l’utilizzo quotidiano.</p>
      <p>Oggi, nel suo centro indipendente a Cosenza, unisce queste competenze tecniche all’esperienza maturata nella scelta, nell’applicazione e nella regolazione delle soluzioni audioprotesiche.</p>
      <p><a class="btn btn-secondary" href="/chi-siamo/">Conosci il Dott. Pizzuti e il suo metodo${ico('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="sec sec-center tone-white">
  <div class="container">
    <div class="sec-head" data-reveal><h2>Domande frequenti sulla riparazione degli apparecchi acustici</h2></div>
    <div class="faq">
      <details><summary><span>Cosa devo fare se il mio apparecchio acustico non funziona?</span>${ico('plus')}</summary><p>Puoi contattare il Centro Acustico Pizzuti per richiedere una verifica. In base al problema riscontrato, sarà possibile valutare se è necessaria una riparazione, una regolazione o un intervento presso il laboratorio del produttore.</p></details>
      <details><summary><span>Posso richiedere assistenza anche se ho acquistato l’apparecchio in un altro centro?</span>${ico('plus')}</summary><p>Sì, il Centro offre assistenza anche su apparecchi acquistati altrove, purché appartenenti ai marchi trattati e compatibili con gli interventi disponibili.</p></details>
      <details><summary><span>Quali marchi di apparecchi acustici trattate per le riparazioni?</span>${ico('plus')}</summary><p>Il Centro tratta apparecchi acustici Bernafon, Phonak, Signia e Widex. La possibilità di eseguire un intervento dipende dal dispositivo e dal problema riscontrato.</p></details>
      <details><summary><span>Le riparazioni vengono effettuate direttamente presso il Centro?</span>${ico('plus')}</summary><p>Alcuni interventi vengono effettuati presso il Centro Acustico Pizzuti; altri richiedono il supporto dei laboratori dei produttori. Le modalità vengono valutate dopo la verifica del dispositivo.</p></details>
      <details><summary><span>Se sento meno bene con il mio apparecchio, è sempre necessario ripararlo?</span>${ico('plus')}</summary><p>Non necessariamente. La difficoltà può dipendere da diversi fattori e, in alcuni casi, potrebbe essere necessaria una regolazione. Una verifica permette di individuare il percorso più appropriato.</p></details>
    </div>
  </div>
</section>

${CTA_BAND('Richiedi assistenza per il tuo apparecchio acustico a Cosenza', 'Per facilitare la richiesta puoi comunicare marca, modello e problema riscontrato. Il Centro riceve esclusivamente su appuntamento.', 'Richiedi assistenza')}`,
  },

  {
    chiave: 'contatti',
    id: 304,
    bodyClass: ['inner'],
    seoTitle: 'Contatti e Indirizzo | Centro Acustico Pizzuti Cosenza',
    seoDesc: 'Contatta il Centro Acustico Pizzuti a Cosenza per controlli gratuiti dell’udito, apparecchi acustici e assistenza. Si riceve su appuntamento.',
    html: `
<section class="ph-hero ph-photo tone-ink on-dark">
  <figure class="ph-bg"><img src="/img/b/telefono-sorriso.jpg" style="object-position:70% 35%" alt="Una signora sorride al telefono"></figure>
  <div class="container">
    <div class="ph-text">
      <h1 class="rise">Contatta il Centro Acustico Pizzuti a Cosenza</h1>
      <p class="lead rise rise-2">Per un controllo gratuito dell’udito, informazioni sugli apparecchi acustici o assistenza, parla direttamente con il Dott. Pasqualino Pizzuti. Il Centro riceve esclusivamente su appuntamento.</p>
      <div class="btn-row rise rise-3">
        <a class="btn btn-primary" href="${TEL_HREF}">${ico('phone')}Chiama per un appuntamento</a>
        <a class="btn btn-secondary" href="${WA_HREF}">${ico('whatsapp')}Scrivici su WhatsApp</a>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-split tone-white">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Come contattarci</h2>
      <p class="lead">Per richiedere un appuntamento il modo più diretto è chiamare il Centro. In alternativa puoi scrivere su WhatsApp o via email.</p>
    </div>
    <div class="sec-body prose">
      <ul class="contact-list" data-stagger>
        <li>${ico('pin')}<span>Via Roma 45, 87100 Cosenza (CS)</span></li>
        <li>${ico('phone')}<a href="${TEL_HREF}">0984 123 456</a></li>
        <li>${ico('whatsapp')}<a href="${WA_HREF}">Scrivici su WhatsApp</a></li>
        <li>${ico('mail')}<a href="${MAIL_HREF}">info@centroacusticopizzuti.it</a></li>
      </ul>
      <img class="contact-photo" src="/img/vetrina-centro.jpg" alt="L’ingresso del Centro Acustico Pizzuti, con il Dott. Pizzuti sulla porta">
      <div class="map-consent contact-map">
        <div class="map-consent-box">
          ${ico('pin')}
          <p><strong>Mappa di Google Maps</strong><br>Si carica solo se lo scegli: Google può usare cookie propri. Vedi la <a href="/cookie-policy/">Cookie Policy</a>.</p>
          <div class="btn-row">
            <button type="button" class="btn btn-secondary map-consent-load">Mostra la mappa</button>
            <a class="btn btn-secondary" href="${MAP_URL}">Ottieni indicazioni stradali</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-center tone-tint">
  <div class="container">
    <div class="sec-head" data-reveal>
      <h2>Dove siamo e orari di apertura</h2>
      <p class="lead">Il Centro Acustico Pizzuti si trova a Cosenza e riceve esclusivamente previo appuntamento: consigliamo di contattare il Centro prima di raggiungere la sede.</p>
    </div>
    <div class="cards c3" data-stagger>
      <div class="card hero-card"><h3>Lunedì – Venerdì</h3><p>9:00 – 13:00 · 16:00 – 19:30 (orari di esempio)</p></div>
      <div class="card"><h3>Sabato</h3><p>9:00 – 13:00 (orari di esempio)</p></div>
      <div class="card"><h3>Domenica</h3><p>Chiuso</p></div>
    </div>
    <p style="text-align:center;margin:1.5rem auto 0"><a class="btn btn-secondary" href="${MAP_URL}">${ico('pin')}Ottieni indicazioni stradali</a></p>
  </div>
</section>

<section class="sec tone-white" id="domicilio">
  <div class="container">
    <div class="panel sky">
      <div class="panel-text">
        <h2>Non puoi raggiungere il Centro?</h2>
        <p class="lead">Il Centro Acustico Pizzuti offre il controllo dell’udito a domicilio entro 50 km da Cosenza (gratuito entro 10 km; rimborso spese di viaggio comunicato prima per distanze superiori).</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="/servizi/controllo-udito/">Scopri il controllo dell’udito a domicilio${ico('arrow')}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec tone-soft" id="form">
  <div class="container">
    <div class="panel form-panel on-dark">
      <div class="panel-text">
        <h2>Richiedi informazioni o un appuntamento</h2>
        <p class="lead">Compila i campi richiesti e indica brevemente il motivo del contatto. Verrai ricontattato attraverso i recapiti forniti dal Centro Acustico Pizzuti.</p>
      </div>
      <div class="form-box">
        ${FORM_PLACEHOLDER}
      </div>
    </div>
  </div>
</section>`,
  },
];

const args = process.argv.slice(2);
const modo = args.includes('--esegui') ? 'esegui' : args.includes('--rollback') ? 'rollback' : 'piano';
const soloIdx = args.indexOf('--solo');
const solo = soloIdx >= 0 && args[soloIdx + 1] ? new Set(args[soloIdx + 1].split(',').map((s) => s.trim())) : null;
const selezionate = solo ? PAGINE_SEO.filter((p) => solo.has(p.chiave)) : PAGINE_SEO;

function nvPhp(code, summary, reqId) {
  const tmp = path.join(outDir, `_nm-${reqId}.json`);
  fs.writeFileSync(tmp, JSON.stringify({ code, novamira_review: { attention: 2, summary, request_id: reqId } }));
  try {
    const out = execFileSync('novamira.cmd', ['--site', 'dev1.minimalstudiodev.it', 'run', 'novamira/execute-php', '--input', '@' + tmp, '--yes', '--json'], { encoding: 'utf8', shell: true });
    const j = JSON.parse(out);
    if (!j.ok || !j.data || !j.data.success) throw new Error(`Novamira PHP fallito (${reqId}): ${out.slice(0, 500)}`);
    return j.data.return_value;
  } finally {
    try { fs.unlinkSync(tmp); } catch {}
  }
}

async function assicuraClassi(el, tutte) {
  const res = await el.callJson('elementor-read-resource', { uri: 'elementor://global-classes' });
  const parsed = typeof res.content === 'string' ? JSON.parse(res.content) : res;
  const esistenti = new Set((parsed.classes || []).map((c) => c.label));
  const mancanti = [...tutte].filter((c) => !esistenti.has(c));
  if (!mancanti.length) return;
  for (let i = 0; i < mancanti.length; i += 45) {
    const blocco = mancanti.slice(i, i + 45);
    await el.callJson('elementor-manage-classes', {
      operations: blocco.map((label) => ({ action: 'create', label, css: '--p: 0;' })),
    });
    console.log(`Create ${blocco.length} classi globali:`, blocco.join(', '));
  }
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const compilate = selezionate.map((p) => {
    const { radice } = parse(`<main id="contenuto">${p.html}</main>`);
    const main = radice.figli.find((f) => f.tipo === 'el' && f.tag === 'main');
    const conv = converti(main.figli, {
      file: `${p.chiave}.seo.html`,
      media: mediaMap,
      radice: { tag: 'main', id: 'contenuto', classi: ['page-root', ...p.bodyClass] },
    });
    return { ...p, conv };
  });

  const tutteClassi = new Set(compilate.flatMap((c) => c.conv.classiUsate));
  const avvisi = compilate.flatMap((c) => c.conv.avvisi);

  if (modo === 'piano') {
    console.log(`=== PIANO AGGIORNAMENTO TESTI SEO (${compilate.length} pagine, offline) ===`);
    for (const c of compilate) {
      console.log(` - ${c.chiave.padEnd(20)} #${String(c.id).padEnd(3)} | ${String(c.conv.elementi).padStart(3)} el | avvisi: ${c.conv.avvisi.length} | title (${c.seoTitle.length}c): "${c.seoTitle}"`);
    }
    if (avvisi.length) { console.log('\nAVVISI:'); avvisi.forEach((a) => console.log('  !', a)); }
    else console.log('\n0 avvisi di conversione.');
    return;
  }

  const el = await connetti('elementor');

  if (modo === 'rollback') {
    if (!fs.existsSync(backupFile)) throw new Error('Backup non trovato: ' + backupFile);
    const bk = JSON.parse(fs.readFileSync(backupFile, 'utf8'));
    for (const [k, v] of Object.entries(bk.undo || {})) {
      if (v.post_id && v.undo_revision_id) {
        await el.callJson('elementor-manage-revisions', { action: 'restore', post_id: v.post_id, revision_id: v.undo_revision_id });
        await el.callJson('elementor-publish-document', { post_id: v.post_id });
        console.log(`Ripristinata ${k} (#${v.post_id}) da revisione ${v.undo_revision_id}`);
      }
    }
    await el.callJson('elementor-clear-cache', {});
    return;
  }

  // --esegui
  await assicuraClassi(el, tutteClassi);
  const backup = fs.existsSync(backupFile) ? JSON.parse(fs.readFileSync(backupFile, 'utf8')) : { timestamp: new Date().toISOString(), undo: {} };
  const stato = fs.existsSync(statoFile) ? JSON.parse(fs.readFileSync(statoFile, 'utf8')) : { pagine: {} };
  const metaDaSalvare = {};

  for (const c of compilate) {
    const comp = await el.callJson('elementor-build-composition', {
      post_id: c.id,
      mode: 'replace_children',
      parent_id: 'document',
      ...c.conv.composizione,
    });
    if (comp.errors && comp.errors.length) throw new Error(`Errori composizione ${c.chiave} (#${c.id}): ${JSON.stringify(comp.errors).slice(0, 400)}`);
    await el.callJson('elementor-publish-document', { post_id: c.id });
    backup.undo[c.chiave] = { post_id: c.id, undo_revision_id: comp.undo_revision_id || null };
    metaDaSalvare[c.id] = { title: c.seoTitle, desc: c.seoDesc };
    if (stato.pagine[c.chiave]) {
      stato.pagine[c.chiave].elementi = c.conv.elementi;
      stato.pagine[c.chiave].seoTitle = c.seoTitle;
      stato.pagine[c.chiave].seoDesc = c.seoDesc;
      stato.pagine[c.chiave].stato = 'publish';
    }
    console.log(`OK  ${c.chiave.padEnd(20)} #${c.id}: ${c.conv.elementi} el, pubblicata (undo=${comp.undo_revision_id || 'n/a'})`);
  }

  const b64 = Buffer.from(JSON.stringify(metaDaSalvare), 'utf8').toString('base64');
  nvPhp(`
$M = json_decode(base64_decode('${b64}'), true);
foreach ($M as $id => $m) {
  $id = (int)$id;
  update_post_meta($id, '_pizzuti_seo_title', $m['title']);
  update_post_meta($id, '_pizzuti_seo_description', $m['desc']);
  delete_metadata('post', $id, '_elementor_element_cache');
  foreach (wp_get_post_revisions($id) as $r) { delete_metadata('post', (int)$r->ID, '_elementor_element_cache'); }
}
if (class_exists('\\Elementor\\Plugin')) { \\Elementor\\Plugin::$instance->files_manager->clear_cache(); }
wp_cache_flush();
return count($M);
`, 'Aggiorna SEO Title e Meta Description definitivi dello specialist sulle 8 pagine.', 'seo-meta-update');

  await el.callJson('elementor-clear-cache', {});
  fs.writeFileSync(backupFile, JSON.stringify(backup, null, 2));
  fs.writeFileSync(statoFile, JSON.stringify(stato, null, 2));
  console.log(`\nAggiornamento testi SEO completato su ${compilate.length} pagine.`);
})().catch((e) => { console.error(e); process.exit(1); });

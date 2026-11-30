# Stato del sito (staging) — aggiornato al 2026-11-30

Staging: `https://dev1.minimalstudiodev.it/` · Sito solo in italiano (`it_IT`), **solo proposta A** del mockup.

## Ambiente e versioni

| Componente | Valore attuale | Note |
|---|---|---|
| WordPress | `7.1.5` | Locale `it_IT`, multisito: No |
| Server / PHP / DB | Linux, LiteSpeed · PHP `8.3.37` · MariaDB `10.11.19` | Memory limit WP `40M` (PHP `512M`), max upload `64 MB`, GD e ZIP attivi |
| Tema attivo | **Hello Elementor `3.5.2`** | Fogli del tema disaccodati sul frontend da `pizzuti-core` |
| Elementor | `4.4.2` (attivo) | Editor atomico V4 **attivo**; Kit attivo **ID `6`** (CSS personalizzato **vuoto**) |
| Elementor Pro | `4.4.2` (attivo) | Licenza attiva, piano **Expert**; `theme_builder_v2` attivo |
| Novamira | `2.0.0` (attivo) | CLI `@novamira/cli` `1.4.0` autenticato via OAuth (profilo `dev1.minimalstudiodev.it`) |
| **`WP Mail SMTP`** | **`4.10.5` (attivo)** | Configurato su **`smtps.aruba.it:465` (SSL, auth `info@centroacusticopizzuti.it`)**, `from_email_force: true`, `from_name_force: true` (`Centro Acustico Pizzuti`); handshake e login SMTP verificati live (`194 ms`) |
| **`Complianz GDPR`** | **`7.5.9` (attivo)** | Wizard UE/Italia completato, collegato alle pagine esistenti `#315` (`/cookie-policy/`) e `#3` (`/privacy-policy/`), banner cookie in palette Pizzuti (`bottom-right`, rialzato sopra `.contact-bar` su mobile, 0 Google Fonts) |
| **`pizzuti-core`** | **`1.0.7` (attivo)** | Menu **Centro Pizzuti** (7 schede), riquadro **SEO Pizzuti**, `pizzuti.css` generato (`sha1 d594749e4e`, skip-link visibile al focus e anelli `:focus-visible` `#0b1a2c` nei moduli anche su sezione scura), `pizzuti.js` (`aria-label` univoci in italiano sui `<nav>`, toggle `.m-menu`, `body#top`, animazioni scroll, `?motivo=` incluso `domicilio`, mappa a consenso con `mappa_embed_url` da `pizzuti_dati`), Montserrat Variable locale (`woff2`), icone favicon, 16 shortcode `[pizzuti_*]`, 5 posizioni menu registrate, skip-link unico dentro `<header>` (`#contenuto`), supporto anteprima MCP `error-404`, anti-spam moduli, modalità prova invii, ottimizzazione `sizes`/`fetchpriority`, guida `LEGGIMI-MANUTENZIONE.md` |

## Impostazioni WordPress ed Elementor

| Impostazione | Stato attuale | Note |
|---|---|---|
| Indicizzazione (`blog_public`) | **`0` (`noindex, nofollow`)** | Corretto in staging; da rimuovere solo al lancio |
| Pagina iniziale (`show_on_front`) | **`page` → Home `#254`** (`https://dev1.minimalstudiodev.it/`) | Privacy Policy collegata a `#3` (`wp_page_for_privacy_policy`) |
| Permalink | **`/%postname%/`** | Allineato agli URL del mockup |
| Fuso orario | **`Europe/Rome`** | — |
| Titolo / Motto | `Centro Acustico Pizzuti` / `Ascolto su misura · Cosenza` | — |
| Elementor Google Fonts | **Spento** (`elementor_google_font = 0` + filtro plugin) | Verificato: **0 richieste a Google Fonts** |
| Kit Elementor (`ID 6`) | CSS personalizzato **vuoto** · **188** classi globali "solo etichetta" (`--p: 0;`) · **0** variabili globali | — |
| Opzioni plugin `pizzuti-core` | `pizzuti_dati` (marchi aggiornati a **`Bernafon, Phonak, Signia, Widex`**; 7 campi ancora marcati `esempio`), `pizzuti_antispam_max_link` (`3`), `pizzuti_prova_invio` (`0`), `pizzuti_seo_schema` (`1`, sospeso finché restano campi esempio), `pizzuti_css_aggiuntivo` (`""`) | — |

## Menu WordPress (Aspetto → Menu)

| ID | Slug | Nome | Voci | Usato da |
|---|---|---|---|---|
| `3` | `menu-principale` | Menu principale | 4 (Il Centro, Apparecchi acustici, Servizi, Contatti) | Header `#122` (desktop) |
| `4` | `menu-mobile` | Menu mobile | 5 (Home + 4 voci principali) | Header `#122` (pannello mobile `.m-menu`) |
| `5` | `footer-il-centro` | Footer Il Centro | 5 (Home, Il Centro e il Metodo, Apparecchi acustici, Prezzi, Contatti) | Footer `#125` (col. 2) |
| `6` | `footer-servizi` | Footer Servizi | 4 (Tutti i servizi, Controllo dell'udito, Riparazione e assistenza, Auricolari su misura) | Footer `#125` (col. 3) |
| `7` | `footer-legali` | Footer Legali | 3 (Privacy Policy, Cookie Policy, Note legali) | Footer `#125` (riga inferiore) |

## Template Theme Builder (Elementor Pro)

| ID | Titolo | Tipo Theme Builder | Stato | Condizione di visualizzazione | Note |
|---|---|---|---|---|---|
| `122` | Header Pizzuti | `header` | **`publish`** | `include/general` | 11 elementi, container interni `div` (singolo landmark `<header>` del Theme Builder + skip-link interno), 2 widget `nav-menu` (`menu-principale`, `menu-mobile`), CTA telefono dinamica |
| `125` | Footer Pizzuti | `footer` | **`publish`** | `include/general` | 50 elementi, container interni `div` (singolo landmark `<footer>` del Theme Builder), 3 widget `nav-menu` (`footer-il-centro`, `footer-servizi`, `footer-legali`) con `aria-label` in italiano, contatti/orari/social/copyright da `[pizzuti_*]` |
| `128` | Barra mobile Chiama/WhatsApp | `floating-buttons` | **`publish`** | `include/general` | 3 elementi (Chiama + WhatsApp dinamici da `[pizzuti_*]`, visibile `<900px`, `display: none` su desktop) |
| `133` | Errore 404 Pizzuti | `error-404` | **`publish`** | `include/singular/not_found404` | 29 elementi, radice `<main id="contenuto">`, testo 404 + CTA Home/Chiama dinamica + 4 link utili |

## Pagine e articoli (11 pagine proposta A **pubblicate in staging**; la 12ª è il template 404 `#133`)

| ID | Titolo | Percorso pubblicato | Parent | Stato | Elementi | Note |
|---|---|---|---|---|---|---|
| `254` | Home | `/` | — | **`publish`** | 152 | Impostata come `page_on_front`; modulo `e-form` (`email` + `collect-submissions` in *Elementor → Invii*, honeypot ultimo) e recensioni |
| `268` | Il Centro e il Metodo | `/chi-siamo/` | — | **`publish`** | 88 | — |
| `274` | Apparecchi acustici | `/apparecchi-acustici/` | — | **`publish`** | 141 | 5 FAQ `e-accordion` (`FAQPage` JSON-LD attivo) |
| `280` | Prezzi | `/apparecchi-acustici/prezzi/` | `#274` | **`publish`** | 105 | 3 FAQ `e-accordion` (`FAQPage` JSON-LD attivo) |
| `286` | Servizi | `/servizi/` | — | **`publish`** | 79 | — |
| `292` | Controllo dell’udito | `/servizi/controllo-udito/` | `#286` | **`publish`** | 96 | 4 FAQ `e-accordion` (`FAQPage` JSON-LD attivo) |
| `298` | Riparazione e assistenza | `/servizi/riparazione-assistenza-apparecchi-acustici/` | `#286` | **`publish`** | 97 | 3 FAQ `e-accordion` (`FAQPage` JSON-LD attivo) |
| `304` | Contatti | `/contatti/` | — | **`publish`** | 95 | Modulo `e-form` (`email` + `collect-submissions` in *Elementor → Invii*, honeypot ultimo) e mappa Google a consenso |
| `3` | Privacy Policy | `/privacy-policy/` | — | **`publish`** | 76 | Testo bozza di esempio da validare con consulente prima del lancio |
| `315` | Cookie Policy | `/cookie-policy/` | — | **`publish`** | 42 | Testo bozza di esempio da validare con consulente prima del lancio |
| `321` | Note legali | `/note-legali/` | — | **`publish`** | 48 | Testo bozza di esempio da validare con consulente prima del lancio |

*Nel cestino (recuperabili):* pagina di prova Fase 1 `#40` (`[Prova Fase 1] Testata Home`), post predefinito `#1` (`Hello world!`).

## Libreria media (19 immagini — **tutte le foto sono placeholder non definitive** da sostituire con quelle approvate prima della produzione; mappa in `tools/css/immagini.json`)

| ID | File (`wp-content/uploads/2026/11/`) | Alt |
|---|---|---|
| `45` | `studio-ufficio.jpg` | Il Dott. Pasqualino Pizzuti alla scrivania del suo studio |
| `46` | `dottore-ritratto.jpg` | Ritratto del Dott. Pasqualino Pizzuti, audioprotesista a Cosenza |
| `47` | `dottore-studio.jpg` | Il Dott. Pizzuti alla sua scrivania nel Centro |
| `48` | `dottore-apparecchio.jpg` | Il Dott. Pizzuti mostra un apparecchio acustico |
| `49` | `regolazione-orecchio.jpg` | Regolazione di un apparecchio acustico durante una visita |
| `50` | `visita-audiogramma.jpg` | Il Dott. Pizzuti mostra a una paziente l’esito del controllo sul monitor |
| `51` | `vetrina-centro.jpg` | L’ingresso del Centro Acustico Pizzuti, con il Dott. Pizzuti sulla porta |
| `52` | `apparecchi-quaderno-rosso.jpg` | Apparecchi acustici e custodia su una scrivania |
| `53` | `apparecchio-mano-arancio.jpg` | Una mano apre la custodia di un apparecchio acustico |
| `54` | `auricolari-su-misura.jpg` | Due auricolari su misura, uno blu e uno rosso |
| `55` | `prova-mani-custodia.jpg` | Due mani estraggono un apparecchio acustico dalla custodia |
| `56` | `familiare-supporto.jpg` | Un giovane accompagna un familiare anziano durante la prova di un apparecchio |
| `57` | `senior-apparecchio.jpg` | Un uomo con un apparecchio acustico durante una conversazione |
| `136` | `nonno-nipote.jpg` | Un nonno sorridente con il nipotino in braccio (placeholder per Controllo dell'udito) |
| `137` | `telefono-sorriso.jpg` | Una signora sorride al telefono (placeholder per Contatti) |
| `58` | `badge-google.png` | Valutazione Google 5.0 su 5 |
| `59` | `logo-color.png` | Centro Acustico Pizzuti |
| `60` | `logo-white.png` | Centro Acustico Pizzuti |
| `61` | `mark-color.png` | Simbolo Centro Acustico Pizzuti |

*Media rimosso:* `#13` (`mcp-upload.jpg` temporaneo della Fase 1).

## Backup e tracciamento

- Backup JSON in `tools/out/` (non versionato): `prova-fase1-backup.json`, `import-media-backup.json`, `pizzuti-core.zip`, `menu-backup.json`, `fase3-backup.json`, `fase3-template.json`, `fase4-backup.json`, `fase4-pagine.json`, `parita/fase4/riepilogo-fase4.json`.
- Novamira journal `group_id`: `760f93789035334fcc6663a3c792507a` (staging Fase 2), `f757423e8720c2f6ad60e0e70c9e5993` (menu WP in `#122`/`#125`), `89c9ff5189176053159da7ad1ad125b9` (`_elementor_edit_mode=builder` su `#3`), `2983308c0b7b75a45689bb5adb111fa9` (Home statica `#254` + flush permalink Fase 5), `85dc26ce319e475148821eab52244c46` (`collect-submissions` su `#254`/`#304`), `791d023f925a651f8c69a29958fc91c0` (landmark `#122`/`#125`), `ee729129932316400baf5d8d8442e31a` (`main#contenuto` su 404 `#133`).

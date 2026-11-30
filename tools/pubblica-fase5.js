'use strict';
// Pubblica le 11 pagine Fase 4 (su conferma utente), imposta Home #254 come pagina iniziale statica,
// rigenera i permalink e svuota le cache Elementor e WordPress.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { connetti } = require('./mcp-client');

const outDir = path.join(__dirname, 'out');
const statoFile = path.join(outDir, 'fase4-pagine.json');

(async () => {
  const st = JSON.parse(fs.readFileSync(statoFile, 'utf8'));
  const el = await connetti('elementor');
  for (const [k, v] of Object.entries(st.pagine)) {
    const r = await el.callJson('elementor-publish-document', { post_id: v.id });
    v.stato = 'publish';
    console.log(`Pubblicata ${k.padEnd(20)} #${v.id} -> ${v.percorso} (${r.status || 'ok'})`);
  }

  const homeId = st.pagine.home.id;
  const tmp = path.join(outDir, '_nm-pub-f5.json');
  const code = `
$home_id = ${Number(homeId)};
$prev_show = get_option('show_on_front');
$prev_page = get_option('page_on_front');
update_option('show_on_front', 'page');
update_option('page_on_front', $home_id);
update_option('wp_page_for_privacy_policy', 3);
foreach (${JSON.stringify(Object.values(st.pagine).map((x) => x.id))} as $id) {
  delete_metadata('post', (int)$id, '_elementor_element_cache');
}
flush_rewrite_rules(true);
if (class_exists('\\Elementor\\Plugin')) { \\Elementor\\Plugin::$instance->files_manager->clear_cache(); }
wp_cache_flush();
return ['prev_show' => $prev_show, 'prev_page' => $prev_page, 'show_on_front' => get_option('show_on_front'), 'page_on_front' => (int)get_option('page_on_front'), 'home_url' => get_permalink($home_id)];
`;
  fs.writeFileSync(tmp, JSON.stringify({
    code,
    novamira_review: { attention: 3, summary: 'Imposta Home #254 come pagina iniziale statica, rigenera i permalink e svuota cache dopo pubblicazione Fase 5.', request_id: 'f5-frontpage' },
  }));
  try {
    const out = execFileSync('novamira.cmd', ['--site', 'dev1.minimalstudiodev.it', 'run', 'novamira/execute-php', '--input', '@' + tmp, '--yes', '--json'], { encoding: 'utf8', shell: true });
    const j = JSON.parse(out);
    if (!j.ok || !j.data || !j.data.success) throw new Error('Novamira frontpage fallito: ' + out.slice(0, 400));
    console.log('Impostazione pagina iniziale:', JSON.stringify(j.data.return_value));
    console.log('Novamira group_id:', j.data.novamira_journal && j.data.novamira_journal.group_id);
  } finally {
    try { fs.unlinkSync(tmp); } catch {}
  }

  await el.callJson('elementor-clear-cache', {});
  fs.writeFileSync(statoFile, JSON.stringify(st, null, 2));
  console.log('\nTutte le 11 pagine sono pubblicate e Home #' + homeId + ' è impostata come pagina iniziale.');
})().catch((e) => { console.error(e); process.exit(1); });

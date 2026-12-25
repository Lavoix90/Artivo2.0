/* ============================================================
   ARTIVO — studio.js v3
   Studio multi-pistes : qualité pro, auto-tune, FX complets, paroles
   ============================================================ */

/* ---------- CSS ---------- */
const _stCSS = document.createElement('style');
_stCSS.textContent = `
.studio-layout{display:grid;grid-template-columns:260px 1fr;gap:16px;margin-bottom:22px}
.studio-beats{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;max-height:480px;overflow-y:auto}
.studio-beats h3{font-size:10px;margin-bottom:10px;color:var(--gold-d);text-transform:uppercase;letter-spacing:.08em;font-weight:600;font-family:'Inter',sans-serif}
.studio-beat-item{padding:10px;border-radius:10px;cursor:pointer;border:1px solid transparent;margin-bottom:5px;transition:.15s}
.studio-beat-item:hover{background:#faf8f3}
.studio-beat-item.active{background:rgba(201,169,97,.15);border-color:var(--gold)}
.studio-beat-item .t{font-size:13px;font-weight:500}
.studio-beat-item .s{font-size:11px;color:var(--muted);margin-top:2px}
.studio-main{background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px;display:flex;flex-direction:column;align-items:center;min-height:480px}
.studio-empty{color:var(--muted);font-size:13px;padding:30px;text-align:center}
.studio-now{font-family:'Playfair Display',serif;font-size:22px;margin-bottom:4px;text-align:center}
.studio-now-sub{color:var(--muted);font-size:12px;margin-bottom:18px;text-align:center}
.studio-countdown{font-family:'Playfair Display',serif;font-size:90px;color:var(--gold);line-height:1}
.studio-timer{font-family:'Playfair Display',serif;font-size:46px;margin-bottom:4px}
.studio-progress{width:100%;max-width:340px;height:6px;background:#eee;border-radius:3px;overflow:hidden;margin-top:10px}
.studio-progress-fill{height:100%;width:0;background:linear-gradient(90deg,#d4af37,#c9a961);transition:width .3s}
.studio-record-btn{width:100px;height:100px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;font-size:14px;font-weight:600;box-shadow:0 16px 40px -12px rgba(201,169,97,.7);display:grid;place-items:center;line-height:1.2;margin:12px auto}
.studio-record-btn:hover{transform:scale(1.05)}
.studio-record-btn:active{transform:scale(.97)}
.studio-layers{width:100%;margin:14px 0}
.studio-layer-card{background:#faf8f3;border-radius:10px;padding:10px 12px;margin-bottom:6px;border:1px solid transparent;transition:.15s}
.studio-layer-card:hover{border-color:var(--line)}
.studio-layer-head{display:flex;align-items:center;gap:8px}
.studio-layer-head .n{font-weight:600;color:var(--gold-d);font-size:12px;min-width:60px}
.studio-layer-head .d{color:var(--muted);font-size:12px;flex:1}
.studio-layer-head button{padding:4px 8px;border-radius:6px;font-size:12px;cursor:pointer;border:none;background:transparent;color:var(--muted)}
.studio-layer-head button:hover{background:#fff}
.studio-layer-head .play-l{color:var(--gold-d);font-size:13px}
.studio-layer-head .del-l{color:#c0392b}
.studio-fx-toggle{font-size:11px;color:var(--gold-d);cursor:pointer;padding:2px 8px;border-radius:6px;border:1px solid var(--line);background:#fff}
.studio-fx-panel{margin-top:10px;padding-top:10px;border-top:1px solid rgba(201,169,97,.2);display:none}
.studio-fx-panel.show{display:block}
.fx-row{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:12px}
.fx-row label{min-width:70px;color:var(--muted)}
.fx-row input[type=range]{flex:1;accent-color:#c9a961}
.fx-row .val{min-width:44px;text-align:right;font-weight:600;color:var(--gold-d)}
.fx-row .val-big{min-width:44px;text-align:right;font-weight:600;color:#c0392b;font-size:11px}
.fx-check{display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;padding:4px 0}
.fx-check input{width:auto}
.fx-presets{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.fx-preset{padding:5px 10px;border-radius:14px;font-size:11px;background:#fff;border:1px solid var(--line);cursor:pointer;font-weight:500;color:var(--ink)}
.fx-preset:hover{background:rgba(201,169,97,.15);border-color:var(--gold)}
.studio-actions{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;justify-content:center}
.studio-lyrics{width:100%;margin-top:18px}
.studio-lyrics label{display:block;font-size:12px;font-weight:600;color:var(--gold-d);margin-bottom:6px;text-transform:uppercase;letter-spacing:.08em}
.studio-lyrics textarea{width:100%;border:1px solid var(--line);border-radius:10px;padding:12px;font-size:14px;min-height:100px;font-family:inherit;line-height:1.5;background:#faf8f3;resize:vertical}
.studio-lyrics textarea:focus{background:#fff;border-color:var(--gold);outline:none}
.studio-mix-bar{width:100%;max-width:520px;background:#faf8f3;border-radius:10px;padding:14px;margin-top:14px}
.studio-slider-row{display:flex;align-items:center;gap:10px;margin-bottom:10px;font-size:13px}
.studio-slider-row label{min-width:70px;color:var(--muted)}
.studio-slider-row input[type=range]{flex:1;accent-color:#c9a961}
.studio-slider-row .val{min-width:42px;text-align:right;font-weight:600;color:var(--gold-d)}
.studio-gallery{background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px}
.studio-gallery h3{font-size:17px;margin-bottom:14px}
.studio-rec{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #f0ede5;flex-wrap:wrap}
.studio-rec:last-child{border:none}
.studio-rec .avatar{width:38px;height:38px;font-size:13px;background-size:cover;background-position:center;flex-shrink:0}
.studio-rec .info{flex:1;min-width:180px}
.studio-rec .t{font-size:14px;font-weight:500}
.studio-rec .s{font-size:11px;color:var(--muted)}
.studio-rec .rec-lyrics{font-size:12px;color:#444;white-space:pre-wrap;margin-top:6px;padding:8px;background:#faf8f3;border-radius:6px;font-family:inherit;max-height:100px;overflow-y:auto}
.studio-rec audio{max-width:220px}
.studio-rec .rec-actions{display:flex;gap:4px;flex-shrink:0}
.studio-rec .rec-actions button{width:32px;height:32px;border-radius:50%;font-size:14px}
.studio-rec .rec-actions .share{color:var(--gold-d);background:rgba(201,169,97,.15)}
.studio-rec .rec-actions .del{color:#c0392b}
.studio-rec .rec-actions .del:hover{background:#fdecea}
.studio-listen-count{font-size:11px;color:var(--muted);margin-left:4px}
.studio-processing{text-align:center;padding:30px 10px}
.studio-processing .spinner{width:44px;height:44px;border:4px solid rgba(201,169,97,.25);border-top-color:#c9a961;border-radius:50%;animation:stspin 1s linear infinite;margin:0 auto 14px}
@keyframes stspin{to{transform:rotate(360deg)}}
.studio-processing .pmsg{font-size:13px;color:var(--muted)}
@media(max-width:900px){
  .studio-layout{grid-template-columns:1fr}
  .studio-beats{max-height:160px}
  .studio-record-btn{width:88px;height:88px;font-size:13px}
  .studio-timer{font-size:40px}
  .studio-countdown{font-size:68px}
  .studio-rec audio{width:100%;max-width:100%}
}
`;
document.head.appendChild(_stCSS);

/* ---------- Injection du panneau ---------- */
(function rebuildStudioPanel(){
  const panel = document.getElementById('panel-studio');
  const nav = document.querySelector('.nav-item[data-tab="studio"]');
  if (!nav) {
    const foot = document.querySelector('.sidebar-foot');
    if (foot) foot.insertAdjacentHTML('beforebegin', `
      <div class="nav-item" data-tab="studio" onclick="switchTab('studio')">
        <span class="ic">🎙️</span><span class="label">Studio</span>
      </div>`);
  }
  const content = document.querySelector('.content');
  if (content && !document.getElementById('panel-studio')) {
    content.insertAdjacentHTML('beforeend', `
      <div class="tab-panel" id="panel-studio"></div>`);
  }
  const p = document.getElementById('panel-studio');
  if (p) {
    p.innerHTML = `
      <div class="page-head"><h2>Studio d'enregistrement</h2><p>Enregistre ta voix sur un beat avec des effets pro : auto-tune, EQ, reverb, compresseur.</p></div>
      <div class="studio-layout">
        <div class="studio-beats" id="studio-beats-list"><h3>Instrumentaux disponibles</h3></div>
        <div class="studio-main" id="studio-main"><div class="studio-empty">← Choisis un instrumental pour commencer</div></div>
      </div>
      <div class="studio-gallery">
        <h3>Tes enregistrements &amp; ceux de la communauté</h3>
        <div id="studio-gallery-list"><p class="muted">Chargement…</p></div>
      </div>
    `;
  }
})();

/* ---------- État ---------- */
const _st = {
  selectedBeatId: null,
  recording: false,
  layers: [],
  beatBuffer: null,
  beatUrlLoaded: null,
  audioCtx: null,
  mediaRecorder: null,
  chunks: [],
  beatSource: null,
  layerSources: [],
  micStream: null,
  monitorCtx: null,
  startTime: 0,
  timerInterval: null,
  countdownInterval: null,
  recordings: [],
  listens: {},
  beatVolume: 0.7,
  masterVoiceVolume: 1.0,
  exporting: false,
  playingLayerIdx: null,
  playingAudioEl: null,
  playingCtx: null,
  lyrics: '',
  lyricsBeatId: null
};

/* ---------- Presets FX ---------- */
const FX_PRESETS = {
  natural: { label:'Naturelle',   pitch:0, autotune:0,   gain:1.0, reverb:0,   reverbSize:2.0, delay:0,   delayTime:0.25, delayFeedback:0.3, eqLow:0,   eqMid:0,   eqHigh:0,   comp:false, compAmount:4 },
  rap:     { label:'Rap',         pitch:0, autotune:0,   gain:1.0, reverb:0,   reverbSize:1.5, delay:0,   delayTime:0.2,  delayFeedback:0.25,eqLow:2,   eqMid:0,   eqHigh:3,   comp:true,  compAmount:4 },
  chant:   { label:'Chant',       pitch:0, autotune:0,   gain:1.0, reverb:0.2, reverbSize:2.5, delay:0,   delayTime:0.25, delayFeedback:0.3, eqLow:0,   eqMid:0,   eqHigh:1,   comp:true,  compAmount:3 },
  at_lite: { label:'Auto-tune léger', pitch:0, autotune:0.5, gain:1.0, reverb:0.15,reverbSize:2.5, delay:0,   delayTime:0.25, delayFeedback:0.3, eqLow:0,   eqMid:0,   eqHigh:1,   comp:true,  compAmount:3 },
  at_fort: { label:'Auto-tune fort',  pitch:0, autotune:0.95,gain:1.0, reverb:0.2, reverbSize:2.5, delay:0.05,delayTime:0.25, delayFeedback:0.35,eqLow:0,   eqMid:0,   eqHigh:0,   comp:true,  compAmount:4 },
  retro:   { label:'Rétro',       pitch:0, autotune:0.6, gain:1.0, reverb:0.35,reverbSize:3.0, delay:0.25,delayTime:0.3,  delayFeedback:0.4, eqLow:2,   eqMid:1,   eqHigh:-2,  comp:true,  compAmount:4 },
  chip:    { label:'Chipmunk',    pitch:5, autotune:0.7, gain:1.0, reverb:0.1, reverbSize:2.0, delay:0,   delayTime:0.25, delayFeedback:0.3, eqLow:-2,  eqMid:0,   eqHigh:2,   comp:true,  compAmount:3 },
  low:     { label:'Voix grave',  pitch:-4,autotune:0.6, gain:1.05,reverb:0.15,reverbSize:2.5, delay:0,   delayTime:0.25, delayFeedback:0.3, eqLow:2,   eqMid:-1,  eqHigh:0,   comp:true,  compAmount:3 }
};

function defaultFX(){ return { ...FX_PRESETS.natural, label:undefined }; }

/* ---------- Init ---------- */
async function initStudioTabV3(){
  await refreshStudioBeatsV3();
  await loadStudioRecordingsV3();
  renderStudioBeatsV3();
  renderStudioMainV3();
}
window.initStudioTab = initStudioTabV3;

async function refreshStudioBeatsV3(){
  const { data } = await sb.from('beats').select('*').order('created_at');
  if (data) state.beats = data;
}

/* ---------- Rendu beats ---------- */
function renderStudioBeatsV3(){
  const c = document.getElementById('studio-beats-list');
  if (!c) return;
  const beats = state.beats || [];
  c.innerHTML = `<h3>Instrumentaux (${beats.length})</h3>` + (beats.length
    ? beats.map(b => `
      <div class="studio-beat-item ${_st.selectedBeatId === b.id ? 'active' : ''}" onclick="studioSelectBeatV3('${b.id}')">
        <div class="t">${esc(b.title)}</div>
        <div class="s">${esc(b.genre || '')} · ${b.bpm || ''} BPM · ${esc(b.dur || '')}</div>
      </div>`).join('')
    : '<p class="muted">Aucun instrumental.</p>');
}

window.studioSelectBeatV3 = function(id){
  if (_st.recording || _st.exporting) return;
  if (_st.layers.length > 0 && !confirm('Changer d\'instrumental efface tes couches enregistrées. Continuer ?')) return;
  stopAllStudioPlayback();
  _st.layers = [];
  _st.beatBuffer = null;
  _st.beatUrlLoaded = null;
  _st.selectedBeatId = id;
  renderStudioBeatsV3();
  renderStudioMainV3();
};

/* ---------- Rendu main ---------- */
function renderStudioMainV3(){
  const main = document.getElementById('studio-main');
  if (!main) return;
  const beat = (state.beats || []).find(b => b.id === _st.selectedBeatId);

  if (_st.exporting) {
    main.innerHTML = `
      <div class="studio-processing">
        <div class="spinner"></div>
        <div class="pmsg" id="studio-processing-msg">Traitement…</div>
      </div>`;
    return;
  }

  if (!beat) {
    main.innerHTML = '<div class="studio-empty">← Choisis un instrumental pour commencer</div>';
    return;
  }

  if (_st.recording) {
    main.innerHTML = `
      <div class="studio-now">🔴 Enregistrement…</div>
      <div class="studio-now-sub">${esc(beat.title)}</div>
      <div class="studio-timer" id="studio-timer">0:00</div>
      <div class="studio-progress"><div class="studio-progress-fill" id="studio-progress-fill"></div></div>
      <div class="studio-actions">
        <button class="btn btn-gold" onclick="studioStopRecordingV3()">⏹ Arrêter</button>
      </div>`;
    return;
  }

  const layersHtml = _st.layers.length ? `
    <div class="studio-layers">
      ${_st.layers.map((l, i) => renderLayerCard(l, i)).join('')}
    </div>` : '';

  const lyricsHtml = `
    <div class="studio-lyrics">
      <label>✍️ Paroles (optionnel)</label>
      <textarea id="studio-lyrics-input" placeholder="Écris tes paroles ici…" oninput="studioSaveLyricsDraft()">${esc(_st.lyrics || '')}</textarea>
    </div>`;

  const mixBar = _st.layers.length ? `
    <div class="studio-mix-bar">
      <div class="studio-slider-row">
        <label>🔊 Beat</label>
        <input type="range" min="0" max="100" value="${Math.round(_st.beatVolume*100)}" oninput="studioSetBeatVolV3(this.value)">
        <span class="val" id="beat-vol-val">${Math.round(_st.beatVolume*100)}%</span>
      </div>
      <div class="studio-slider-row">
        <label>🎤 Master voix</label>
        <input type="range" min="0" max="150" value="${Math.round(_st.masterVoiceVolume*100)}" oninput="studioSetMasterVoiceVolV3(this.value)">
        <span class="val" id="voice-vol-val">${Math.round(_st.masterVoiceVolume*100)}%</span>
      </div>
    </div>` : '';

  const actions = _st.layers.length === 0
    ? `<button class="studio-record-btn" onclick="studioStartRecordingV3()">🎙️<br>Enregistrer</button>
       <p class="muted" style="margin-top:8px;font-size:12px;text-align:center">Le beat démarre après un compte à rebours de 3 secondes.</p>`
    : `<div class="studio-actions">
         <button class="btn btn-gold" onclick="studioStartRecordingV3()">🎙️ Ajouter une couche</button>
         <button class="btn btn-ghost" onclick="studioExportMixV3()">💾 Mixer et sauvegarder</button>
       </div>${mixBar}`;

  main.innerHTML = `
    <div class="studio-now">${esc(beat.title)}</div>
    <div class="studio-now-sub">${esc(beat.genre || '')} · ${beat.bpm || ''} BPM · ${esc(beat.dur || '')}</div>
    ${layersHtml}
    ${actions}
    ${lyricsHtml}`;
}

function renderLayerCard(layer, i){
  const fx = layer.fx;
  const isPlaying = _st.playingLayerIdx === i;
  return `
    <div class="studio-layer-card" data-layer="${i}">
      <div class="studio-layer-head">
        <span class="n">Couche ${i+1}</span>
        <span class="d">${fmtDur(Math.round(layer.duration))}</span>
        <button class="play-l" onclick="studioPlayLayerV3(${i})" title="Écouter avec les effets">${isPlaying ? '⏹' : '▶'}</button>
        <button class="studio-fx-toggle" onclick="studioToggleFXPanel(${i})">⚙ FX</button>
        <button class="del-l" onclick="studioRemoveLayerV3(${i})" title="Retirer">🗑</button>
      </div>
      <div class="studio-fx-panel" id="fx-panel-${i}">
        <div class="fx-presets">
          ${Object.entries(FX_PRESETS).map(([key,p]) => `<button class="fx-preset" onclick="studioApplyPreset(${i},'${key}')">${p.label}</button>`).join('')}
        </div>
        <div class="fx-row">
          <label>🎵 Hauteur</label>
          <input type="range" min="-12" max="12" step="1" value="${fx.pitch}" oninput="studioSetFX(${i},'pitch',this.value)">
          <span class="val" id="fx-pitch-${i}">${fx.pitch > 0 ? '+' : ''}${fx.pitch} st</span>
        </div>
        <div class="fx-row">
          <label>🎯 Auto-tune</label>
          <input type="range" min="0" max="100" value="${Math.round(fx.autotune*100)}" oninput="studioSetFX(${i},'autotune',this.value/100)">
          <span class="val" id="fx-at-${i}">${Math.round(fx.autotune*100)}%</span>
        </div>
        <div class="fx-row">
          <label>🔊 Gain</label>
          <input type="range" min="0" max="200" value="${Math.round(fx.gain*100)}" oninput="studioSetFX(${i},'gain',this.value/100)">
          <span class="val" id="fx-gain-${i}">${Math.round(fx.gain*100)}%</span>
        </div>
        <div class="fx-row">
          <label>🏛 Reverb</label>
          <input type="range" min="0" max="100" value="${Math.round(fx.reverb*100)}" oninput="studioSetFX(${i},'reverb',this.value/100)">
          <span class="val" id="fx-rev-${i}">${Math.round(fx.reverb*100)}%</span>
        </div>
        <div class="fx-row">
          <label>↩ Delay</label>
          <input type="range" min="0" max="100" value="${Math.round(fx.delay*100)}" oninput="studioSetFX(${i},'delay',this.value/100)">
          <span class="val" id="fx-dly-${i}">${Math.round(fx.delay*100)}%</span>
        </div>
        <div class="fx-row">
          <label>🎚 Graves</label>
          <input type="range" min="-12" max="12" step="1" value="${fx.eqLow}" oninput="studioSetFX(${i},'eqLow',parseInt(this.value))">
          <span class="val" id="fx-eqlow-${i}">${fx.eqLow > 0 ? '+' : ''}${fx.eqLow} dB</span>
        </div>
        <div class="fx-row">
          <label>🎚 Médiums</label>
          <input type="range" min="-12" max="12" step="1" value="${fx.eqMid}" oninput="studioSetFX(${i},'eqMid',parseInt(this.value))">
          <span class="val" id="fx-eqmid-${i}">${fx.eqMid > 0 ? '+' : ''}${fx.eqMid} dB</span>
        </div>
        <div class="fx-row">
          <label>🎚 Aigus</label>
          <input type="range" min="-12" max="12" step="1" value="${fx.eqHigh}" oninput="studioSetFX(${i},'eqHigh',parseInt(this.value))">
          <span class="val" id="fx-eqhigh-${i}">${fx.eqHigh > 0 ? '+' : ''}${fx.eqHigh} dB</span>
        </div>
        <label class="fx-check">
          <input type="checkbox" ${fx.comp ? 'checked' : ''} onchange="studioSetFX(${i},'comp',this.checked)">
          🎛 Activer le compresseur (nivelle la voix)
        </label>
        <div class="fx-row" id="fx-comprow-${i}" style="${fx.comp ? '' : 'display:none'}">
          <label>Compression</label>
          <input type="range" min="2" max="12" step="1" value="${fx.compAmount}" oninput="studioSetFX(${i},'compAmount',parseInt(this.value))">
          <span class="val" id="fx-comp-${i}">${fx.compAmount}×</span>
        </div>
        <p class="muted" style="font-size:11px;margin-top:6px">💡 L'auto-tune fonctionne mieux sur du chant soutenu que sur du rap parlé.</p>
      </div>
    </div>`;
}

/* ---------- FX setters ---------- */
window.studioToggleFXPanel = function(i){
  const p = document.getElementById('fx-panel-' + i);
  if (p) p.classList.toggle('show');
};
window.studioSetFX = function(i, key, val){
  const layer = _st.layers[i];
  if (!layer) return;
  layer.fx[key] = val;
  const dispId = { pitch:'fx-pitch-', autotune:'fx-at-', gain:'fx-gain-', reverb:'fx-rev-', delay:'fx-dly-', eqLow:'fx-eqlow-', eqMid:'fx-eqmid-', eqHigh:'fx-eqhigh-', compAmount:'fx-comp-' }[key];
  if (dispId) {
    const el = document.getElementById(dispId + i);
    if (el) {
      if (key === 'autotune') el.textContent = Math.round(val*100) + '%';
      else if (key === 'gain' || key === 'reverb' || key === 'delay') el.textContent = Math.round(val*100) + '%';
      else if (key === 'pitch' || key === 'eqLow' || key === 'eqMid' || key === 'eqHigh') el.textContent = (val > 0 ? '+' : '') + val + (key === 'pitch' ? ' st' : ' dB');
      else if (key === 'compAmount') el.textContent = val + '×';
    }
  }
  if (key === 'comp') {
    const row = document.getElementById('fx-comprow-' + i);
    if (row) row.style.display = val ? '' : 'none';
  }
};
window.studioApplyPreset = function(i, key){
  const layer = _st.layers[i];
  const preset = FX_PRESETS[key];
  if (!layer || !preset) return;
  const { label, ...fx } = preset;
  layer.fx = { ...layer.fx, ...fx };
  renderStudioMainV3();
  const panel = document.getElementById('fx-panel-' + i);
  if (panel) panel.classList.add('show');
};
window.studioRemoveLayerV3 = function(i){
  if (_st.recording || _st.exporting) return;
  if (!confirm('Retirer la couche ' + (i+1) + ' ?')) return;
  stopAllStudioPlayback();
  _st.layers.splice(i, 1);
  renderStudioMainV3();
};
window.studioSetBeatVolV3 = function(v){
  _st.beatVolume = parseInt(v) / 100;
  const el = document.getElementById('beat-vol-val');
  if (el) el.textContent = v + '%';
};
window.studioSetMasterVoiceVolV3 = function(v){
  _st.masterVoiceVolume = parseInt(v) / 100;
  const el = document.getElementById('voice-vol-val');
  if (el) el.textContent = v + '%';
};

/* ---------- Paroles ---------- */
window.studioSaveLyricsDraft = function(){
  const el = document.getElementById('studio-lyrics-input');
  if (el) {
    _st.lyrics = el.value;
    try { if (_st.selectedBeatId) localStorage.setItem('artivo_lyrics_' + _st.selectedBeatId, el.value); } catch(e){}
  }
};

function loadLyricsForBeat(id){
  try {
    _st.lyrics = localStorage.getItem('artivo_lyrics_' + id) || '';
  } catch(e) { _st.lyrics = ''; }
}

/* ---------- Décodage ---------- */
async function decodeBlob(blob){
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  try {
    const ab = await blob.arrayBuffer();
    return await ctx.decodeAudioData(ab);
  } finally {
    try { ctx.close(); } catch(e){}
  }
}

async function loadBeatBuffer(beat){
  if (_st.beatBuffer && _st.beatUrlLoaded === beat.url) return _st.beatBuffer;
  const res = await fetch(beat.url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const ab = await res.arrayBuffer();
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const buf = await ctx.decodeAudioData(ab);
  ctx.close();
  _st.beatBuffer = buf;
  _st.beatUrlLoaded = beat.url;
  return buf;
}

/* ---------- ENREGISTREMENT (qualité pro) ---------- */
window.studioStartRecordingV3 = async function(){
  const beat = (state.beats || []).find(b => b.id === _st.selectedBeatId);
  if (!beat || !beat.url) { openModal('Erreur','Sélectionne un instrumental.'); return; }
  if (_st.recording || _st.exporting) return;

  loadLyricsForBeat(beat.id);
  stopAllStudioPlayback();

  const main = document.getElementById('studio-main');
  let cd = 3;
  main.innerHTML = `<div class="studio-now-sub">Prépare-toi…</div><div class="studio-countdown" id="studio-cd">${cd}</div>`;
  const cdInt = setInterval(() => {
    cd--;
    const el = document.getElementById('studio-cd');
    if (el) el.textContent = cd > 0 ? cd : 'GO !';
    if (cd <= 0) { clearInterval(cdInt); _st.countdownInterval = null; setTimeout(_startRecLayerV3, 300); }
  }, 800);
  _st.countdownInterval = cdInt;
};

async function _startRecLayerV3(){
  const beat = (state.beats || []).find(b => b.id === _st.selectedBeatId);
  if (!beat) return;

  // 1. Beat en mémoire
  let beatBuf;
  try {
    beatBuf = await loadBeatBuffer(beat);
  } catch(e) {
    renderStudioMainV3();
    openModal('Erreur beat', `Impossible de charger l'instrumental.<br><br><small>${esc(e.message)}</small><br><br>👉 Uploade-le via Admin → Instrumentaux (hosting Supabase Storage).`);
    return;
  }

  // 2. Micro haute qualité
  let micStream;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
        sampleRate: { ideal: 48000 },
        channelCount: { ideal: 1 }
      }
    });
  } catch(e) {
    renderStudioMainV3();
    openModal('Micro refusé', 'Autorise l\'accès au micro dans les réglages du navigateur.');
    return;
  }

  // 3. AudioContext (pour jouer le beat + couches pendant l'enregistrement)
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  _st.audioCtx = ctx;

  // 4. Beat en lecture (monitor)
  const beatSrc = ctx.createBufferSource();
  beatSrc.buffer = beatBuf;
  const beatGain = ctx.createGain();
  beatGain.gain.value = _st.beatVolume;
  beatSrc.connect(beatGain).connect(ctx.destination);
  _st.beatSource = beatSrc;

  // 5. Couches existantes en lecture (monitor)
  _st.layerSources = [];
  _st.layers.forEach(layer => {
    const src = ctx.createBufferSource();
    src.buffer = layer.buffer;
    const gain = ctx.createGain();
    gain.gain.value = layer.fx.gain * _st.masterVoiceVolume;
    src.connect(gain).connect(ctx.destination);
    src.start(0);
    _st.layerSources.push(src);
  });

  // 6. MediaRecorder directement sur le micro (qualité max, pas de Web Audio)
  const options = { audioBitsPerSecond: 192000 };
  if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) options.mimeType = 'audio/webm;codecs=opus';
  else if (MediaRecorder.isTypeSupported('audio/webm')) options.mimeType = 'audio/webm';
  else if (MediaRecorder.isTypeSupported('audio/mp4')) options.mimeType = 'audio/mp4';

  const recorder = new MediaRecorder(micStream, options);
  _st.chunks = [];
  recorder.ondataavailable = e => { if (e.data && e.data.size > 0) _st.chunks.push(e.data); };
  recorder.onstop = _finalizeLayerV3;
  _st.mediaRecorder = recorder;
  _st.micStream = micStream;
  _st.recording = true;
  _st.startTime = Date.now();

  beatSrc.start();
  recorder.start();
  renderStudioMainV3();

  const maxDur = Math.min(beatBuf.duration, 180);
  _st.timerInterval = setInterval(() => {
    const elapsed = (Date.now() - _st.startTime) / 1000;
    const t = document.getElementById('studio-timer');
    if (t) t.textContent = fmtDur(Math.floor(elapsed));
    const p = document.getElementById('studio-progress-fill');
    if (p) p.style.width = Math.min(100, elapsed / maxDur * 100) + '%';
    if (elapsed >= maxDur) studioStopRecordingV3();
  }, 200);
}

window.studioStopRecordingV3 = function(){
  if (!_st.recording) return;
  if (_st.timerInterval) { clearInterval(_st.timerInterval); _st.timerInterval = null; }
  _st.recording = false;
  try { _st.mediaRecorder.stop(); } catch(e){}
};

async function _finalizeLayerV3(){
  const duration = Math.max(1, (Date.now() - _st.startTime) / 1000);
  try { _st.beatSource && _st.beatSource.stop(); } catch(e){}
  _st.layerSources.forEach(s => { try { s.stop(); } catch(e){} });
  _st.layerSources = [];
  if (_st.micStream) _st.micStream.getTracks().forEach(t => t.stop());
  if (_st.audioCtx) { try { _st.audioCtx.close(); } catch(e){} _st.audioCtx = null; }

  const mime = (_st.mediaRecorder && _st.mediaRecorder.mimeType) || 'audio/webm';
  const blob = new Blob(_st.chunks, { type: mime });
  _st.mediaRecorder = null;
  _st.chunks = [];

  if (duration < 1 || blob.size < 1500) {
    renderStudioMainV3();
    openModal('Trop court', 'Enregistrement trop court (min 1 seconde).');
    return;
  }

  try {
    const buffer = await decodeBlob(blob);
    _st.layers.push({ buffer, blob, duration, fx: defaultFX() });
    renderStudioMainV3();
  } catch(e) {
    renderStudioMainV3();
    openModal('Erreur', 'Impossible de traiter la couche : ' + esc(e.message));
  }
}

/* ---------- EFFETS : reverb impulse ---------- */
function makeReverbImpulse(ctx, duration, decay){
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let c = 0; c < 2; c++) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return impulse;
}

/* ---------- Chaîne d'effets Web Audio (partagée playback + mix) ---------- */
function buildLayerChain(ctx, sourceNode, fx, masterOut){
  let current = sourceNode;

  // EQ
  if (fx.eqLow !== 0) {
    const eq = ctx.createBiquadFilter();
    eq.type = 'lowshelf'; eq.frequency.value = 200; eq.gain.value = fx.eqLow;
    current.connect(eq); current = eq;
  }
  if (fx.eqMid !== 0) {
    const eq = ctx.createBiquadFilter();
    eq.type = 'peaking'; eq.frequency.value = 2000; eq.Q.value = 1; eq.gain.value = fx.eqMid;
    current.connect(eq); current = eq;
  }
  if (fx.eqHigh !== 0) {
    const eq = ctx.createBiquadFilter();
    eq.type = 'highshelf'; eq.frequency.value = 6000; eq.gain.value = fx.eqHigh;
    current.connect(eq); current = eq;
  }

  // Compresseur
  if (fx.comp) {
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -24;
    comp.ratio.value = fx.compAmount;
    comp.attack.value = 0.003;
    comp.release.value = 0.25;
    current.connect(comp); current = comp;
  }

  // Gain principal
  const gain = ctx.createGain();
  gain.gain.value = fx.gain * _st.masterVoiceVolume;
  current.connect(gain); current = gain;

  // Dry vers master
  current.connect(masterOut);

  // Reverb (parallèle)
  if (fx.reverb > 0) {
    const conv = ctx.createConvolver();
    conv.buffer = makeReverbImpulse(ctx, fx.reverbSize, 2.0);
    const wet = ctx.createGain();
    wet.gain.value = fx.reverb;
    current.connect(conv).connect(wet).connect(masterOut);
  }

  // Delay (parallèle avec feedback)
  if (fx.delay > 0) {
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = fx.delayTime;
    const fb = ctx.createGain();
    fb.gain.value = fx.delayFeedback;
    const wet = ctx.createGain();
    wet.gain.value = fx.delay;
    current.connect(delay);
    delay.connect(fb).connect(delay);
    delay.connect(wet).connect(masterOut);
  }
}

/* ---------- PITCH SHIFT + AUTOTUNE (granulaire) ---------- */
function pitchShiftBuffer(buffer, semitones){
  if (Math.abs(semitones) < 0.05) return buffer;
  const rate = Math.pow(2, semitones / 12);
  const sr = buffer.sampleRate;
  const ch = buffer.numberOfChannels;
  const grainSize = Math.floor(sr * 0.08);
  const hop = Math.floor(grainSize / 2);
  const win = new Float32Array(grainSize);
  for (let i = 0; i < grainSize; i++) win[i] = 0.5 * (1 - Math.cos(2 * Math.PI * i / grainSize));

  const tmpCtx = new (window.AudioContext || window.webkitAudioContext)();
  const outBuffer = tmpCtx.createBuffer(ch, buffer.length, sr);
  tmpCtx.close();

  for (let c = 0; c < ch; c++) {
    const src = buffer.getChannelData(c);
    const out = outBuffer.getChannelData(c);
    let outPos = 0, srcPos = 0;
    while (outPos < out.length) {
      const srcStart = Math.floor(srcPos);
      for (let i = 0; i < grainSize && outPos + i < out.length; i++) {
        const srcIdx = srcStart + Math.floor(i * rate);
        const s = (srcIdx >= 0 && srcIdx < src.length) ? src[srcIdx] : 0;
        out[outPos + i] += s * win[i];
      }
      outPos += hop;
      srcPos += hop;
    }
  }
  return outBuffer;
}

/* YIN pitch detection (rapide, sur signal mono) */
function yinPitch(data, sr, offset, length, threshold){
  threshold = threshold || 0.15;
  const minFreq = 80, maxFreq = 1000;
  const minLag = Math.floor(sr / maxFreq);
  const maxLag = Math.min(Math.floor(sr / minFreq), Math.floor(length / 2) - 1);
  const half = Math.floor(length / 2);

  const diff = new Float32Array(maxLag);
  for (let tau = 1; tau < maxLag; tau++) {
    let sum = 0;
    for (let j = 0; j < half; j++) {
      const d = data[offset + j] - data[offset + j + tau];
      sum += d * d;
    }
    diff[tau] = sum;
  }
  let running = 0;
  const cmnd = new Float32Array(maxLag);
  cmnd[0] = 1;
  for (let tau = 1; tau < maxLag; tau++) {
    running += diff[tau];
    cmnd[tau] = diff[tau] * tau / running;
  }
  for (let tau = minLag; tau < maxLag; tau++) {
    if (cmnd[tau] < threshold) {
      while (tau + 1 < maxLag && cmnd[tau + 1] < cmnd[tau]) tau++;
      let t = tau;
      if (tau > 0 && tau < maxLag - 1) {
        const s0 = cmnd[tau - 1], s1 = cmnd[tau], s2 = cmnd[tau + 1];
        const denom = s0 - 2 * s1 + s2;
        if (Math.abs(denom) > 1e-6) t = tau + 0.5 * (s0 - s2) / denom;
      }
      return sr / t;
    }
  }
  return 0;
}

/* Auto-tune granulaire variable (approximation) */
function autotuneBuffer(buffer, strength){
  if (strength <= 0.01) return buffer;
  const sr = buffer.sampleRate;
  const ch = buffer.numberOfChannels;
  const data = buffer.getChannelData(0);

  // Analyse toutes les 20ms
  const hop = Math.floor(sr * 0.02);
  const frameSize = Math.floor(sr * 0.04);
  const numFrames = Math.max(1, Math.floor((data.length - frameSize) / hop) + 1);

  const ratios = new Float32Array(numFrames);
  for (let i = 0; i < numFrames; i++) {
    const f = yinPitch(data, sr, i * hop, frameSize);
    if (f < 80 || f > 1200) { ratios[i] = 1; continue; }
    const midi = 69 + 12 * Math.log2(f / 440);
    const nearest = Math.round(midi);
    const targetFreq = 440 * Math.pow(2, (nearest - 69) / 12);
    const correctRatio = targetFreq / f;
    ratios[i] = 1 + (correctRatio - 1) * strength;
  }

  // Lissage
  for (let i = 1; i < numFrames - 1; i++) {
    ratios[i] = (ratios[i-1] + ratios[i] + ratios[i+1]) / 3;
  }

  // Granulaire variable
  const grainSize = Math.floor(sr * 0.06);
  const grainHop = Math.floor(grainSize / 2);
  const win = new Float32Array(grainSize);
  for (let i = 0; i < grainSize; i++) win[i] = 0.5 * (1 - Math.cos(2 * Math.PI * i / grainSize));

  const tmpCtx = new (window.AudioContext || window.webkitAudioContext)();
  const outBuffer = tmpCtx.createBuffer(ch, buffer.length, sr);
  tmpCtx.close();

  for (let c = 0; c < ch; c++) {
    const src = buffer.getChannelData(c);
    const out = outBuffer.getChannelData(c);
    let outPos = 0, srcPos = 0;
    while (outPos < out.length) {
      const frameIdx = Math.min(numFrames - 1, Math.floor(srcPos / hop));
      const ratio = ratios[frameIdx];
      const srcStart = Math.floor(srcPos);
      for (let i = 0; i < grainSize && outPos + i < out.length; i++) {
        const srcIdx = srcStart + Math.floor(i * ratio);
        const s = (srcIdx >= 0 && srcIdx < src.length) ? src[srcIdx] : 0;
        out[outPos + i] += s * win[i];
      }
      outPos += grainHop;
      srcPos += grainHop;
    }
  }
  return outBuffer;
}

/* ---------- PREVIEW LAYER avec FX ---------- */
window.studioPlayLayerV3 = function(i){
  const layer = _st.layers[i];
  if (!layer) return;
  if (_st.playingLayerIdx === i) {
    stopAllStudioPlayback();
    return;
  }
  stopAllStudioPlayback();

  // Préparer le buffer (autotune + pitch en pré-traitement)
  let buf = layer.buffer;
  if (layer.fx.autotune > 0) {
    try { buf = autotuneBuffer(buf, layer.fx.autotune); } catch(e){ console.warn('autotune', e); }
  }
  if (layer.fx.pitch !== 0) {
    try { buf = pitchShiftBuffer(buf, layer.fx.pitch); } catch(e){ console.warn('pitch', e); }
  }

  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  _st.playingCtx = ctx;
  _st.playingLayerIdx = i;

  const src = ctx.createBufferSource();
  src.buffer = buf;
  const master = ctx.createGain();
  master.gain.value = 1;
  master.connect(ctx.destination);

  // FX en temps réel (EQ, comp, reverb, delay)
  buildLayerChain(ctx, src, layer.fx, master);
  src.start();
  src.onended = () => {
    if (_st.playingLayerIdx === i) stopAllStudioPlayback();
  };
  renderStudioMainV3();
};

function stopAllStudioPlayback(){
  if (_st.playingCtx) { try { _st.playingCtx.close(); } catch(e){} _st.playingCtx = null; }
  _st.playingLayerIdx = null;
  if (_st.playingAudioEl) { try { _st.playingAudioEl.pause(); } catch(e){} _st.playingAudioEl = null; }
}

/* ---------- MIX EXPORT avec FX ---------- */
window.studioExportMixV3 = async function(){
  if (_st.exporting || _st.layers.length === 0) return;
  const beat = (state.beats || []).find(b => b.id === _st.selectedBeatId);
  if (!beat) { openModal('Erreur','Instrumental introuvable.'); return; }

  let beatBuf;
  try { beatBuf = await loadBeatBuffer(beat); }
  catch(e) { openModal('Erreur', 'Beat : ' + esc(e.message)); return; }

  stopAllStudioPlayback();
  _st.exporting = true;
  renderStudioMainV3();

  // Fonction pour mettre à jour le message
  const setMsg = (txt) => { const m = document.getElementById('studio-processing-msg'); if (m) m.textContent = txt; };

  try {
    // 1. Durée totale
    let maxDur = beatBuf.duration;
    _st.layers.forEach(l => { if (l.buffer.duration > maxDur) maxDur = l.buffer.duration; });

    // 2. Pré-traiter chaque couche (autotune + pitch)
    const processed = [];
    for (let i = 0; i < _st.layers.length; i++) {
      const l = _st.layers[i];
      setMsg(`Traitement couche ${i+1}/${_st.layers.length}…`);
      await new Promise(r => setTimeout(r, 30));
      let buf = l.buffer;
      if (l.fx.autotune > 0) { setMsg(`Auto-tune couche ${i+1}…`); await new Promise(r => setTimeout(r, 30)); buf = autotuneBuffer(buf, l.fx.autotune); }
      if (l.fx.pitch !== 0) { setMsg(`Hauteur couche ${i+1}…`); buf = pitchShiftBuffer(buf, l.fx.pitch); }
      processed.push({ buffer: buf, fx: l.fx });
    }

    // 3. OfflineAudioContext avec toutes les couches
    setMsg('Mixage final…');
    await new Promise(r => setTimeout(r, 30));
    const sr = 44100;
    const frames = Math.ceil(maxDur * sr);
    const ctx = new OfflineAudioContext(2, frames, sr);

    const master = ctx.createGain();
    master.gain.value = 1;
    master.connect(ctx.destination);

    // Beat
    const beatSrc = ctx.createBufferSource();
    beatSrc.buffer = beatBuf;
    const beatGain = ctx.createGain();
    beatGain.gain.value = _st.beatVolume;
    beatSrc.connect(beatGain).connect(master);
    beatSrc.start(0);

    // Couches avec FX
    processed.forEach(p => {
      const src = ctx.createBufferSource();
      src.buffer = p.buffer;
      buildLayerChain(ctx, src, p.fx, master);
      src.start(0);
    });

    const rendered = await ctx.startRendering();
    setMsg('Encodage WAV…');
    await new Promise(r => setTimeout(r, 30));
    const wavBlob = audioBufferToWavBlob(rendered);

    _st.exporting = false;
    showExportResult(wavBlob, Math.round(rendered.duration), beat);
  } catch(e) {
    _st.exporting = false;
    renderStudioMainV3();
    openModal('Erreur mixage', esc(e.message));
  }
};

function audioBufferToWavBlob(buffer){
  const numCh = buffer.numberOfChannels;
  const length = buffer.length * numCh * 2 + 44;
  const ab = new ArrayBuffer(length);
  const view = new DataView(ab);
  const ws = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); view.setUint32(4, length - 8, true); ws(8, 'WAVE');
  ws(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, numCh, true); view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * numCh * 2, true); view.setUint16(32, numCh * 2, true);
  view.setUint16(34, 16, true); ws(36, 'data'); view.setUint32(40, length - 44, true);
  const chans = [];
  for (let c = 0; c < numCh; c++) chans.push(buffer.getChannelData(c));
  let off = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let c = 0; c < numCh; c++) {
      let s = Math.max(-1, Math.min(1, chans[c][i]));
      view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
      off += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

function showExportResult(wavBlob, duration, beat){
  const main = document.getElementById('studio-main');
  const url = URL.createObjectURL(wavBlob);
  const lyricsVal = _st.lyrics || '';
  main.innerHTML = `
    <div class="studio-now">✅ Mix prêt</div>
    <div class="studio-now-sub">${esc(beat.title)} · ${fmtDur(duration)}</div>
    <div style="margin:12px 0"><audio controls src="${url}" style="width:100%;max-width:420px"></audio></div>
    <div class="studio-save-form" style="width:100%;max-width:420px;margin-top:10px">
      <input id="studio-title" placeholder="Titre" value="${esc(currentUser.name)} - ${esc(beat.title)}">
    </div>
    <div class="studio-lyrics">
      <label>✍️ Paroles (seront sauvegardées avec l'enregistrement)</label>
      <textarea id="studio-export-lyrics" placeholder="Paroles…">${esc(lyricsVal)}</textarea>
    </div>
    <div class="studio-actions">
      <button class="btn btn-gold" onclick="saveStudioMixV3(${JSON.stringify({ duration: duration, beatTitle: beat.title }).replace(/"/g, '&quot;')})">💾 Sauvegarder dans la galerie</button>
      <button class="btn btn-ghost" onclick="cancelExportV3('${url}')">↺ Recommencer</button>
    </div>`;
  window._pendingMixBlobV3 = wavBlob;
  window._pendingMixUrlV3 = url;
}

window.cancelExportV3 = function(url){
  try { URL.revokeObjectURL(url); } catch(e){}
  window._pendingMixBlobV3 = null;
  window._pendingMixUrlV3 = null;
  renderStudioMainV3();
};

window.saveStudioMixV3 = async function(meta){
  const title = (document.getElementById('studio-title')?.value || '').trim();
  const lyrics = (document.getElementById('studio-export-lyrics')?.value || '').trim();
  if (!title) { openModal('Erreur','Donne un titre.'); return; }
  if (!window._pendingMixBlobV3) { openModal('Erreur','Mix introuvable.'); return; }

  const blob = window._pendingMixBlobV3;
  const fileName = `${Date.now()}_${currentUser.id.slice(0,8)}.wav`;

  try {
    const { error: upErr } = await sb.storage.from('studio').upload(fileName, blob, { contentType: 'audio/wav' });
    if (upErr) throw upErr;
    const { data: pub } = sb.storage.from('studio').getPublicUrl(fileName);

    // Enregistrer aussi les FX utilisés (JSON compact)
    const fxSummary = _st.layers.map(l => ({
      pitch: l.fx.pitch, autotune: l.fx.autotune, gain: l.fx.gain,
      reverb: l.fx.reverb, delay: l.fx.delay,
      eqLow: l.fx.eqLow, eqMid: l.fx.eqMid, eqHigh: l.fx.eqHigh,
      comp: l.fx.comp, compAmount: l.fx.compAmount
    }));

    const { data: rec, error: dbErr } = await sb.from('studio_recordings').insert({
      author_email: currentUser.email,
      author_name: currentUser.name,
      title,
      beat_title: meta.beatTitle,
      audio_url: pub.publicUrl,
      duration: meta.duration,
      lyrics: lyrics || null,
      fx_settings: { layers: fxSummary, beatVolume: _st.beatVolume, masterVoiceVolume: _st.masterVoiceVolume }
    }).select().single();
    if (dbErr) throw dbErr;

    try { URL.revokeObjectURL(window._pendingMixUrlV3); } catch(e){}
    window._pendingMixBlobV3 = null;
    window._pendingMixUrlV3 = null;
    _st.layers = [];
    _st.beatBuffer = null;
    _st.beatUrlLoaded = null;
    _st.lyrics = '';
    try { if (_st.selectedBeatId) localStorage.removeItem('artivo_lyrics_' + _st.selectedBeatId); } catch(e){}

    await loadStudioRecordingsV3();
    renderStudioMainV3();

    openModal('✅ Sauvegardé', `
      Ton enregistrement est dans la galerie avec les paroles.<br><br>
      <button class="btn btn-gold btn-block" style="margin-bottom:8px" onclick='closeModal();openShareToNewsModal(${JSON.stringify(rec).replace(/"/g,'&quot;')})'>📢 Partager sur le fil Actus</button>
      <button class="btn btn-ghost btn-block" onclick="closeModal()">Fermer</button>`);
  } catch(e) {
    openModal('Erreur', esc(e.message));
  }
};

/* ---------- GALERIE ---------- */
async function loadStudioRecordingsV3(){
  try {
    const [recs, listens] = await Promise.all([
      sb.from('studio_recordings').select('*').order('created_at', { ascending: false }).limit(50),
      sb.from('studio_listens').select('*')
    ]);
    _st.recordings = recs.data || [];
    _st.listens = {};
    (listens.data || []).forEach(l => {
      _st.listens[l.recording_id] = (_st.listens[l.recording_id] || 0) + 1;
    });
    renderStudioRecordingsV3();
  } catch(e) {
    console.error('studio gallery', e);
  }
}
window.loadStudioRecordingsV3 = loadStudioRecordingsV3;

function renderStudioRecordingsV3(){
  const list = document.getElementById('studio-gallery-list');
  if (!list) return;
  if (!_st.recordings.length) {
    list.innerHTML = '<p class="muted">Aucun enregistrement. Sois le premier !</p>';
    return;
  }
  list.innerHTML = _st.recordings.map(r => {
    const isAuthor = r.author_email === currentUser.email;
    const isAdmin = currentUser.role === 'admin';
    const avatarUrl = (typeof getAvatarUrl === 'function') ? getAvatarUrl(r.author_email) : null;
    const avatarStyle = avatarUrl ? `background-image:url('${avatarUrl}')` : '';
    const avatarContent = avatarUrl ? '' : initials(r.author_name || r.author_email);
    const listens = _st.listens[r.id] || 0;
    return `
      <div class="studio-rec">
        <div class="avatar ${avatarUrl ? 'has-avatar' : ''}" style="${avatarStyle}">${avatarContent}</div>
        <div class="info">
          <div class="t">${esc(r.title)}</div>
          <div class="s">${esc(r.author_name)}${r.beat_title ? ' · beat : ' + esc(r.beat_title) : ''} · ${fmtDur(r.duration || 0)} · ${fmtTime(r.created_at).split(' ')[0]}${listens ? `<span class="studio-listen-count">🎧 ${listens}</span>` : ''}</div>
          ${r.lyrics ? `<div class="rec-lyrics">${esc(r.lyrics)}</div>` : ''}
        </div>
        <audio controls preload="none" src="${r.audio_url}" onplay="registerStudioListenV3('${r.id}')"></audio>
        <div class="rec-actions">
          ${(isAuthor || isAdmin) ? `<button class="share" onclick='openShareToNewsModal(${JSON.stringify(r).replace(/'/g,"&#39;")})' title="Partager sur Actus">📢</button>` : ''}
          ${(isAuthor || isAdmin) ? `<button class="del" onclick="deleteStudioRecordingV3('${r.id}')" title="Supprimer">🗑</button>` : ''}
        </div>
      </div>`;
  }).join('');
}

window.registerStudioListenV3 = async function(recordingId){
  if (!recordingId || !currentUser) return;
  try { await sb.from('studio_listens').insert({ recording_id: recordingId, user_email: currentUser.email }); } catch(e){}
};

window.deleteStudioRecordingV3 = async function(id){
  if (!confirm('Supprimer cet enregistrement ?')) return;
  const rec = _st.recordings.find(r => r.id === id);
  if (rec && rec.audio_url && rec.audio_url.includes('/studio/')) {
    const name = rec.audio_url.split('/studio/').pop().split('?')[0];
    try { await sb.storage.from('studio').remove([decodeURIComponent(name)]); } catch(e){}
  }
  await sb.from('studio_recordings').delete().eq('id', id);
  await loadStudioRecordingsV3();
};

/* ---------- Realtime ---------- */
try {
  sb.channel('artivo-studio-v3-rt')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'studio_recordings' }, () => {
      if (currentTab === 'studio') loadStudioRecordingsV3();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'studio_listens' }, () => {
      if (currentTab === 'studio') loadStudioRecordingsV3();
    })
    .subscribe();
} catch(e) {}

/* ---------- Wrap switchTab ---------- */
const _prevSwitchTabStudioV3 = window.switchTab;
window.switchTab = function(tab){
  _prevSwitchTabStudioV3(tab);
  if (tab === 'studio') initStudioTabV3();
};

console.log('✅ studio.js v3 chargé : qualité pro, FX complets, autotune, paroles');

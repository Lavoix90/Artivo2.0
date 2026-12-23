/* ============================================================
   ARTIVO — studio.js v2 : multi-pistes + effets + partage + écoute
   ============================================================ */

// ============ CSS ============
const _ststyle = document.createElement('style');
_ststyle.textContent = `
.studio-layout{display:grid;grid-template-columns:280px 1fr;gap:18px;margin-bottom:24px}
.studio-beats{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px;max-height:420px;overflow-y:auto}
.studio-beats h3{font-size:11px;margin-bottom:12px;color:var(--gold-d);text-transform:uppercase;letter-spacing:.08em;font-weight:600;font-family:'Inter',sans-serif}
.studio-beat-item{padding:11px;border-radius:10px;cursor:pointer;transition:.15s;border:1px solid transparent;margin-bottom:6px}
.studio-beat-item:hover{background:#faf8f3}
.studio-beat-item.active{background:rgba(201,169,97,.15);border-color:var(--gold)}
.studio-beat-item .t{font-size:14px;font-weight:500}
.studio-beat-item .s{font-size:11px;color:var(--muted);margin-top:2px}
.studio-main{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:440px}
.studio-empty{color:var(--muted);font-size:14px;padding:30px}
.studio-now{font-family:'Playfair Display',serif;font-size:24px;margin-bottom:6px}
.studio-now-sub{color:var(--muted);font-size:13px;margin-bottom:24px}
.studio-record-btn{width:110px;height:110px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;font-size:15px;font-weight:600;box-shadow:0 16px 40px -12px rgba(201,169,97,.7);transition:.2s;display:grid;place-items:center;line-height:1.2}
.studio-record-btn:hover{transform:scale(1.05)}
.studio-record-btn:active{transform:scale(.97)}
.studio-countdown{font-family:'Playfair Display',serif;font-size:96px;color:var(--gold);line-height:1}
.studio-timer{font-family:'Playfair Display',serif;font-size:52px;color:var(--ink);margin-bottom:6px}
.studio-progress{width:100%;max-width:340px;height:8px;background:#eee;border-radius:4px;overflow:hidden;margin-top:14px}
.studio-progress-fill{height:100%;width:0;background:linear-gradient(90deg,#d4af37,#c9a961);transition:width .3s}
.studio-layers{width:100%;max-width:420px;margin:16px 0;text-align:left}
.studio-layer{display:flex;gap:10px;align-items:center;padding:8px 12px;background:#faf8f3;border-radius:8px;margin-bottom:6px;font-size:13px}
.studio-layer .n{font-weight:600;color:var(--gold-d);min-width:55px}
.studio-layer .d{color:var(--muted);flex:1}
.studio-layer button{color:#c0392b;font-size:14px;padding:4px 8px;border-radius:6px}
.studio-layer button:hover{background:#fdecea}
.studio-mix-controls{width:100%;max-width:420px;margin:16px 0;background:#faf8f3;border-radius:10px;padding:14px}
.studio-slider-row{display:flex;align-items:center;gap:10px;margin-bottom:10px;font-size:13px}
.studio-slider-row label{min-width:80px;color:var(--muted)}
.studio-slider-row input[type=range]{flex:1}
.studio-slider-row .val{min-width:40px;text-align:right;font-weight:600;color:var(--gold-d)}
.studio-reverb-toggle{display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;padding-top:6px;border-top:1px solid #f0ede5;margin-top:6px}
.studio-reverb-toggle input{width:auto}
.studio-actions{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;justify-content:center}
.studio-save-form{margin-top:16px;display:flex;gap:8px;width:100%;max-width:400px}
.studio-save-form input{flex:1}
.studio-preview audio{width:100%;max-width:420px;margin:14px 0}
.studio-gallery{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px}
.studio-gallery h3{font-size:18px;margin-bottom:14px}
.studio-rec{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #f0ede5}
.studio-rec:last-child{border:none}
.studio-rec .avatar{width:38px;height:38px;font-size:13px;background-size:cover;background-position:center}
.studio-rec .info{flex:1;min-width:0}
.studio-rec .t{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.studio-rec .s{font-size:11px;color:var(--muted)}
.studio-rec audio{max-width:200px}
.studio-rec .rec-actions{display:flex;gap:6px;flex-shrink:0}
.studio-rec .rec-actions button{width:34px;height:34px;border-radius:50%;font-size:14px;display:grid;place-items:center}
.studio-rec .rec-actions .share{color:var(--gold-d);background:rgba(201,169,97,.15)}
.studio-rec .rec-actions .share:hover{background:rgba(201,169,97,.3)}
.studio-rec .rec-actions .del{color:#c0392b}
.studio-rec .rec-actions .del:hover{background:#fdecea}
.studio-listen-count{font-size:11px;color:var(--muted);margin-left:4px}
@media(max-width:900px){
  .studio-layout{grid-template-columns:1fr}
  .studio-beats{max-height:180px}
  .studio-rec{flex-wrap:wrap}
  .studio-rec audio{width:100%;max-width:100%}
  .studio-record-btn{width:96px;height:96px;font-size:14px}
  .studio-timer{font-size:42px}
  .studio-countdown{font-size:72px}
}
`;
document.head.appendChild(_ststyle);

// ============ INJECTION ============
(function injectStudio(){
  const sidebarFoot = document.querySelector('.sidebar-foot');
  if(sidebarFoot && !document.querySelector('.nav-item[data-tab="studio"]')){
    sidebarFoot.insertAdjacentHTML('beforebegin', `
      <div class="nav-item" data-tab="studio" onclick="switchTab('studio')">
        <span class="ic">🎙️</span><span class="label">Studio</span>
      </div>
    `);
  }
  const content = document.querySelector('.content');
  if(content && !document.getElementById('panel-studio')){
    content.insertAdjacentHTML('beforeend', `
      <div class="tab-panel" id="panel-studio">
        <div class="page-head"><h2>Studio d'enregistrement</h2><p>Choisis un beat, enregistre ta voix et empile plusieurs couches.</p></div>
        <div class="studio-layout">
          <div class="studio-beats" id="studio-beats-list"><h3>Beats disponibles</h3></div>
          <div class="studio-main" id="studio-main">
            <div class="studio-empty">← Choisis un beat pour commencer</div>
          </div>
        </div>
        <div class="studio-gallery">
          <h3>Tes enregistrements &amp; ceux de la communauté</h3>
          <div id="studio-gallery-list"><p class="muted">Chargement…</p></div>
        </div>
      </div>
    `);
  }
})();

// ============ ÉTAT ============
let _studioState = {
  selectedBeatId: null,
  recording: false,
  layers: [],          // [{buffer, blob, duration}]
  beatBuffer: null,
  beatUrlLoaded: null,
  audioCtx: null,
  mediaRecorder: null,
  chunks: [],
  beatSource: null,
  layerSources: [],
  micStream: null,
  startTime: 0,
  timerInterval: null,
  countdownInterval: null,
  recordings: [],
  listens: {},         // recording_id → count
  beatVolume: 0.7,
  voiceVolume: 0.9,
  reverbOn: false,
  exporting: false
};

// ============ INIT ============
async function initStudioTab(){
  await refreshStudioBeats();
  await loadStudioRecordings();
  renderStudioBeats();
  renderStudioMain();
}
window.initStudioTab = initStudioTab;

async function refreshStudioBeats(){
  const { data } = await sb.from('beats').select('*').order('created_at');
  if(data) state.beats = data;
}

function renderStudioBeats(){
  const container = document.getElementById('studio-beats-list');
  if(!container) return;
  const beats = state.beats || [];
  container.innerHTML = `<h3>Beats disponibles (${beats.length})</h3>` + (beats.length ? beats.map(b => `
    <div class="studio-beat-item ${_studioState.selectedBeatId === b.id ? 'active' : ''}" onclick="studioSelectBeat('${b.id}')">
      <div class="t">${esc(b.title)}</div>
      <div class="s">${esc(b.genre || '')} · ${b.bpm || ''} BPM · ${esc(b.dur || '')}</div>
    </div>`).join('') : '<p class="muted">Aucun beat dans la bibliothèque.</p>');
}

window.studioSelectBeat = function(id){
  if(_studioState.recording || _studioState.exporting) return;
  if(_studioState.layers.length > 0){
    if(!confirm('Changer de beat effacera tes couches enregistrées. Continuer ?')) return;
    _studioState.layers = [];
    _studioState.beatBuffer = null;
    _studioState.beatUrlLoaded = null;
  }
  _studioState.selectedBeatId = id;
  renderStudioBeats();
  renderStudioMain();
};

function renderStudioMain(){
  const main = document.getElementById('studio-main');
  if(!main) return;
  const beat = (state.beats || []).find(b => b.id === _studioState.selectedBeatId);
  if(!beat){
    main.innerHTML = '<div class="studio-empty">← Choisis un beat pour commencer</div>';
    return;
  }

  // ENREGISTREMENT EN COURS
  if(_studioState.recording){
    main.innerHTML = `
      <div class="studio-now">🔴 Enregistrement de la couche ${_studioState.layers.length + 1}</div>
      <div class="studio-now-sub">${esc(beat.title)}</div>
      <div class="studio-timer" id="studio-timer">0:00</div>
      <div class="studio-progress"><div class="studio-progress-fill" id="studio-progress-fill"></div></div>
      <div class="studio-actions">
        <button class="btn btn-gold" onclick="studioStopRecording()">⏹ Arrêter</button>
      </div>
    `;
    return;
  }

  // EXPORT EN COURS
  if(_studioState.exporting){
    main.innerHTML = `<div class="studio-now">💾 Mixage…</div><div class="studio-now-sub">Ne ferme pas cette page</div>`;
    return;
  }

  // COUCHES PRÉSENTES
  const layersHtml = _studioState.layers.length ? `
    <div class="studio-layers">
      ${_studioState.layers.map((l, i) => `
        <div class="studio-layer">
          <span class="n">Couche ${i+1}</span>
          <span class="d">${fmtDur(Math.round(l.duration))}</span>
          <button onclick="removeLayer(${i})" title="Retirer">🗑</button>
        </div>`).join('')}
    </div>
  ` : '';

  // CONTRÔLES DE MIX
  const mixControls = _studioState.layers.length ? `
    <div class="studio-mix-controls">
      <div class="studio-slider-row">
        <label>🔊 Beat</label>
        <input type="range" min="0" max="100" value="${Math.round(_studioState.beatVolume*100)}" oninput="studioSetBeatVol(this.value)">
        <span class="val" id="beat-vol-val">${Math.round(_studioState.beatVolume*100)}%</span>
      </div>
      <div class="studio-slider-row">
        <label>🎤 Voix</label>
        <input type="range" min="0" max="100" value="${Math.round(_studioState.voiceVolume*100)}" oninput="studioSetVoiceVol(this.value)">
        <span class="val" id="voice-vol-val">${Math.round(_studioState.voiceVolume*100)}%</span>
      </div>
      <label class="studio-reverb-toggle">
        <input type="checkbox" ${_studioState.reverbOn?'checked':''} onchange="studioToggleReverb(this.checked)">
        ✨ Ajouter une réverbération (effet salle)
      </label>
    </div>
  ` : '';

  // BOUTONS
  const buttons = _studioState.layers.length === 0 ? `
    <button class="studio-record-btn" onclick="studioStartRecording()">🎙️<br>Enregistrer</button>
    <p class="muted" style="margin-top:14px;max-width:340px">Le beat démarre après un compte à rebours de 3 secondes.</p>
  ` : `
    <div class="studio-actions">
      <button class="btn btn-gold" onclick="studioStartRecording()">🎙️ Ajouter une couche</button>
      <button class="btn btn-ghost" onclick="studioExportMix()">💾 Mixer et sauvegarder</button>
    </div>
    ${mixControls}
  `;

  main.innerHTML = `
    <div class="studio-now">${esc(beat.title)}</div>
    <div class="studio-now-sub">${esc(beat.genre || '')} · ${beat.bpm || ''} BPM · ${esc(beat.dur || '')}</div>
    ${layersHtml}
    ${buttons}
  `;
}

window.studioSetBeatVol = function(v){
  _studioState.beatVolume = parseInt(v) / 100;
  const el = document.getElementById('beat-vol-val');
  if(el) el.textContent = v + '%';
};
window.studioSetVoiceVol = function(v){
  _studioState.voiceVolume = parseInt(v) / 100;
  const el = document.getElementById('voice-vol-val');
  if(el) el.textContent = v + '%';
};
window.studioToggleReverb = function(on){
  _studioState.reverbOn = !!on;
};
window.removeLayer = function(i){
  if(_studioState.recording) return;
  _studioState.layers.splice(i, 1);
  renderStudioMain();
};

// ============ DÉCODAGE ============
async function _decodeBlobToBuffer(blob){
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  try {
    const ab = await blob.arrayBuffer();
    const buf = await ctx.decodeAudioData(ab);
    return buf;
  } finally {
    try { ctx.close(); } catch(e){}
  }
}
async function _loadBeatBuffer(beat){
  if(_studioState.beatBuffer && _studioState.beatUrlLoaded === beat.url){
    return _studioState.beatBuffer;
  }
  const res = await fetch(beat.url);
  if(!res.ok) throw new Error('HTTP ' + res.status);
  const ab = await res.arrayBuffer();
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const buf = await ctx.decodeAudioData(ab);
  ctx.close();
  _studioState.beatBuffer = buf;
  _studioState.beatUrlLoaded = beat.url;
  return buf;
}

// ============ ENREGISTREMENT D'UNE COUCHE ============
window.studioStartRecording = async function(){
  const beat = (state.beats || []).find(b => b.id === _studioState.selectedBeatId);
  if(!beat || !beat.url){ openModal('Erreur','Sélectionne un beat valide.'); return; }
  if(_studioState.recording || _studioState.exporting) return;

  const main = document.getElementById('studio-main');
  let cd = 3;
  main.innerHTML = `<div class="studio-now-sub">Prépare-toi…</div><div class="studio-countdown" id="studio-cd">${cd}</div>`;
  const cdInt = setInterval(() => {
    cd--;
    const el = document.getElementById('studio-cd');
    if(el) el.textContent = cd > 0 ? cd : 'GO !';
    if(cd <= 0){ clearInterval(cdInt); _studioState.countdownInterval = null; setTimeout(_startRecLayer, 300); }
  }, 800);
  _studioState.countdownInterval = cdInt;
};

async function _startRecLayer(){
  const beat = (state.beats || []).find(b => b.id === _studioState.selectedBeatId);
  if(!beat) return;

  // 1) Charger le beat (buffer)
  let beatBuf;
  try {
    beatBuf = await _loadBeatBuffer(beat);
  } catch(e){
    renderStudioMain();
    openModal('Erreur beat', `Impossible de charger le beat.<br><br><small>${esc(e.message)}<br><br>👉 Uploade ce beat via Admin → Beats (il sera sur Supabase Storage et fonctionnera).</small>`);
    return;
  }

  // 2) Micro
  let micStream;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch(e){
    renderStudioMain();
    openModal('Micro refusé', 'Autorise l\'accès au micro.');
    return;
  }

  // 3) AudioContext
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  _studioState.audioCtx = ctx;

  // 4) Beat en lecture (monitor uniquement)
  const beatSrc = ctx.createBufferSource();
  beatSrc.buffer = beatBuf;
  const beatGain = ctx.createGain();
  beatGain.gain.value = _studioState.beatVolume;
  beatSrc.connect(beatGain).connect(ctx.destination);
  _studioState.beatSource = beatSrc;

  // 5) Couches existantes en lecture (monitor uniquement)
  _studioState.layerSources = [];
  _studioState.layers.forEach(layer => {
    const src = ctx.createBufferSource();
    src.buffer = layer.buffer;
    const gain = ctx.createGain();
    gain.gain.value = _studioState.voiceVolume;
    src.connect(gain).connect(ctx.destination);
    src.start(0);
    _studioState.layerSources.push(src);
  });

  // 6) Micro → seul flux enregistré
  const micSource = ctx.createMediaStreamSource(micStream);
  const dest = ctx.createMediaStreamDestination();
  micSource.connect(dest);

  // 7) MediaRecorder sur le flux micro
  const options = {};
  if(MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) options.mimeType = 'audio/webm;codecs=opus';
  else if(MediaRecorder.isTypeSupported('audio/webm')) options.mimeType = 'audio/webm';
  else if(MediaRecorder.isTypeSupported('audio/mp4')) options.mimeType = 'audio/mp4';

  const recorder = new MediaRecorder(dest.stream, options);
  _studioState.chunks = [];
  recorder.ondataavailable = e => { if(e.data && e.data.size > 0) _studioState.chunks.push(e.data); };
  recorder.onstop = _finalizeLayer;
  _studioState.mediaRecorder = recorder;
  _studioState.micStream = micStream;
  _studioState.recording = true;
  _studioState.startTime = Date.now();

  // 8) Démarrer
  beatSrc.start();
  recorder.start();
  renderStudioMain();

  // 9) Timer visuel
  const maxDur = Math.min(beatBuf.duration, 180);
  _studioState.timerInterval = setInterval(() => {
    const elapsed = (Date.now() - _studioState.startTime) / 1000;
    const t = document.getElementById('studio-timer');
    if(t) t.textContent = fmtDur(Math.floor(elapsed));
    const p = document.getElementById('studio-progress-fill');
    if(p) p.style.width = Math.min(100, elapsed / maxDur * 100) + '%';
    if(elapsed >= maxDur) studioStopRecording();
  }, 200);
}

window.studioStopRecording = function(){
  if(!_studioState.recording) return;
  if(_studioState.timerInterval){ clearInterval(_studioState.timerInterval); _studioState.timerInterval = null; }
  _studioState.recording = false;
  try { _studioState.mediaRecorder.stop(); } catch(e){}
};

async function _finalizeLayer(){
  const duration = Math.max(1, (Date.now() - _studioState.startTime) / 1000);
  try { _studioState.beatSource && _studioState.beatSource.stop(); } catch(e){}
  _studioState.layerSources.forEach(s => { try { s.stop(); } catch(e){} });
  _studioState.layerSources = [];
  if(_studioState.micStream) _studioState.micStream.getTracks().forEach(t => t.stop());
  if(_studioState.audioCtx){ try { _studioState.audioCtx.close(); } catch(e){} _studioState.audioCtx = null; }

  const mime = (_studioState.mediaRecorder && _studioState.mediaRecorder.mimeType) || 'audio/webm';
  const blob = new Blob(_studioState.chunks, { type: mime });
  _studioState.mediaRecorder = null;
  _studioState.chunks = [];

  if(duration < 1 || blob.size < 1000){
    renderStudioMain();
    openModal('Trop court', 'Enregistrement trop court (min 1 seconde).');
    return;
  }

  try {
    const buffer = await _decodeBlobToBuffer(blob);
    _studioState.layers.push({ buffer, blob, duration });
    renderStudioMain();
  } catch(e){
    console.error('decode error', e);
    renderStudioMain();
    openModal('Erreur', 'Impossible de traiter la couche : ' + esc(e.message));
  }
}

// ============ EXPORT MIX ============
window.studioExportMix = async function(){
  if(_studioState.exporting || _studioState.layers.length === 0) return;
  const beat = (state.beats || []).find(b => b.id === _studioState.selectedBeatId);
  if(!beat){ openModal('Erreur','Beat introuvable.'); return; }

  let beatBuf;
  try {
    beatBuf = await _loadBeatBuffer(beat);
  } catch(e){
    openModal('Erreur', 'Beat introuvable : ' + esc(e.message));
    return;
  }

  _studioState.exporting = true;
  renderStudioMain();

  try {
    // Durée totale
    let maxDur = beatBuf.duration;
    _studioState.layers.forEach(l => { if(l.buffer.duration > maxDur) maxDur = l.buffer.duration; });

    const sr = 44100;
    const frames = Math.ceil(maxDur * sr);
    const offCtx = new OfflineAudioContext(2, frames, sr);

    // Beat
    const beatSrc = offCtx.createBufferSource();
    beatSrc.buffer = beatBuf;
    const beatGain = offCtx.createGain();
    beatGain.gain.value = _studioState.beatVolume;
    beatSrc.connect(beatGain).connect(offCtx.destination);
    beatSrc.start(0);

    // Impulsion réverb
    const reverbImpulse = _studioState.reverbOn ? _makeReverbImpulse(offCtx, 1.5, 2.2) : null;

    // Couches voix
    _studioState.layers.forEach(layer => {
      const src = offCtx.createBufferSource();
      src.buffer = layer.buffer;
      const gain = offCtx.createGain();
      gain.gain.value = _studioState.voiceVolume;
      if(reverbImpulse){
        const conv = offCtx.createConvolver();
        conv.buffer = reverbImpulse;
        src.connect(gain).connect(conv).connect(offCtx.destination);
        // mix dry pour conserver la clarté
        const dry = offCtx.createGain();
        dry.gain.value = 0.65;
        src.connect(dry).connect(offCtx.destination);
      } else {
        src.connect(gain).connect(offCtx.destination);
      }
      src.start(0);
    });

    const rendered = await offCtx.startRendering();
    const wavBlob = _audioBufferToWavBlob(rendered);

    _studioState.exporting = false;
    // Proposer le titre + partage
    _showExportResult(wavBlob, Math.round(rendered.duration), beat);
  } catch(e){
    _studioState.exporting = false;
    renderStudioMain();
    openModal('Erreur mixage', esc(e.message));
  }
};

function _makeReverbImpulse(ctx, duration, decay){
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);
  for(let c = 0; c < 2; c++){
    const data = impulse.getChannelData(c);
    for(let i = 0; i < length; i++){
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return impulse;
}

function _audioBufferToWavBlob(buffer){
  const numCh = buffer.numberOfChannels;
  const length = buffer.length * numCh * 2 + 44;
  const ab = new ArrayBuffer(length);
  const view = new DataView(ab);
  const writeStr = (off, s) => { for(let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
  writeStr(0, 'RIFF');
  view.setUint32(4, length - 8, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numCh, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * numCh * 2, true);
  view.setUint16(32, numCh * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, length - 44, true);
  const chans = [];
  for(let c = 0; c < numCh; c++) chans.push(buffer.getChannelData(c));
  let off = 44;
  const len = buffer.length;
  for(let i = 0; i < len; i++){
    for(let c = 0; c < numCh; c++){
      let s = Math.max(-1, Math.min(1, chans[c][i]));
      view.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
      off += 2;
    }
  }
  return new Blob([ab], { type: 'audio/wav' });
}

function _showExportResult(wavBlob, duration, beat){
  const main = document.getElementById('studio-main');
  const url = URL.createObjectURL(wavBlob);
  main.innerHTML = `
    <div class="studio-now">✅ Mix prêt</div>
    <div class="studio-now-sub">${esc(beat.title)} · ${fmtDur(duration)}</div>
    <div class="studio-preview"><audio controls src="${url}"></audio></div>
    <div class="studio-save-form">
      <input id="studio-title" placeholder="Titre" value="${esc(currentUser.name)} - ${esc(beat.title)}">
    </div>
    <div class="studio-actions">
      <button class="btn btn-gold" onclick='saveStudioMix(${JSON.stringify({duration: duration, beatTitle: beat.title})})'>💾 Sauvegarder dans la galerie</button>
      <button class="btn btn-ghost" onclick="cancelExport('${url}')">↺ Recommencer</button>
    </div>
  `;
  window._pendingMixBlob = wavBlob;
  window._pendingMixUrl = url;
}

window.cancelExport = function(url){
  try { URL.revokeObjectURL(url); } catch(e){}
  window._pendingMixBlob = null;
  window._pendingMixUrl = null;
  renderStudioMain();
};

window.saveStudioMix = async function(meta){
  const title = (document.getElementById('studio-title')?.value || '').trim();
  if(!title){ openModal('Erreur','Donne un titre.'); return; }
  if(!window._pendingMixBlob){ openModal('Erreur','Mix introuvable.'); return; }

  const blob = window._pendingMixBlob;
  const fileName = `${Date.now()}_${currentUser.id.slice(0,8)}.wav`;

  try {
    const { error: upErr } = await sb.storage.from('studio').upload(fileName, blob, { contentType: 'audio/wav' });
    if(upErr) throw upErr;
    const { data: pub } = sb.storage.from('studio').getPublicUrl(fileName);
    const { data: rec, error: dbErr } = await sb.from('studio_recordings').insert({
      author_email: currentUser.email,
      author_name: currentUser.name,
      title,
      beat_title: meta.beatTitle,
      audio_url: pub.publicUrl,
      duration: meta.duration
    }).select().single();
    if(dbErr) throw dbErr;

    try { URL.revokeObjectURL(window._pendingMixUrl); } catch(e){}
    window._pendingMixBlob = null;
    window._pendingMixUrl = null;
    _studioState.layers = [];
    _studioState.beatBuffer = null;
    _studioState.beatUrlLoaded = null;

    await loadStudioRecordings();
    renderStudioMain();

    openModal('✅ Sauvegardé', `
      Ton enregistrement est dans la galerie.<br><br>
      <button class="btn btn-gold btn-block" style="margin-bottom:8px" onclick="closeModal();openShareToNewsModal(${JSON.stringify(rec).replace(/"/g,'&quot;')})">📢 Partager sur le fil Actus</button>
      <button class="btn btn-ghost btn-block" onclick="closeModal()">Fermer</button>
    `);
  } catch(e){
    openModal('Erreur', esc(e.message));
  }
};

// ============ GALERIE ============
async function loadStudioRecordings(){
  const { data: recs } = await sb.from('studio_recordings').select('*').order('created_at', { ascending: false }).limit(50);
  const { data: listens } = await sb.from('studio_listens').select('*');
  _studioState.recordings = recs || [];
  _studioState.listens = {};
  (listens || []).forEach(l => {
    _studioState.listens[l.recording_id] = (_studioState.listens[l.recording_id] || 0) + 1;
  });
  renderStudioRecordings();
}
window.loadStudioRecordings = loadStudioRecordings;

function renderStudioRecordings(){
  const list = document.getElementById('studio-gallery-list');
  if(!list) return;
  if(!_studioState.recordings.length){
    list.innerHTML = '<p class="muted">Aucun enregistrement. Sois le premier !</p>';
    return;
  }
  list.innerHTML = _studioState.recordings.map(r => {
    const isAuthor = r.author_email === currentUser.email;
    const isAdmin = currentUser.role === 'admin';
    const avatarUrl = window.getAvatarUrl ? window.getAvatarUrl(r.author_email) : null;
    const avatarStyle = avatarUrl ? `background-image:url('${avatarUrl}');background-size:cover;background-position:center` : '';
    const avatarContent = avatarUrl ? '' : initials(r.author_name || r.author_email);
    const listens = _studioState.listens[r.id] || 0;
    return `
      <div class="studio-rec">
        <div class="avatar ${avatarUrl?'has-avatar':''}" style="${avatarStyle}">${avatarContent}</div>
        <div class="info">
          <div class="t">${esc(r.title)}</div>
          <div class="s">${esc(r.author_name)}${r.beat_title ? ' · beat : ' + esc(r.beat_title) : ''} · ${fmtDur(r.duration || 0)} · ${fmtTime(r.created_at).split(' ')[0]}${listens ? `<span class="studio-listen-count">🎧 ${listens}</span>` : ''}</div>
        </div>
        <audio controls preload="none" src="${r.audio_url}" onplay="registerStudioListen('${r.id}')"></audio>
        <div class="rec-actions">
          ${(isAuthor || isAdmin) ? `<button class="share" onclick='openShareToNewsModal(${JSON.stringify(r).replace(/'/g,"&#39;")})' title="Partager sur Actus">📢</button>` : ''}
          ${(isAuthor || isAdmin) ? `<button class="del" onclick="deleteStudioRecording('${r.id}')" title="Supprimer">🗑</button>` : ''}
        </div>
      </div>`;
  }).join('');
}

window.registerStudioListen = async function(recordingId){
  if(!recordingId || !currentUser) return;
  try {
    await sb.from('studio_listens').insert({ recording_id: recordingId, user_email: currentUser.email });
  } catch(e){ /* doublon ignoré */ }
};

window.deleteStudioRecording = async function(id){
  if(!confirm('Supprimer cet enregistrement ?')) return;
  const rec = _studioState.recordings.find(r => r.id === id);
  if(rec && rec.audio_url && rec.audio_url.includes('/studio/')){
    const name = rec.audio_url.split('/studio/').pop().split('?')[0];
    try { await sb.storage.from('studio').remove([decodeURIComponent(name)]); } catch(e){}
  }
  await sb.from('studio_recordings').delete().eq('id', id);
  await loadStudioRecordings();
};

// ============ REALTIME ============
sb.channel('artivo-studio-rt')
  .on('postgres_changes', { event: '*', schema:'public', table:'studio_recordings' }, () => {
    if(currentTab === 'studio') loadStudioRecordings();
  })
  .on('postgres_changes', { event: '*', schema:'public', table:'studio_listens' }, () => {
    if(currentTab === 'studio') loadStudioRecordings();
  })
  .subscribe();

// ============ WRAP switchTab ============
const _origSwitchTabForStudio = window.switchTab;
window.switchTab = function(tab){
  _origSwitchTabForStudio(tab);
  if(tab === 'studio') initStudioTab();
};

/* ============================================================
   ARTIVO — studio.js : Studio d'enregistrement sur beat
   ============================================================ */

const _ststyle = document.createElement('style');
_ststyle.textContent = `
.studio-layout{display:grid;grid-template-columns:280px 1fr;gap:18px;margin-bottom:24px}
.studio-beats{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:16px;max-height:420px;overflow-y:auto}
.studio-beats h3{font-size:15px;margin-bottom:12px;color:var(--gold-d);text-transform:uppercase;letter-spacing:.08em;font-family:'Inter',sans-serif;font-weight:600;font-size:11px}
.studio-beat-item{padding:11px;border-radius:10px;cursor:pointer;transition:.15s;border:1px solid transparent;margin-bottom:6px}
.studio-beat-item:hover{background:#faf8f3}
.studio-beat-item.active{background:rgba(201,169,97,.15);border-color:var(--gold)}
.studio-beat-item .t{font-size:14px;font-weight:500}
.studio-beat-item .s{font-size:11px;color:var(--muted);margin-top:2px}
.studio-main{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:420px}
.studio-empty{color:var(--muted);font-size:14px;padding:30px}
.studio-now{font-family:'Playfair Display',serif;font-size:24px;margin-bottom:6px}
.studio-now-sub{color:var(--muted);font-size:13px;margin-bottom:28px}
.studio-record-btn{width:110px;height:110px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;font-size:16px;font-weight:600;box-shadow:0 16px 40px -12px rgba(201,169,97,.7);transition:.2s;display:grid;place-items:center;line-height:1.2}
.studio-record-btn:hover{transform:scale(1.05)}
.studio-record-btn:active{transform:scale(.97)}
.studio-record-btn.recording{background:linear-gradient(135deg,#c0392b,#e74c3c);animation:_pulse2 1s infinite}
@keyframes _pulse2{0%,100%{box-shadow:0 16px 40px -12px rgba(192,57,43,.7)}50%{box-shadow:0 0 0 0 rgba(192,57,43,.4),0 16px 40px -12px rgba(192,57,43,.7)}}
.studio-countdown{font-family:'Playfair Display',serif;font-size:96px;color:var(--gold);line-height:1}
.studio-timer{font-family:'Playfair Display',serif;font-size:52px;color:var(--ink);margin-bottom:6px}
.studio-progress{width:100%;max-width:340px;height:8px;background:#eee;border-radius:4px;overflow:hidden;margin-top:14px}
.studio-progress-fill{height:100%;width:0;background:linear-gradient(90deg,#d4af37,#c9a961);transition:width .3s}
.studio-preview audio{width:100%;margin:14px 0}
.studio-actions{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;justify-content:center}
.studio-save-form{margin-top:16px;display:flex;gap:8px;width:100%;max-width:400px}
.studio-save-form input{flex:1}
.studio-gallery{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px}
.studio-gallery h3{font-size:18px;margin-bottom:14px}
.studio-rec{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #f0ede5}
.studio-rec:last-child{border:none}
.studio-rec .avatar{width:38px;height:38px;font-size:13px;background-size:cover;background-position:center}
.studio-rec .info{flex:1;min-width:0}
.studio-rec .t{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.studio-rec .s{font-size:11px;color:var(--muted)}
.studio-rec audio{max-width:220px}
.studio-rec .del{width:32px;height:32px;border-radius:50%;color:#c0392b;font-size:15px;flex-shrink:0}
.studio-rec .del:hover{background:#fdecea}
@media(max-width:900px){
  .studio-layout{grid-template-columns:1fr}
  .studio-beats{max-height:180px}
  .studio-rec{flex-wrap:wrap}
  .studio-rec audio{width:100%;max-width:100%}
  .studio-record-btn{width:96px;height:96px;font-size:15px}
  .studio-timer{font-size:42px}
  .studio-countdown{font-size:72px}
}
`;
document.head.appendChild(_ststyle);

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
        <div class="page-head"><h2>Studio d'enregistrement</h2><p>Choisis un beat, enregistre ta voix par-dessus et partage.</p></div>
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

let _studioState = {
  selectedBeatId: null,
  recording: false,
  blob: null,
  blobUrl: null,
  duration: 0,
  audioCtx: null,
  mediaRecorder: null,
  chunks: [],
  beatSource: null,
  micStream: null,
  startTime: 0,
  timerInterval: null,
  countdownInterval: null,
  recordings: [],
  playingEl: null
};

async function initStudioTab(){
  await loadStudioRecordings();
  renderStudioBeats();
  renderStudioMain();
}

window.initStudioTab = initStudioTab;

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
  if(_studioState.recording) return;
  _studioState.selectedBeatId = id;
  _studioState.blob = null;
  if(_studioState.blobUrl){ URL.revokeObjectURL(_studioState.blobUrl); _studioState.blobUrl = null; }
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
  if(_studioState.recording){
    main.innerHTML = `
      <div class="studio-now">🔴 Enregistrement en cours</div>
      <div class="studio-now-sub">${esc(beat.title)}</div>
      <div class="studio-timer" id="studio-timer">0:00</div>
      <div class="studio-progress"><div class="studio-progress-fill" id="studio-progress-fill"></div></div>
      <div class="studio-actions">
        <button class="btn btn-gold" onclick="studioStopRecording()">⏹ Arrêter</button>
      </div>
    `;
    return;
  }
  if(_studioState.blob){
    main.innerHTML = `
      <div class="studio-now">✅ Prêt à sauvegarder</div>
      <div class="studio-now-sub">${esc(beat.title)} · ${fmtDur(_studioState.duration)}</div>
      <div class="studio-preview">
        <audio controls src="${_studioState.blobUrl}"></audio>
      </div>
      <div class="studio-save-form">
        <input id="studio-title" placeholder="Titre de ton enregistrement" value="${esc(currentUser.name)} - ${esc(beat.title)}">
      </div>
      <div class="studio-actions">
        <button class="btn btn-gold" onclick="studioSaveRecording()">💾 Sauvegarder</button>
        <button class="btn btn-ghost" onclick="studioDiscardRecording()">↺ Recommencer</button>
      </div>
    `;
    return;
  }
  main.innerHTML = `
    <div class="studio-now">${esc(beat.title)}</div>
    <div class="studio-now-sub">${esc(beat.genre || '')} · ${beat.bpm || ''} BPM · ${esc(beat.dur || '')}</div>
    <button class="studio-record-btn" onclick="studioStartRecording()">🎙️<br>Enregistrer</button>
    <p class="muted" style="margin-top:14px;max-width:340px">Le beat démarrera après un compte à rebours de 3 secondes. Parle ou chante dans ton micro.</p>
  `;
}

window.studioStartRecording = async function(){
  const beat = (state.beats || []).find(b => b.id === _studioState.selectedBeatId);
  if(!beat || !beat.url){ openModal('Erreur','Sélectionne un beat valide.'); return; }
  if(_studioState.recording) return;

  // Compte à rebours 3-2-1
  const main = document.getElementById('studio-main');
  let cd = 3;
  main.innerHTML = `<div class="studio-now-sub">Prépare-toi…</div><div class="studio-countdown" id="studio-cd">${cd}</div>`;
  const cdInt = setInterval(() => {
    cd--;
    const el = document.getElementById('studio-cd');
    if(el) el.textContent = cd > 0 ? cd : 'GO !';
    if(cd <= 0){ clearInterval(cdInt); _studioState.countdownInterval = null; setTimeout(_startRec, 300); }
  }, 800);
  _studioState.countdownInterval = cdInt;
};

async function _startRec(){
  const beat = (state.beats || []).find(b => b.id === _studioState.selectedBeatId);
  if(!beat) return;

  // 1. Charger le beat en buffer
  let beatBuffer;
  try {
    const res = await fetch(beat.url);
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const ab = await res.arrayBuffer();
    _studioState.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    beatBuffer = await _studioState.audioCtx.decodeAudioData(ab);
  } catch(e){
    console.error('Beat load error', e);
    renderStudioMain();
    openModal('Erreur beat', `Impossible de charger le MP3 du beat pour le mixage.<br><br>
      <small>Le fichier <b>${esc(beat.url)}</b> n'autorise pas l'accès depuis le navigateur (CORS).<br><br>
      👉 Solution : uploade ce beat via <b>Admin → Beats → + Nouveau beat</b> (il sera hébergé sur Supabase Storage et fonctionnera).</small>`);
    return;
  }

  // 2. Micro
  let micStream;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch(e){
    renderStudioMain();
    openModal('Micro refusé', 'Autorise l\'accès au micro dans les réglages du navigateur.');
    return;
  }

  // 3. Mixage
  const ctx = _studioState.audioCtx;
  const micSource = ctx.createMediaStreamSource(micStream);
  const beatSource = ctx.createBufferSource();
  beatSource.buffer = beatBuffer;
  const dest = ctx.createMediaStreamDestination();

  beatSource.connect(dest);
  micSource.connect(dest);
  // Pour l'écoute : seulement le beat (sinon larsen)
  beatSource.connect(ctx.destination);

  // 4. MediaRecorder
  const options = {};
  if(MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) options.mimeType = 'audio/webm;codecs=opus';
  else if(MediaRecorder.isTypeSupported('audio/webm')) options.mimeType = 'audio/webm';
  else if(MediaRecorder.isTypeSupported('audio/mp4')) options.mimeType = 'audio/mp4';

  const recorder = new MediaRecorder(dest.stream, options);
  _studioState.chunks = [];
  recorder.ondataavailable = e => { if(e.data && e.data.size > 0) _studioState.chunks.push(e.data); };
  recorder.onstop = _finalizeRec;
  _studioState.mediaRecorder = recorder;
  _studioState.beatSource = beatSource;
  _studioState.micStream = micStream;
  _studioState.recording = true;
  _studioState.startTime = Date.now();

  beatSource.start();
  recorder.start();

  renderStudioMain();

  const maxDur = Math.min(beatBuffer.duration, 180);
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

function _finalizeRec(){
  const duration = Math.max(1, Math.round((Date.now() - _studioState.startTime) / 1000));
  _studioState.duration = duration;
  try { _studioState.beatSource.stop(); } catch(e){}
  if(_studioState.micStream) _studioState.micStream.getTracks().forEach(t => t.stop());
  if(_studioState.audioCtx){ try { _studioState.audioCtx.close(); } catch(e){} _studioState.audioCtx = null; }

  const mime = (_studioState.mediaRecorder && _studioState.mediaRecorder.mimeType) || 'audio/webm';
  const blob = new Blob(_studioState.chunks, { type: mime });
  _studioState.blob = blob;
  if(_studioState.blobUrl) URL.revokeObjectURL(_studioState.blobUrl);
  _studioState.blobUrl = URL.createObjectURL(blob);
  _studioState.mediaRecorder = null;
  _studioState.chunks = [];
  renderStudioMain();
}

window.studioDiscardRecording = function(){
  if(_studioState.blobUrl) URL.revokeObjectURL(_studioState.blobUrl);
  _studioState.blob = null;
  _studioState.blobUrl = null;
  _studioState.duration = 0;
  renderStudioMain();
};

window.studioSaveRecording = async function(){
  const title = (document.getElementById('studio-title')?.value || '').trim();
  if(!title){ openModal('Erreur','Donne un titre à ton enregistrement.'); return; }
  if(!_studioState.blob){ openModal('Erreur','Aucun enregistrement.'); return; }
  const beat = (state.beats || []).find(b => b.id === _studioState.selectedBeatId);
  const mime = _studioState.blob.type || 'audio/webm';
  const ext = mime.includes('mp4') ? 'm4a' : (mime.includes('webm') ? 'webm' : 'ogg');
  const fileName = `${Date.now()}_${currentUser.id.slice(0,8)}.${ext}`;
  try {
    const { error: upErr } = await sb.storage.from('studio').upload(fileName, _studioState.blob, { contentType: mime });
    if(upErr) throw upErr;
    const { data: pub } = sb.storage.from('studio').getPublicUrl(fileName);
    const { error: dbErr } = await sb.from('studio_recordings').insert({
      author_email: currentUser.email,
      author_name: currentUser.name,
      title,
      beat_title: beat ? beat.title : null,
      audio_url: pub.publicUrl,
      duration: _studioState.duration
    });
    if(dbErr) throw dbErr;
    openModal('✅ Sauvegardé', 'Ton enregistrement est publié dans la galerie.');
    _studioState.blob = null;
    if(_studioState.blobUrl){ URL.revokeObjectURL(_studioState.blobUrl); _studioState.blobUrl = null; }
    _studioState.duration = 0;
    await loadStudioRecordings();
    renderStudioMain();
  } catch(e){
    openModal('Erreur', esc(e.message));
  }
};

async function loadStudioRecordings(){
  const { data } = await sb.from('studio_recordings').select('*').order('created_at', { ascending: false }).limit(50);
  _studioState.recordings = data || [];
  renderStudioRecordings();
}
window.loadStudioRecordings = loadStudioRecordings;

function renderStudioRecordings(){
  const list = document.getElementById('studio-gallery-list');
  if(!list) return;
  if(!_studioState.recordings.length){
    list.innerHTML = '<p class="muted">Aucun enregistrement pour le moment. Sois le premier !</p>';
    return;
  }
  list.innerHTML = _studioState.recordings.map(r => {
    const isAuthor = r.author_email === currentUser.email;
    const isAdmin = currentUser.role === 'admin';
    const avatarUrl = getAvatarUrl ? getAvatarUrl(r.author_email) : null;
    const avatarStyle = avatarUrl ? `background-image:url('${avatarUrl}');background-size:cover;background-position:center` : '';
    const avatarContent = avatarUrl ? '' : initials(r.author_name || r.author_email);
    return `
      <div class="studio-rec">
        <div class="avatar ${avatarUrl?'has-avatar':''}" style="${avatarStyle}">${avatarContent}</div>
        <div class="info">
          <div class="t">${esc(r.title)}</div>
          <div class="s">${esc(r.author_name)}${r.beat_title ? ' · beat : ' + esc(r.beat_title) : ''} · ${fmtDur(r.duration || 0)} · ${fmtTime(r.created_at).split(' ')[0]}</div>
        </div>
        <audio controls preload="none" src="${r.audio_url}"></audio>
        ${(isAuthor || isAdmin) ? `<button class="del" onclick="deleteStudioRecording('${r.id}')" title="Supprimer">🗑</button>` : ''}
      </div>`;
  }).join('');
}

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

// Wrap switchTab
const _origSwitchTabForStudio = window.switchTab;
window.switchTab = function(tab){
  _origSwitchTabForStudio(tab);
  if(tab === 'studio') initStudioTab();
};

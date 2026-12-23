/* ============================================================
   ARTIVO — features.js
   Messages vocaux, réactions, suppression notifiée, appels WebRTC
   ============================================================ */

// ============ CSS ============
const _style = document.createElement('style');
_style.textContent = `
.reactions{display:flex;gap:4px;margin-top:5px;flex-wrap:wrap}
.reaction-badge{background:rgba(201,169,97,.15);border:1px solid rgba(201,169,97,.35);border-radius:14px;padding:2px 8px;font-size:12px;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:3px}
.reaction-badge.mine{background:rgba(201,169,97,.35);border-color:var(--gold)}
.msg.out .reaction-badge{background:rgba(255,255,255,.28);border-color:rgba(255,255,255,.45);color:#fff}
.msg.voice-msg .bubble{display:inline-flex;align-items:center;gap:8px;padding:8px 14px}
.msg-menu-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:1100;display:none}
.msg-menu-backdrop.show{display:block}
.msg-menu{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top-left-radius:20px;border-top-right-radius:20px;padding:16px 16px 22px;z-index:1101;transform:translateY(100%);transition:transform .25s ease;box-shadow:0 -10px 40px rgba(0,0,0,.15)}
.msg-menu.show{transform:translateY(0)}
.msg-menu-reactions{display:flex;justify-content:space-around;padding:8px 0 14px;border-bottom:1px solid #f0ede5;margin-bottom:10px}
.msg-menu-reactions button{font-size:32px;padding:6px;border-radius:50%;transition:.15s}
.msg-menu-reactions button:active{background:#f5f2ec;transform:scale(1.2)}
.msg-menu-action{display:block;width:100%;text-align:center;padding:14px;font-size:15px;border-radius:10px;color:#c0392b;font-weight:500}
.msg-menu-action:active{background:#faf8f3}
.msg-menu-cancel{display:block;width:100%;text-align:center;padding:14px;font-size:15px;color:var(--muted);margin-top:4px}
.recording-bar{position:fixed;left:0;right:0;bottom:0;background:#0a0a0a;color:#fff;padding:14px 20px;display:none;align-items:center;gap:12px;z-index:1050;box-shadow:0 -8px 30px rgba(0,0,0,.3)}
.recording-bar.show{display:flex}
.recording-dot{width:12px;height:12px;background:#e74c3c;border-radius:50%;animation:_pulse 1s infinite;flex-shrink:0}
@keyframes _pulse{0%,100%{opacity:1}50%{opacity:.3}}
.recording-bar .btn-sm{padding:8px 14px;font-size:13px;border-radius:8px}
.recording-bar .btn-sm.gold{background:var(--gold);color:#fff;border:none}
.recording-bar .btn-sm.danger{background:#c0392b;color:#fff;border:none}
.record-btn.recording{background:#c0392b;color:#fff}
.chat-head .icon-btn{width:36px;height:36px;font-size:18px}
.call-modal{position:fixed;inset:0;background:#0a0a0a;color:#fff;z-index:1200;display:none;flex-direction:column}
.call-modal.show{display:flex}
.call-header{padding:20px;text-align:center}
.call-header h2{color:var(--gold-l);font-size:22px;margin-bottom:4px}
.call-videos{flex:1;position:relative;background:#000;overflow:hidden}
.call-video{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
.call-video-local{position:absolute;top:16px;right:16px;width:100px;height:130px;object-fit:cover;border-radius:12px;border:2px solid var(--gold);z-index:2}
.call-controls{display:flex;justify-content:center;gap:12px;padding:20px;flex-wrap:wrap}
.call-btn{padding:12px 20px;border-radius:30px;font-size:15px;font-weight:500;background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.2)}
.call-btn.accept{background:#1e8449;border-color:#1e8449}
.call-btn.decline,.call-btn.end{background:#c0392b;border-color:#c0392b}
`;
document.head.appendChild(_style);

// ============ HTML DYNAMIQUE ============
document.body.insertAdjacentHTML('beforeend', `
<div class="msg-menu-backdrop" id="msg-menu-backdrop" onclick="closeMessageMenu()"></div>
<div class="msg-menu" id="msg-menu">
  <div class="msg-menu-reactions">
    <button onclick="quickReact('❤️')">❤️</button>
    <button onclick="quickReact('🔥')">🔥</button>
    <button onclick="quickReact('😂')">😂</button>
    <button onclick="quickReact('😮')">😮</button>
    <button onclick="quickReact('😢')">😢</button>
    <button onclick="quickReact('👍')">👍</button>
  </div>
  <button class="msg-menu-action" id="msg-menu-delete" onclick="confirmDeleteMessage()">🗑 Supprimer le message</button>
  <button class="msg-menu-cancel" onclick="closeMessageMenu()">Annuler</button>
</div>
<div class="recording-bar" id="recording-bar">
  <div class="recording-dot"></div>
  <span style="flex:1">Enregistrement… <b id="recording-time">0:00</b></span>
  <button class="btn-sm danger" onclick="cancelVoiceRecording()">Annuler</button>
  <button class="btn-sm gold" onclick="stopVoiceRecording()">Envoyer</button>
</div>
<div class="call-modal" id="call-modal">
  <div class="call-header">
    <h2 id="call-modal-title">Appel en cours…</h2>
    <div id="call-modal-subtitle" style="color:rgba(255,255,255,.7);font-size:13px"></div>
  </div>
  <div class="call-videos">
    <video class="call-video" id="call-remote-video" autoplay playsinline></video>
    <video class="call-video-local" id="call-local-video" autoplay playsinline muted></video>
  </div>
  <div class="call-controls">
    <button class="call-btn accept" id="call-accept-btn" onclick="acceptCall()">📞 Accepter</button>
    <button class="call-btn decline" id="call-decline-btn" onclick="declineCall()">✕ Refuser</button>
    <button class="call-btn hidden" id="call-mute-btn" onclick="toggleCallMute()">🎤</button>
    <button class="call-btn end hidden" id="call-end-btn" onclick="endCall()">📵 Raccrocher</button>
  </div>
</div>
`);

// ============ BOUTONS DANS LE CHAT ============
const _chatHead = document.querySelector('.chat-head');
if(_chatHead && !_chatHead.querySelector('.call-btn-audio')){
  _chatHead.insertAdjacentHTML('beforeend', `
    <button class="icon-btn call-btn-audio" onclick="startCall(false)" title="Appel audio">📞</button>
    <button class="icon-btn call-btn-video" onclick="startCall(true)" title="Appel vidéo">🎥</button>
  `);
}
const _chatInput = document.querySelector('.chat-input');
if(_chatInput){
  const sendBtn = _chatInput.querySelector('.send-btn');
  if(sendBtn && !_chatInput.querySelector('.record-btn')){
    sendBtn.insertAdjacentHTML('beforebegin', `<button class="icon-btn record-btn" onclick="startVoiceRecording()" title="Message vocal">🎤</button>`);
  }
}

// ============ ÉTAT ============
let _menuMsgId = null, _menuMsgSender = null;
let _currentMessages = [];
let _mediaRecorder = null, _recordedChunks = [], _recordStartTime = 0, _recordingTimer = null;
let _localStream = null, _remoteStream = null, _peerConnection = null, _callChannel = null;
let _activeCall = null, _callRole = null, _ringTimeout = null;
let _currentVoiceAudio = null, _currentVoiceBtn = null;

// ============ OVERWRITE renderChat ============
window.renderChat = async function(){
  if(!currentChatWith) return;
  const { data: msgs } = await sb.from('messages').select('*')
    .or(`and(sender_email.eq.${currentUser.email},receiver_email.eq.${currentChatWith}),and(sender_email.eq.${currentChatWith},receiver_email.eq.${currentUser.email}),and(sender_email.eq.${currentChatWith},receiver_email.is.null)`)
    .order('created_at', { ascending: true });
  _currentMessages = msgs || [];

  let reactionsByMsg = {};
  const ids = _currentMessages.map(m => m.id);
  if(ids.length){
    const { data: reactions } = await sb.from('message_reactions').select('*').in('message_id', ids);
    (reactions || []).forEach(r => {
      if(!reactionsByMsg[r.message_id]) reactionsByMsg[r.message_id] = {};
      if(!reactionsByMsg[r.message_id][r.emoji]) reactionsByMsg[r.message_id][r.emoji] = [];
      reactionsByMsg[r.message_id][r.emoji].push(r.user_email);
    });
  }

  const box = $('#chat-messages');
  let html = '', lastDay = '';
  _currentMessages.forEach(m => {
    const d = new Date(m.created_at);
    const dayKey = d.toDateString();
    if(dayKey !== lastDay){ html += `<div class="date-sep"><span>${dateLabel(d)}</span></div>`; lastDay = dayKey; }
    if(m.is_system){
      html += `<div class="msg system"><div class="bubble">${esc(m.body)}</div></div>`;
      return;
    }
    const out = m.sender_email === currentUser.email;
    const rxns = reactionsByMsg[m.id] || {};
    const rxnHtml = Object.entries(rxns).map(([emoji, users]) =>
      `<button class="reaction-badge ${users.includes(currentUser.email)?'mine':''}" onclick="event.stopPropagation();toggleReaction('${m.id}','${esc(emoji)}')">${emoji}<span>${users.length}</span></button>`
    ).join('');
    const attrs = `data-id="${m.id}" data-sender="${esc(m.sender_email)}"`;

    if(m.body && m.body.startsWith('[STICKER]:')){
      html += `<div class="msg sticker ${out?'out':'in'}" ${attrs}>
        <div class="sticker-content">${esc(m.body.slice(10))}</div>
        <div class="reactions">${rxnHtml}</div>
        <div class="time">${fmtTime(m.created_at)}</div>
      </div>`;
    } else if(m.body && m.body.startsWith('[AUDIO]:')){
      const rest = m.body.slice(8);
      const idx = rest.lastIndexOf('|');
      const url = idx >= 0 ? rest.slice(0, idx) : rest;
      const dur = idx >= 0 ? parseInt(rest.slice(idx+1)) || 0 : 0;
      html += `<div class="msg voice-msg ${out?'out':'in'}" ${attrs}>
        <div class="bubble">
          <button class="play-btn" style="width:32px;height:32px;font-size:11px" onclick="event.stopPropagation();toggleVoicePlay(this,'${esc(url)}')">▶</button>
          <span style="font-size:12px;opacity:.85">🎤 ${dur?fmtDur(dur):'vocal'}</span>
        </div>
        <div class="reactions">${rxnHtml}</div>
        <div class="time">${fmtTime(m.created_at)}</div>
      </div>`;
    } else {
      html += `<div class="msg ${out?'out':'in'}" ${attrs}>
        <div class="bubble">${esc(m.body)}</div>
        <div class="reactions">${rxnHtml}</div>
        <div class="time">${fmtTime(m.created_at)}</div>
      </div>`;
    }
  });
  box.innerHTML = html || '<p class="muted" style="text-align:center;padding:20px">Début de la conversation.</p>';
  box.scrollTop = box.scrollHeight;
};

// ============ VOIX : LECTURE ============
window.toggleVoicePlay = function(btn, url){
  if(_currentVoiceAudio && !_currentVoiceAudio.paused && _currentVoiceBtn === btn){
    _currentVoiceAudio.pause();
    btn.textContent = '▶';
    return;
  }
  if(_currentVoiceAudio){ _currentVoiceAudio.pause(); if(_currentVoiceBtn) _currentVoiceBtn.textContent = '▶'; }
  _currentVoiceAudio = new Audio(url);
  _currentVoiceBtn = btn;
  btn.textContent = '❚❚';
  _currentVoiceAudio.play().then(() => {
    _currentVoiceAudio.onended = () => { btn.textContent = '▶'; _currentVoiceAudio = null; _currentVoiceBtn = null; };
  }).catch(e => { btn.textContent = '▶'; openModal('Erreur', 'Lecture impossible : ' + esc(e.message)); });
};

// ============ VOIX : ENREGISTREMENT ============
window.startVoiceRecording = async function(){
  if(_mediaRecorder && _mediaRecorder.state === 'recording') return;
  if(!currentChatWith){ openModal('Erreur','Choisis d\'abord un contact.'); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    _recordedChunks = [];
    const options = MediaRecorder.isTypeSupported('audio/webm') ? { mimeType: 'audio/webm' } : {};
    _mediaRecorder = new MediaRecorder(stream, options);
    _mediaRecorder.ondataavailable = e => { if(e.data && e.data.size > 0) _recordedChunks.push(e.data); };
    _mediaRecorder.onstop = _handleRecordingStop;
    _mediaRecorder.start();
    _recordStartTime = Date.now();
    $('#recording-bar').classList.add('show');
    _updateRecordingTimer();
    _recordingTimer = setInterval(_updateRecordingTimer, 500);
    const rb = document.querySelector('.record-btn'); if(rb) rb.classList.add('recording');
  } catch(e){
    openModal('Erreur micro', 'Impossible d\'accéder au microphone.<br><br>Vérifie que tu autorises le micro dans Safari/Chrome.<br><br><small>' + esc(e.message) + '</small>');
  }
};
function _updateRecordingTimer(){
  const secs = Math.floor((Date.now() - _recordStartTime) / 1000);
  $('#recording-time').textContent = fmtDur(secs);
}
window.stopVoiceRecording = function(){
  if(_mediaRecorder && _mediaRecorder.state === 'recording') _mediaRecorder.stop();
  if(_recordingTimer){ clearInterval(_recordingTimer); _recordingTimer = null; }
  $('#recording-bar').classList.remove('show');
  const rb = document.querySelector('.record-btn'); if(rb) rb.classList.remove('recording');
};
window.cancelVoiceRecording = function(){
  if(_mediaRecorder){
    _mediaRecorder.onstop = null;
    if(_mediaRecorder.state === 'recording') _mediaRecorder.stop();
    if(_mediaRecorder.stream) _mediaRecorder.stream.getTracks().forEach(t => t.stop());
  }
  if(_recordingTimer){ clearInterval(_recordingTimer); _recordingTimer = null; }
  $('#recording-bar').classList.remove('show');
  const rb = document.querySelector('.record-btn'); if(rb) rb.classList.remove('recording');
  _mediaRecorder = null;
  _recordedChunks = [];
};
async function _handleRecordingStop(){
  const duration = Math.floor((Date.now() - _recordStartTime) / 1000);
  const mime = (_mediaRecorder && _mediaRecorder.mimeType) || 'audio/webm';
  if(_mediaRecorder && _mediaRecorder.stream) _mediaRecorder.stream.getTracks().forEach(t => t.stop());
  if(duration < 1 || _recordedChunks.length === 0 || !currentChatWith){ _mediaRecorder = null; _recordedChunks = []; return; }
  const blob = new Blob(_recordedChunks, { type: mime });
  const ext = mime.includes('mp4') ? 'm4a' : (mime.includes('webm') ? 'webm' : 'ogg');
  const fileName = `${Date.now()}_${currentUser.email.replace(/[^a-z0-9]/gi,'_')}.${ext}`;
  try {
    const { error: uploadError } = await sb.storage.from('voice').upload(fileName, blob, { contentType: mime });
    if(uploadError) throw uploadError;
    const { data: pub } = sb.storage.from('voice').getPublicUrl(fileName);
    await sb.from('messages').insert({
      sender_email: currentUser.email,
      receiver_email: currentChatWith,
      body: `[AUDIO]:${pub.publicUrl}|${duration}`
    });
    await window.renderChat();
  } catch(e){
    openModal('Erreur', 'Envoi vocal impossible : ' + esc(e.message));
  } finally {
    _mediaRecorder = null;
    _recordedChunks = [];
  }
}

// ============ MENU MESSAGE (appui long) ============
window.showMessageMenu = function(id, sender){
  _menuMsgId = id;
  _menuMsgSender = sender;
  const canDelete = sender === currentUser.email || currentUser.role === 'admin';
  $('#msg-menu-delete').classList.toggle('hidden', !canDelete);
  $('#msg-menu-backdrop').classList.add('show');
  $('#msg-menu').classList.add('show');
};
window.closeMessageMenu = function(){
  _menuMsgId = null; _menuMsgSender = null;
  $('#msg-menu-backdrop').classList.remove('show');
  $('#msg-menu').classList.remove('show');
};
window.quickReact = async function(emoji){
  if(!_menuMsgId) return;
  const id = _menuMsgId;
  closeMessageMenu();
  await toggleReaction(id, emoji);
};
window.toggleReaction = async function(msgId, emoji){
  const { data: existing } = await sb.from('message_reactions')
    .select('id').eq('message_id', msgId).eq('user_email', currentUser.email).eq('emoji', emoji).maybeSingle();
  if(existing){
    await sb.from('message_reactions').delete().eq('id', existing.id);
  } else {
    await sb.from('message_reactions').insert({ message_id: msgId, user_email: currentUser.email, emoji });
  }
  await window.renderChat();
};
window.confirmDeleteMessage = async function(){
  if(!_menuMsgId) return;
  const id

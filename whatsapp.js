/* ============================================================
   ARTIVO — whatsapp.js
   Chat WhatsApp + Actus robustes + Diagnostic
   ============================================================ */

/* ---------- 0. Bandeau d'erreur visible ---------- */
(function(){
  const b = document.createElement('div');
  b.id = 'wa-error-banner';
  b.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#c0392b;color:#fff;padding:10px 14px;font-size:12px;z-index:99999;display:none;box-shadow:0 4px 12px rgba(0,0,0,.3);font-family:Inter,sans-serif;line-height:1.4';
  document.body.appendChild(b);
  const seen = new Set();
  let timer = null;
  window.showErrorBanner = function(msg){
    if (!msg || seen.has(msg)) return;
    seen.add(msg);
    b.innerHTML = `⚠️ ${String(msg).slice(0,300)} <button onclick="this.parentNode.style.display='none'" style="background:none;border:none;color:#fff;font-size:18px;float:right;cursor:pointer;padding:0 4px">×</button>`;
    b.style.display = 'block';
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { b.style.display = 'none'; }, 20000);
  };
  window.__artivoLastError = '';
  window.addEventListener('error', e => {
    window.__artivoLastError = e.message || '';
    window.showErrorBanner('JS : ' + e.message);
  });
  window.addEventListener('unhandledrejection', e => {
    const msg = (e.reason && e.reason.message) ? e.reason.message : String(e.reason || '');
    if (msg) { window.__artivoLastError = msg; window.showErrorBanner('Promesse : ' + msg); }
  });
})();

/* ---------- 1. CSS WhatsApp-style ---------- */
const _waCSS = document.createElement('style');
_waCSS.textContent = `
.wa-layout{display:grid;grid-template-columns:320px 1fr;height:calc(100vh - 190px);min-height:520px;border-radius:14px;overflow:hidden;border:1px solid rgba(201,169,97,.22);box-shadow:0 12px 40px -22px rgba(10,10,10,.25);background:#fff}
@media(max-width:900px){
  .wa-layout{grid-template-columns:1fr;height:calc(100vh - 240px);min-height:500px}
  .wa-layout.show-contacts .wa-main{display:none}
  .wa-layout:not(.show-contacts) .wa-side{display:none}
}
.wa-side{display:flex;flex-direction:column;min-height:0;background:#fff;border-right:1px solid rgba(201,169,97,.22)}
.wa-side-head{display:flex;justify-content:space-between;align-items:center;padding:14px 16px 8px}
.wa-side-title{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:#1a1a1a}
.wa-icon-btn{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:18px;color:#6b6b6b;cursor:pointer;background:transparent;border:none;flex-shrink:0}
.wa-icon-btn:hover{background:rgba(201,169,97,.1);color:#8a6d2f}
.wa-side-search{padding:0 14px 10px}
.wa-side-search input{width:100%;padding:9px 14px;border-radius:10px;background:#faf8f3;border:1px solid transparent;font-size:14px;outline:none}
.wa-side-search input:focus{border-color:#c9a961;background:#fff}
.wa-contacts{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.wa-contact{display:flex;align-items:center;gap:12px;padding:12px 16px;cursor:pointer;border-bottom:1px solid #f7f5f0;transition:background .12s}
.wa-contact:hover,.wa-contact.active{background:#faf8f3}
.wa-avatar{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#8a6d2f);color:#fff;display:grid;place-items:center;font-family:'Playfair Display',serif;font-weight:700;font-size:16px;flex-shrink:0;background-size:cover;background-position:center}
.wa-contact-main{flex:1;min-width:0}
.wa-contact-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.wa-contact-name{font-size:15px;font-weight:500;color:#1a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wa-contact-time{font-size:11px;color:#6b6b6b;flex-shrink:0}
.wa-contact-preview{font-size:13px;color:#6b6b6b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.wa-main{display:flex;flex-direction:column;min-width:0;min-height:0;background:#faf8f3;position:relative}
.wa-header{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#fff;border-bottom:1px solid rgba(201,169,97,.22)}
.wa-back{display:none;width:40px;height:40px;border-radius:50%;font-size:24px;color:#6b6b6b;cursor:pointer;background:transparent;border:none;line-height:1}
@media(max-width:900px){.wa-back{display:grid;place-items:center}}
.wa-header-avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#8a6d2f);color:#fff;display:grid;place-items:center;font-family:'Playfair Display',serif;font-weight:700;font-size:14px;flex-shrink:0;background-size:cover;background-position:center}
.wa-header-info{flex:1;min-width:0}
.wa-header-name{font-size:15px;font-weight:600;color:#1a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wa-header-status{font-size:11px;color:#1e8449;margin-top:1px}
.wa-messages{flex:1;overflow-y:auto;padding:14px 12px 6px;background:#faf8f3;background-image:repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(201,169,97,.05) 40px,rgba(201,169,97,.05) 80px);-webkit-overflow-scrolling:touch}
.wa-date{text-align:center;margin:14px 0 10px}
.wa-date span{display:inline-block;background:#fff;padding:4px 12px;border-radius:12px;font-size:11px;color:#6b6b6b;font-weight:500;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.wa-msg{max-width:78%;margin-bottom:3px;position:relative;display:flex;flex-direction:column}
.wa-msg.in{margin-right:auto;align-items:flex-start}
.wa-msg.out{margin-left:auto;align-items:flex-end}
.wa-msg.gap{margin-top:10px}
.wa-bubble{padding:7px 11px 6px;border-radius:12px;font-size:14.5px;line-height:1.4;word-wrap:break-word;max-width:100%}
.wa-msg.in .wa-bubble{background:#fff;color:#1a1a1a;border-bottom-left-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.wa-msg.out .wa-bubble{background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;border-bottom-right-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.wa-text{white-space:pre-wrap}
.wa-meta{display:flex;justify-content:flex-end;align-items:center;gap:3px;font-size:10px;margin-top:2px}
.wa-msg.in .wa-meta{color:#999}
.wa-msg.out .wa-meta{color:rgba(255,255,255,.9)}
.wa-ticks{font-size:11px;letter-spacing:-2px;font-weight:600}
.wa-msg.wa-sticker .wa-bubble{background:transparent!important;box-shadow:none!important;padding:4px 0}
.wa-sticker-content{font-size:54px;line-height:1.05}
.wa-msg.wa-sticker .wa-meta{color:#6b6b6b}
.wa-voice{display:flex;align-items:center;gap:10px;min-width:170px}
.wa-voice-btn{width:32px;height:32px;border-radius:50%;background:rgba(0,0,0,.15);color:inherit;display:grid;place-items:center;font-size:11px;flex-shrink:0;border:none;cursor:pointer}
.wa-msg.out .wa-voice-btn{background:rgba(255,255,255,.28);color:#fff}
.wa-voice-info{flex:1;font-size:12px}
.wa-system{text-align:center;margin:8px 0}
.wa-system span{display:inline-block;background:rgba(192,57,43,.1);color:#a03a2b;font-size:11.5px;padding:4px 12px;border-radius:12px;font-style:italic}
.wa-reactions{display:flex;gap:4px;flex-wrap:wrap;margin-top:3px}
.wa-reaction{background:rgba(0,0,0,.05);border:1px solid rgba(0,0,0,.06);border-radius:12px;padding:2px 7px;font-size:12px;display:inline-flex;align-items:center;gap:3px;cursor:pointer;font-family:inherit}
.wa-reaction.mine{background:rgba(201,169,97,.25);border-color:#c9a961}
.wa-msg.out .wa-reaction{background:rgba(255,255,255,.28);border-color:rgba(255,255,255,.45);color:#fff}
.wa-empty{text-align:center;padding:30px 20px;color:#6b6b6b;font-size:13px}
.wa-composer{display:flex;align-items:center;gap:6px;padding:8px 10px;background:#fff;border-top:1px solid rgba(201,169,97,.22)}
.wa-composer input{flex:1;padding:10px 14px;border-radius:22px;background:#faf8f3;border:1px solid transparent;font-size:14px;outline:none;min-width:0}
.wa-composer input:focus{border-color:#c9a961;background:#fff}
.wa-send-btn{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;font-size:17px;display:grid;place-items:center;cursor:pointer;border:none;flex-shrink:0}
#emoji-panel,#sticker-panel{position:absolute;left:0;right:0;bottom:62px;background:#fff;border-top:1px solid rgba(201,169,97,.22);box-shadow:0 -8px 24px rgba(0,0,0,.08);padding:10px 12px;display:none;z-index:15;max-height:230px;overflow-y:auto}
#emoji-panel.show,#sticker-panel.show{display:block}
.wa-panel-title{font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#8a6d2f;margin-bottom:8px;font-weight:600}
.wa-emoji-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}
.wa-emoji-grid button{font-size:24px;padding:4px;border-radius:8px;cursor:pointer;background:transparent;border:none}
.wa-emoji-grid button:active{background:#f5f2ec}
.wa-sticker-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.wa-sticker-grid button{font-size:38px;padding:6px;border-radius:10px;cursor:pointer;background:transparent;border:none;line-height:1}
.wa-sticker-grid button:active{background:#f5f2ec}
.news-filters{display:flex;gap:8px;margin-bottom:18px;overflow-x:auto;padding-bottom:4px}
.news-filter{padding:8px 16px;border-radius:20px;background:#fff;border:1px solid rgba(201,169,97,.22);font-size:13px;font-weight:500;white-space:nowrap;cursor:pointer}
.news-filter.active{background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;border-color:transparent}
.news-form{background:#fff;border:1px solid rgba(201,169,97,.22);border-radius:14px;padding:20px;margin-bottom:22px}
.news-form textarea{width:100%;border:1px solid #e5e1d8;border-radius:10px;padding:12px;font-size:14px;resize:vertical;min-height:70px;font-family:inherit}
.news-form-row{display:flex;gap:8px;margin-top:12px;align-items:center;flex-wrap:wrap}
.news-photo-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:8px;background:#faf8f3;border:1px solid rgba(201,169,97,.22);font-size:13px;cursor:pointer}
.news-photo-btn input{display:none}
.news-cat-select{padding:9px 12px;border:1px solid rgba(201,169,97,.22);border-radius:8px;background:#faf8f3;font-size:13px;width:auto;font-family:inherit}
.news-photo-preview{margin-top:10px;position:relative;display:inline-block;max-width:100%}
.news-photo-preview img{max-width:100%;max-height:220px;border-radius:10px;display:block}
.news-photo-preview button{position:absolute;top:6px;right:6px;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.7);color:#fff;font-size:14px;border:none;cursor:pointer}
.news-post{background:#fff;border:1px solid rgba(201,169,97,.22);border-radius:14px;margin-bottom:18px;overflow:hidden}
.news-post-head{display:flex;gap:11px;align-items:center;padding:14px 16px}
.news-post-head .avatar{width:40px;height:40px;font-size:14px;background-size:cover;background-position:center}
.news-post-head .meta{flex:1;min-width:0}
.news-post-head .name{font-size:14px;font-weight:600}
.news-post-head .date{font-size:11px;color:#6b6b6b}
.news-post-head .cat-tag{display:inline-block;font-size:10px;color:#8a6d2f;background:rgba(201,169,97,.15);padding:2px 8px;border-radius:10px;margin-left:6px;text-transform:uppercase;letter-spacing:.05em;font-weight:600}
.news-post-head .actions{display:flex;gap:4px}
.news-post-head .actions button{width:32px;height:32px;border-radius:50%;font-size:15px;color:#6b6b6b;background:transparent;border:none;cursor:pointer}
.news-post-body{padding:0 16px 12px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}
.news-post-image{padding:0 0 4px}
.news-post-image img{width:100%;max-height:500px;object-fit:cover;display:block}
.news-post-audio{padding:0 16px 14px}
.news-post-audio audio{width:100%}
.news-post-audio-title{font-size:12px;color:#6b6b6b;margin-bottom:6px;font-weight:500}
.news-post-foot{display:flex;gap:10px;padding:10px 16px;border-top:1px solid #f0ede5;font-size:13px;color:#6b6b6b;flex-wrap:wrap;align-items:center}
.news-like-btn{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;background:transparent;border:none;cursor:pointer;font-family:inherit;font-size:13px;color:inherit}
.news-like-btn.liked{color:#c0392b;font-weight:600}
.news-comments-toggle{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;cursor:pointer;margin-left:auto}
.news-comments{padding:12px 16px;border-top:1px solid #f0ede5;background:#faf8f3}
.news-comment{display:flex;gap:10px;margin-bottom:12px}
.news-comment .avatar{width:32px;height:32px;font-size:11px;background-size:cover;background-position:center}
.news-comment-body{flex:1;min-width:0}
.news-comment-name{font-size:12px;font-weight:600;margin-bottom:2px}
.news-comment-text{font-size:13px;line-height:1.4;word-wrap:break-word}
.news-comment-date{font-size:10px;color:#6b6b6b;margin-top:2px}
.news-comment-del{font-size:11px;color:#c0392b;margin-left:6px;cursor:pointer}
.news-comment-input-row{display:flex;gap:8px;margin-top:8px}
.news-comment-input-row input{flex:1;padding:9px 12px;font-size:13px;border-radius:20px;background:#fff;border:1px solid #ddd;font-family:inherit}
.news-comment-input-row button{padding:0 16px;border-radius:20px;background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;font-size:13px;font-weight:500;border:none;cursor:pointer}
`;
document.head.appendChild(_waCSS);

/* ---------- 2. Reconstruire #panel-chat en style WhatsApp ---------- */
(function rebuildChatPanel(){
  const panel = document.getElementById('panel-chat');
  if (!panel) return;
  panel.innerHTML = `
    <div class="wa-layout show-contacts" id="wa-layout">
      <div class="wa-side">
        <div class="wa-side-head">
          <div class="wa-side-title">Discussions</div>
          <button class="wa-icon-btn" onclick="openNewChatModal()" title="Nouvelle discussion">＋</button>
        </div>
        <div class="wa-side-search">
          <input id="chat-contact-search" placeholder="Rechercher un artiste…" oninput="waRenderContacts()">
        </div>
        <div class="wa-contacts" id="wa-contacts">
          <div class="wa-empty">Chargement…</div>
        </div>
      </div>
      <div class="wa-main">
        <div class="wa-header">
          <button class="wa-back" onclick="waBackToList()">‹</button>
          <div class="wa-header-avatar" id="wa-header-avatar">?</div>
          <div class="wa-header-info">
            <div class="wa-header-name" id="wa-header-name">Sélectionne une discussion</div>
            <div class="wa-header-status" id="wa-header-status"></div>
          </div>
          <button class="wa-icon-btn" onclick="startCall(false)" title="Appel audio">📞</button>
          <button class="wa-icon-btn" onclick="startCall(true)" title="Appel vidéo">🎥</button>
        </div>
        <div class="wa-messages" id="wa-messages"><div class="wa-empty">Sélectionne un contact pour discuter.</div></div>

        <div id="emoji-panel">
          <div class="wa-panel-title">Émojis</div>
          <div class="wa-emoji-grid">
            ${['😀','😃','😄','😁','😂','🤣','😊','😍','🥰','😘','😎','🤩','🥳','🤔','🤗','🙏','👍','👏','💪','🔥','💯','🎉','🎵','🎶','🎤','🎧','🎸','🥁','🎹','❤️','✨','👑','💰','🚀','🌟','⚡','💥','🎁','🏆','🤝','👊','✌️','🤞','🫶','😭','😱','🤯','😡'].map(e => `<button onclick="insertEmoji('${e}')">${e}</button>`).join('')}
          </div>
        </div>

        <div id="sticker-panel">
          <div class="wa-panel-title">Stickers</div>
          <div class="wa-sticker-grid">
            ${['😂','❤️','🔥','🎉','😎','🥳','🙏','💯','👑','🎵','🎤','🎧','🎸','🥁','🎹','🎶','✨','🌟','💫','⚡','💥','🚀','🌈','🍀','🎁','🏆','👊','✌️','🤝','💪','🙌','👏','🫶','🤩','😍','🤯','😱','🥺','🤡','👻','🎃','🔥🎵','🎉🥳','❤️✨','🎤🎶'].map(e => `<button onclick="sendSticker('${e}')">${e}</button>`).join('')}
          </div>
        </div>

        <div class="wa-composer">
          <button class="wa-icon-btn" onclick="toggleEmojiPanel()" title="Émojis">😊</button>
          <button class="wa-icon-btn" onclick="toggleStickerPanel()" title="Stickers">🎨</button>
          <input id="chat-text" placeholder="Message" oninput="waComposerChange()" onkeydown="if(event.key==='Enter')sendMessage()">
          <button class="wa-icon-btn record-btn" id="wa-mic-btn" onclick="startVoiceRecording()" title="Message vocal">🎤</button>
          <button class="wa-send-btn" id="wa-send-btn" onclick="sendMessage()" style="display:none" title="Envoyer">➤</button>
        </div>
      </div>
    </div>
  `;
})();

/* ---------- 3. Données ---------- */
async function waLoadContacts(){
  if (!currentUser) return;
  try {
    const { data, error } = await sb.from('profiles')
      .select('email, name, avatar_url')
      .eq('role', 'user')
      .eq('banned', false);
    if (error) throw new Error(error.message);
    state.contacts = (data || []).filter(u => u.email !== currentUser.email);
    await waLoadLastMessages();
    waRenderContacts();
    if (!currentChatWith && state.contacts.length) {
      window.waOpenChat(state.contacts[0].email);
    }
  } catch(e) {
    window.showErrorBanner('Contacts : ' + e.message);
    const el = document.getElementById('wa-contacts');
    if (el) el.innerHTML = `<div class="wa-empty">⚠️ ${esc(e.message)}</div>`;
  }
}
window.waLoadContacts = waLoadContacts;

async function waLoadLastMessages(){
  try {
    const me = currentUser.email;
    const { data, error } = await sb.from('messages').select('*')
      .or(`sender_email.eq.${me},receiver_email.eq.${me}`)
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) throw error;
    window._waLastMsgs = {};
    (data || []).forEach(m => {
      if (m.is_system) return;
      const other = m.sender_email === me ? m.receiver_email : m.sender_email;
      if (!other) return;
      if (!window._waLastMsgs[other]) window._waLastMsgs[other] = m;
    });
  } catch(e) {
    window._waLastMsgs = {};
  }
}

/* ---------- 4. Rendu des contacts ---------- */
window.waRenderContacts = function(){
  const el = document.getElementById('wa-contacts');
  if (!el || !currentUser) return;
  const q = (document.getElementById('chat-contact-search')?.value || '').toLowerCase().trim();
  const list = state.contacts.filter(u =>
    !q || (u.name || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q)
  );
  if (!list.length) {
    el.innerHTML = `<div class="wa-empty">${q ? 'Aucun artiste trouvé.' : 'Aucun autre artiste inscrit pour le moment.'}</div>`;
    return;
  }
  const lastMsgs = window._waLastMsgs || {};
  el.innerHTML = list.map(u => {
    const active = u.email === currentChatWith;
    const avatarStyle = u.avatar_url ? `background-image:url('${u.avatar_url}')` : '';
    const avatarContent = u.avatar_url ? '' : initials(u.name || u.email);
    const last = lastMsgs[u.email];
    let preview = 'Appuie pour discuter';
    let time = '';
    if (last) {
      let body = last.body || '';
      if (body.startsWith('[STICKER]:')) preview = '🎨 Sticker';
      else if (body.startsWith('[AUDIO]:')) preview = '🎤 Message vocal';
      else preview = body;
      time = new Date(last.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      if (last.sender_email === currentUser.email) preview = '✓ ' + preview;
    }
    return `
      <div class="wa-contact ${active ? 'active' : ''}" data-email="${esc(u.email)}">
        <div class="wa-avatar" style="${avatarStyle}">${avatarContent}</div>
        <div class="wa-contact-main">
          <div class="wa-contact-top">
            <div class="wa-contact-name">${esc(u.name || u.email)}</div>
            <div class="wa-contact-time">${time}</div>
          </div>
          <div class="wa-contact-preview">${esc(preview)}</div>
        </div>
      </div>`;
  }).join('');
  el.querySelectorAll('.wa-contact').forEach(node => {
    node.onclick = () => window.waOpenChat(node.dataset.email);
  });
};

/* ---------- 5. Ouvrir un chat ---------- */
window.waOpenChat = async function(email){
  currentChatWith = email;
  const layout = document.getElementById('wa-layout');
  if (layout) layout.classList.remove('show-contacts');
  const u = state.contacts.find(x => x.email === email);
  const nameEl = document.getElementById('wa-header-name');
  const statusEl = document.getElementById('wa-header-status');
  const avatarEl = document.getElementById('wa-header-avatar');
  if (nameEl) nameEl.textContent = u ? u.name : email;
  if (statusEl) statusEl.textContent = '● En ligne';
  if (avatarEl) {
    if (u && u.avatar_url) {
      avatarEl.style.backgroundImage = `url('${u.avatar_url}')`;
      avatarEl.textContent = '';
    } else {
      avatarEl.style.backgroundImage = '';
      avatarEl.textContent = initials(u ? u.name : email);
    }
  }
  try { localStorage.setItem('artivo_lastread_' + email, String(Date.now())); } catch(e){}
  await waRenderChat();
  waRenderContacts();
};

window.waBackToList = function(){
  const layout = document.getElementById('wa-layout');
  if (layout) layout.classList.add('show-contacts');
};

/* ---------- 6. Rendu des messages ---------- */
function waDateLabel(d){
  const today = new Date();
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const dd = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.round((t0 - dd) / 86400000);
  if (diff === 0) return "Aujourd'hui";
  if (diff === 1) return "Hier";
  return dd.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: dd.getFullYear() !== today.getFullYear() ? 'numeric' : undefined });
}

window.waRenderChat = async function(){
  const box = document.getElementById('wa-messages');
  if (!box || !currentUser) return;
  if (!currentChatWith) {
    box.innerHTML = '<div class="wa-empty">Sélectionne une conversation.</div>';
    return;
  }
  try {
    const me = currentUser.email;
    const them = currentChatWith;
    const { data: msgs, error } = await sb.from('messages').select('*')
      .or(`and(sender_email.eq.${me},receiver_email.eq.${them}),and(sender_email.eq.${them},receiver_email.eq.${me}),and(sender_email.eq.${them},receiver_email.is.null)`)
      .order('created_at', { ascending: true })
      .limit(300);
    if (error) throw error;
    const messages = msgs || [];
    window._currentMessages = messages;
    try { _currentMessages = messages; } catch(e) {}

    let reactionsByMsg = {};
    if (messages.length) {
      try {
        const ids = messages.map(m => m.id);
        const { data: reactions } = await sb.from('message_reactions').select('*').in('message_id', ids);
        (reactions || []).forEach(r => {
          if (!reactionsByMsg[r.message_id]) reactionsByMsg[r.message_id] = {};
          if (!reactionsByMsg[r.message_id][r.emoji]) reactionsByMsg[r.message_id][r.emoji] = [];
          reactionsByMsg[r.message_id][r.emoji].push(r.user_email);
        });
      } catch(e) {}
    }

    let html = '';
    let lastDay = '';
    let lastSender = '';
    messages.forEach(m => {
      const d = new Date(m.created_at);
      const dayKey = d.toDateString();
      if (dayKey !== lastDay) {
        html += `<div class="wa-date"><span>${waDateLabel(d)}</span></div>`;
        lastDay = dayKey;
        lastSender = '';
      }
      if (m.is_system) {
        html += `<div class="wa-system"><span>${esc(m.body)}</span></div>`;
        lastSender = '';
        return;
      }
      const out = m.sender_email === me;
      const gap = (m.sender_email !== lastSender) ? 'gap' : '';
      lastSender = m.sender_email;
      const time = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      const ticks = out ? '<span class="wa-ticks">✓✓</span>' : '';
      const rxns = reactionsByMsg[m.id] || {};
      const rxnsHtml = Object.entries(rxns).map(([emoji, users]) =>
        `<button class="wa-reaction ${users.includes(me) ? 'mine' : ''}" onclick="event.stopPropagation();toggleReaction('${m.id}','${esc(emoji)}')">${emoji}<span>${users.length}</span></button>`
      ).join('');
      const idAttr = `data-id="${m.id}" data-sender="${esc(m.sender_email)}"`;
      let body;
      if (m.body && m.body.startsWith('[STICKER]:')) {
        body = `<div class="wa-bubble"><div class="wa-sticker-content">${esc(m.body.slice(10))}</div><div class="wa-meta">${time} ${ticks}</div></div>`;
        html += `<div class="wa-msg msg wa-sticker ${out ? 'out' : 'in'} ${gap}" ${idAttr}>${body}${rxnsHtml ? `<div class="wa-reactions">${rxnsHtml}</div>` : ''}</div>`;
      } else if (m.body && m.body.startsWith('[AUDIO]:')) {
        const rest = m.body.slice(8);
        const sep = rest.lastIndexOf('|');
        const url = sep >= 0 ? rest.slice(0, sep) : rest;
        const dur = sep >= 0 ? parseInt(rest.slice(sep + 1)) || 0 : 0;
        body = `<div class="wa-bubble"><div class="wa-voice"><button class="wa-voice-btn" onclick="event.stopPropagation();toggleVoicePlay(this,'${esc(url)}')">▶</button><div class="wa-voice-info">🎤 ${dur ? fmtDur(dur) : 'vocal'}</div></div><div class="wa-meta">${time} ${ticks}</div></div>`;
        html += `<div class="wa-msg msg ${out ? 'out' : 'in'} ${gap}" ${idAttr}>${body}${rxnsHtml ? `<div class="wa-reactions">${rxnsHtml}</div>` : ''}</div>`;
      } else {
        body = `<div class="wa-bubble"><div class="wa-text">${esc(m.body)}</div><div class="wa-meta">${time} ${ticks}</div></div>`;
        html += `<div class="wa-msg msg ${out ? 'out' : 'in'} ${gap}" ${idAttr}>${body}${rxnsHtml ? `<div class="wa-reactions">${rxnsHtml}</div>` : ''}</div>`;
      }
    });
    box.innerHTML = html || '<div class="wa-empty">Commence la conversation ci-dessous 👇</div>';
    box.scrollTop = box.scrollHeight;
  } catch(e) {
    window.showErrorBanner('Messages : ' + e.message);
    box.innerHTML = `<div class="wa-empty">⚠️ ${esc(e.message)}</div>`;
  }
};

/* ---------- 7. Envoi + composer ---------- */
window.waComposerChange = function(){
  const input = document.getElementById('chat-text');
  const sendBtn = document.getElementById('wa-send-btn');
  const micBtn = document.getElementById('wa-mic-btn');
  if (!input || !sendBtn || !micBtn) return;
  if (input.value.trim().length > 0) {
    sendBtn.style.display = 'grid';
    micBtn.style.display = 'none';
  } else {
    sendBtn.style.display = 'none';
    micBtn.style.display = 'grid';
  }
};

window.waSendMessage = async function(){
  const input = document.getElementById('chat-text');
  if (!input || !currentChatWith || !currentUser) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  window.waComposerChange();
  try {
    const { error } = await sb.from('messages').insert({
      sender_email: currentUser.email,
      receiver_email: currentChatWith,
      body: text
    });
    if (error) throw error;
    await waRenderChat();
    await waLoadLastMessages();
    waRenderContacts();
  } catch(e) {
    window.showErrorBanner('Envoi : ' + e.message);
    input.value = text;
    window.waComposerChange();
  }
};

/* ---------- 8. Overrides globaux (chat) ---------- */
window.renderContacts = function(){ window.waRenderContacts(); };
window.openChat = function(email){ window.waOpenChat(email); };
window.renderChat = function(){ window.waRenderChat(); };
window.sendMessage = function(){ window.waSendMessage(); };
window.refreshContacts = async function(){ await waLoadContacts(); };

/* ---------- 9. Actus robustes ---------- */
var _waNewsPosts = [];
var _waNewsComments = {};
var _waNewsPhotoBlob = null;
window._waNewsFilter = 'all';

function waResizeImage(file, maxSize){
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(b => b ? resolve(b) : reject(new Error('Canvas failed')), 'image/jpeg', 0.85);
        } catch(err){ reject(err); }
      };
      img.onerror = () => reject(new Error('Image illisible'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Lecture échouée'));
    reader.readAsDataURL(file);
  });
}

window.handleNewsPhoto = async function(e){
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  e.target.value = '';
  if (!file.type.startsWith('image/')) { openModal('Erreur', 'Choisis une image.'); return; }
  if (file.size > 12 * 1024 * 1024) { openModal('Erreur', 'Photo trop lourde (max 12 Mo).'); return; }
  const status = document.getElementById('news-photo-status');
  if (status) status.textContent = 'Traitement…';
  try {
    const blob = await waResizeImage(file, 1200);
    _waNewsPhotoBlob = blob;
    document.getElementById('news-photo-img').src = URL.createObjectURL(blob);
    document.getElementById('news-photo-preview').classList.remove('hidden');
    if (status) status.textContent = 'Photo prête';
  } catch(e) {
    if (status) status.textContent = '';
    openModal('Erreur', esc(e.message));
  }
};

window.clearNewsPhoto = function(){
  _waNewsPhotoBlob = null;
  const prev = document.getElementById('news-photo-preview');
  if (prev) prev.classList.add('hidden');
  const status = document.getElementById('news-photo-status');
  if (status) status.textContent = '';
};

window.publishPost = async function(){
  const bodyEl = document.getElementById('news-body');
  const catEl = document.getElementById('news-category');
  const body = bodyEl ? bodyEl.value.trim() : '';
  const category = catEl ? catEl.value : 'actus';
  if (!body && !_waNewsPhotoBlob) { openModal('Erreur', 'Écris un texte ou ajoute une photo.'); return; }
  const btn = document.getElementById('news-publish-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Publication…'; }
  try {
    let imageUrl = null;
    if (_waNewsPhotoBlob) {
      const fileName = `${currentUser.id}_${Date.now()}.jpg`;
      const { error: upErr } = await sb.storage.from('posts').upload(fileName, _waNewsPhotoBlob, { contentType: 'image/jpeg' });
      if (upErr) throw upErr;
      const { data: pub } = sb.storage.from('posts').getPublicUrl(fileName);
      imageUrl = pub.publicUrl;
    }
    const { error } = await sb.from('posts').insert({
      author_email: currentUser.email,
      author_name: currentUser.name,
      body: body || '',
      image_url: imageUrl,
      category
    });
    if (error) throw error;
    if (bodyEl) bodyEl.value = '';
    clearNewsPhoto();
    await loadNewsFeed();
  } catch(e) {
    openModal('Erreur', esc(e.message));
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Publier'; }
  }
};

window.loadNewsFeed = async function(){
  const list = document.getElementById('news-list');
  if (!list) return;
  try {
    const [postsRes, likesRes, commentsRes] = await Promise.all([
      sb.from('posts').select('*').limit(80),
      sb.from('post_likes').select('*'),
      sb.from('post_comments').select('*')
    ]);
    if (postsRes.error) throw new Error(postsRes.error.message);
    const posts = (postsRes.data || []).slice().sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
    const likes = likesRes.data || [];
    const comments = commentsRes.data || [];
    _waNewsComments = {};
    comments.forEach(c => {
      if (!_waNewsComments[c.post_id]) _waNewsComments[c.post_id] = [];
      _waNewsComments[c.post_id].push(c);
    });
    _waNewsPosts = posts.map(p => ({
      ...p,
      likes: likes.filter(l => l.post_id === p.id).map(l => l.user_email)
    }));
    window.renderNewsFeed();
  } catch(e) {
    window.showErrorBanner('Actus : ' + e.message);
    list.innerHTML = `<div class="wa-empty">⚠️ Impossible de charger les actus.<br><small>${esc(e.message)}</small></div>`;
  }
};

window.renderNewsFeed = function(){
  const list = document.getElementById('news-list');
  if (!list) return;
  let filtered = _waNewsPosts;
  if (window._waNewsFilter !== 'all') {
    filtered = _waNewsPosts.filter(p => (p.category || 'actus') === window._waNewsFilter);
  }
  if (!filtered.length) {
    list.innerHTML = '<div class="wa-empty">Aucune publication pour le moment. Sois le premier à publier !</div>';
    return;
  }
  list.innerHTML = filtered.map(p => {
    const liked = p.likes.includes(currentUser.email);
    const isAuthor = p.author_email === currentUser.email;
    const isAdmin = currentUser.role === 'admin';
    const avatarUrl = (typeof getAvatarUrl === 'function') ? getAvatarUrl(p.author_email) : null;
    const avatarStyle = avatarUrl ? `background-image:url('${avatarUrl}')` : '';
    const avatarContent = avatarUrl ? '' : initials(p.author_name || p.author_email);
    const comments = _waNewsComments[p.id] || [];
    const catLabel = p.category === 'projet' ? '🎯 Projet' : p.category === 'sortie' ? '🎵 Sortie' : '📰 Actu';
    const catTag = (p.category && p.category !== 'actus') ? `<span class="cat-tag">${catLabel}</span>` : '';
    const commentsHtml = comments.map(c => {
      const canDelete = c.author_email === currentUser.email || isAdmin;
      const cAvatar = (typeof getAvatarUrl === 'function') ? getAvatarUrl(c.author_email) : null;
      const cAvatarStyle = cAvatar ? `background-image:url('${cAvatar}')` : '';
      const cAvatarContent = cAvatar ? '' : initials(c.author_name);
      return `
        <div class="news-comment">
          <div class="avatar ${cAvatar ? 'has-avatar' : ''}" style="${cAvatarStyle}">${cAvatarContent}</div>
          <div class="news-comment-body">
            <div class="news-comment-name">${esc(c.author_name)}</div>
            <div class="news-comment-text">${esc(c.body)}</div>
            <div class="news-comment-date">${fmtTime(c.created_at)}${canDelete ? `<span class="news-comment-del" onclick="deleteComment('${c.id}')">🗑</span>` : ''}</div>
          </div>
        </div>`;
    }).join('');
    const likeCount = p.likes.length;
    const likeLabel = likeCount === 0 ? "J'aime" : (likeCount === 1 ? "1 j'aime" : `${likeCount} j'aimes`);
    return `
      <div class="news-post" id="post-${p.id}">
        <div class="news-post-head">
          <div class="avatar ${avatarUrl ? 'has-avatar' : ''}" style="${avatarStyle}">${avatarContent}</div>
          <div class="meta">
            <div class="name">${esc(p.author_name)}${catTag}</div>
            <div class="date">${fmtTime(p.created_at)}</div>
          </div>
          <div class="actions">
            <button onclick="reportPost('${p.id}')" title="Signaler" style="color:#e67e22">⚑</button>
            ${(isAuthor || isAdmin) ? `<button onclick="deletePost('${p.id}')" title="Supprimer">🗑</button>` : ''}
          </div>
        </div>
        ${p.body ? `<div class="news-post-body">${esc(p.body)}</div>` : ''}
        ${p.image_url ? `<div class="news-post-image"><img src="${p.image_url}" alt=""></div>` : ''}
        ${p.audio_url ? `<div class="news-post-audio">${p.audio_title ? `<div class="news-post-audio-title">🎵 ${esc(p.audio_title)}</div>` : ''}<audio controls preload="none" src="${p.audio_url}"></audio></div>` : ''}
        <div class="news-post-foot">
          <button class="news-like-btn ${liked ? 'liked' : ''}" onclick="togglePostLike('${p.id}')">
            ${liked ? '❤️' : '🤍'} <span>${likeLabel}</span>
          </button>
          <span class="news-comments-toggle" onclick="toggleComments('${p.id}')">
            💬 ${comments.length} ${comments.length === 1 ? 'commentaire' : 'commentaires'}
          </span>
        </div>
        <div class="news-comments ${comments.length ? '' : 'hidden'}" id="comments-${p.id}">
          ${commentsHtml}
          <div class="news-comment-input-row">
            <input id="comment-input-${p.id}" placeholder="Écrire un commentaire…" onkeydown="if(event.key==='Enter')postComment('${p.id}')">
            <button onclick="postComment('${p.id}')">Envoyer</button>
          </div>
        </div>
      </div>`;
  }).join('');
};

window.toggleComments = function(postId){
  const el = document.getElementById('comments-' + postId);
  if (el) el.classList.toggle('hidden');
};

window.togglePostLike = async function(postId){
  const post = _waNewsPosts.find(p => p.id === postId);
  if (!post) return;
  const liked = post.likes.includes(currentUser.email);
  try {
    if (liked) {
      await sb.from('post_likes').delete().eq('post_id', postId).eq('user_email', currentUser.email);
    } else {
      await sb.from('post_likes').insert({ post_id: postId, user_email: currentUser.email });
    }
    await loadNewsFeed();
  } catch(e) {
    window.showErrorBanner('Like : ' + e.message);
  }
};

window.deletePost = async function(postId){
  if (!confirm('Supprimer cette publication ?')) return;
  const post = _waNewsPosts.find(p => p.id === postId);
  if (post && post.image_url && post.image_url.includes('/posts/')) {
    const name = post.image_url.split('/posts/').pop().split('?')[0];
    try { await sb.storage.from('posts').remove([decodeURIComponent(name)]); } catch(e) {}
  }
  try {
    await sb.from('posts').delete().eq('id', postId);
    await loadNewsFeed();
  } catch(e) {
    window.showErrorBanner('Suppression : ' + e.message);
  }
};

window.postComment = async function(postId){
  const input = document.getElementById('comment-input-' + postId);
  if (!input) return;
  const body = input.value.trim();
  if (!body) return;
  input.value = '';
  try {
    const { error } = await sb.from('post_comments').insert({
      post_id: postId,
      author_email: currentUser.email,
      author_name: currentUser.name,
      body
    });
    if (error) throw error;
    await loadNewsFeed();
  } catch(e) {
    window.showErrorBanner('Commentaire : ' + e.message);
  }
};

window.deleteComment = async function(commentId){
  if (!confirm('Supprimer ce commentaire ?')) return;
  try {
    await sb.from('post_comments').delete().eq('id', commentId);
    await loadNewsFeed();
  } catch(e) {
    window.showErrorBanner('Suppression : ' + e.message);
  }
};

window.setNewsFilter = function(cat){
  window._waNewsFilter = cat;
  document.querySelectorAll('.news-filter').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  window.renderNewsFeed();
};

/* ---------- 10. S'assurer que le panneau Actus existe ---------- */
(function ensureNewsPanel(){
  if (document.getElementById('panel-news')) return;
  const sidebarFoot = document.querySelector('.sidebar-foot');
  if (sidebarFoot && !document.querySelector('.nav-item[data-tab="news"]')) {
    sidebarFoot.insertAdjacentHTML('beforebegin', `
      <div class="nav-item" data-tab="news" onclick="switchTab('news')">
        <span class="ic">📰</span><span class="label">Actus</span>
      </div>`);
  }
  const content = document.querySelector('.content');
  if (content) {
    content.insertAdjacentHTML('beforeend', `
      <div class="tab-panel" id="panel-news">
        <div class="page-head"><h2>Fil d'actualité</h2><p>Partagez vos projets, sorties et news avec la communauté.</p></div>
        <div class="news-form">
          <textarea id="news-body" placeholder="Quoi de neuf ? Un nouveau projet ? Une sortie à venir ?"></textarea>
          <div class="news-form-row">
            <select class="news-cat-select" id="news-category">
              <option value="actus">📰 Actu</option>
              <option value="projet">🎯 Projet en cours</option>
              <option value="sortie">🎵 Sortie</option>
            </select>
            <label class="news-photo-btn">📷 Photo<input type="file" id="news-photo-input" accept="image/*" onchange="handleNewsPhoto(event)"></label>
            <span class="muted" id="news-photo-status"></span>
            <button class="btn btn-gold" style="margin-left:auto" id="news-publish-btn" onclick="publishPost()">Publier</button>
          </div>
          <div class="news-photo-preview hidden" id="news-photo-preview">
            <img id="news-photo-img" src="">
            <button onclick="clearNewsPhoto()">✕</button>
          </div>
        </div>
        <div class="news-filters" id="news-filters">
          <button class="news-filter active" data-cat="all" onclick="setNewsFilter('all')">Tout</button>
          <button class="news-filter" data-cat="actus" onclick="setNewsFilter('actus')">📰 Actus</button>
          <button class="news-filter" data-cat="projet" onclick="setNewsFilter('projet')">🎯 Projets</button>
          <button class="news-filter" data-cat="sortie" onclick="setNewsFilter('sortie')">🎵 Sorties</button>
        </div>
        <div id="news-list"><div class="wa-empty">Chargement…</div></div>
      </div>`);
  }
})();

/* ---------- 11. Wrap switchTab (charger chat + actus) ---------- */
const _origSwitchTabWA = window.switchTab;
window.switchTab = function(tab){
  _origSwitchTabWA(tab);
  if (tab === 'chat') {
    setTimeout(() => { waLoadContacts(); if (currentChatWith) waRenderChat(); }, 60);
  }
  if (tab === 'news') {
    setTimeout(() => { loadNewsFeed(); }, 60);
  }
};

/* ---------- 12. Diagnostic (admin uniquement) ---------- */
async function runDiagnostics(){
  const lines = [];
  const tables = ['messages', 'posts', 'post_likes', 'post_comments', 'message_reactions', 'profiles', 'reports', 'studio_recordings'];
  for (const t of tables) {
    try {
      const { error, count } = await sb.from(t).select('*', { count: 'exact', head: true });
      if (error) lines.push(`❌ ${t} : ${error.message}`);
      else lines.push(`✅ ${t} : ${count ?? '?'} lignes`);
    } catch(e) {
      lines.push(`❌ ${t} : ${e.message}`);
    }
  }
  try {
    const { data, error } = await sb.rpc('get_artists');
    if (error) lines.push(`❌ RPC get_artists : ${error.message}`);
    else lines.push(`✅ RPC get_artists : ${(data || []).length} artistes`);
  } catch(e) {
    lines.push(`❌ RPC get_artists : ${e.message}`);
  }
  lines.push(`👤 Utilisateur : ${currentUser ? currentUser.email + ' (' + currentUser.role + ')' : 'non connecté'}`);
  lines.push(`📂 Onglet : ${currentTab}, chat avec : ${currentChatWith || '—'}`);
  lines.push(`👥 Contacts chargés : ${state.contacts.length}`);
  lines.push(`📰 News : ${_waNewsPosts.length} posts chargés`);
  lines.push(`💬 Messages conversation : ${(window._currentMessages || []).length}`);
  if (window.__artivoLastError) lines.push(`⚠️ Dernière erreur JS : ${window.__artivoLastError}`);
  const report = lines.join('\n');
  openModal('🔧 Diagnostic', `
    <pre style="background:#0a0a0a;color:#e6cf9a;padding:12px;border-radius:8px;font-size:11px;line-height:1.5;max-height:50vh;overflow:auto;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,monospace">${esc(report)}</pre>
    <button class="btn btn-gold btn-block" style="margin-top:12px" id="wa-diag-copy">📋 Copier le rapport</button>
    <button class="btn btn-ghost btn-block" style="margin-top:8px" onclick="closeModal()">Fermer</button>
  `);
  const copyBtn = document.getElementById('wa-diag-copy');
  if (copyBtn) {
    copyBtn.onclick = () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(report).then(() => {
          copyBtn.textContent = '✅ Copié !';
        }).catch(() => {
          copyBtn.textContent = '⚠️ Copie manuelle : sélectionne le texte';
        });
      } else {
        copyBtn.textContent = '⚠️ Sélectionne le texte à la main';
      }
    };
  }
}

setInterval(() => {
  const shouldShow = currentUser && currentUser.role === 'admin';
  const btn = document.getElementById('wa-diag-btn');
  if (shouldShow && !btn) {
    const b = document.createElement('button');
    b.id = 'wa-diag-btn';
    b.textContent = '🔧';
    b.title = 'Diagnostic';
    b.style.cssText = 'position:fixed;left:16px;bottom:100px;width:44px;height:44px;border-radius:50%;background:#0a0a0a;color:#e6cf9a;font-size:18px;border:1px solid rgba(201,169,97,.4);z-index:998;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)';
    b.onclick = runDiagnostics;
    document.body.appendChild(b);
  } else if (!shouldShow && btn) {
    btn.remove();
  }
}, 2000);

/* ---------- 13. Init ---------- */
setTimeout(() => {
  if (currentUser) {
    waLoadContacts();
    if (currentChatWith) waRenderChat();
  }
}, 600);

/* ---------- 14. Realtime messages → re-render chat + refresh previews ---------- */
try {
  sb.channel('wa-rt-fix')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, async () => {
      if (currentTab === 'chat') {
        await waRenderChat();
        await waLoadLastMessages();
        waRenderContacts();
      }
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, async () => {
      if (currentTab === 'news') await loadNewsFeed();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'post_comments' }, async () => {
      if (currentTab === 'news') await loadNewsFeed();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'post_likes' }, async () => {
      if (currentTab === 'news') await loadNewsFeed();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'message_reactions' }, async () => {
      if (currentTab === 'chat') await waRenderChat();
    })
    .subscribe();
} catch(e) { console.warn('Realtime setup error', e); }

console.log('✅ whatsapp.js chargé : chat WhatsApp + actus robustes');

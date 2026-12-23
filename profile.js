/* ============================================================
   ARTIVO — profile.js
   Photo de profil + nom modifiable + affichage partout
   ============================================================ */

/* ---------- CSS ---------- */
const _pstyle = document.createElement('style');
_pstyle.textContent = `
.profile-top-btn{width:42px;height:42px;border-radius:50%;padding:0;flex-shrink:0;background:transparent;display:grid;place-items:center;cursor:pointer;border:none}
.profile-top-avatar{width:42px;height:42px;cursor:pointer;transition:transform .15s}
.profile-top-btn:hover .profile-top-avatar,.profile-top-btn:active .profile-top-avatar{transform:scale(1.08)}
.avatar.has-avatar{color:transparent}
.user-chip{cursor:pointer;transition:background .15s}
.user-chip:hover{background:rgba(255,255,255,.1)}
.profile-modal-backdrop{position:fixed;inset:0;background:rgba(10,10,10,.75);backdrop-filter:blur(6px);z-index:1200;display:none;align-items:center;justify-content:center;padding:20px}
.profile-modal-backdrop.show{display:flex}
.profile-modal{background:#fff;border-radius:18px;padding:28px;max-width:440px;width:100%;box-shadow:var(--shadow);max-height:90vh;overflow-y:auto}
.profile-modal h2{font-size:24px;margin-bottom:20px}
.profile-photo-section{display:flex;gap:18px;align-items:center;margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid #f0ede5}
.profile-photo-preview{width:88px;height:88px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#8a6d2f);display:grid;place-items:center;font-family:'Playfair Display',serif;font-weight:700;font-size:32px;color:#fff;background-size:cover;background-position:center;flex-shrink:0;transition:opacity .2s}
.profile-photo-actions{flex:1;min-width:0}
.profile-photo-actions label.btn{display:inline-flex;cursor:pointer;padding:10px 18px;font-size:13px}
.profile-photo-actions .muted{display:block;margin-top:6px}
.profile-uploading{opacity:.5;pointer-events:none}
`;
document.head.appendChild(_pstyle);

/* ---------- Modal HTML ---------- */
document.body.insertAdjacentHTML('beforeend', `
<div class="profile-modal-backdrop" id="profile-modal-backdrop" onclick="if(event.target===this)closeProfileModal()">
  <div class="profile-modal">
    <h2>Mon profil</h2>
    <div class="profile-photo-section">
      <div class="profile-photo-preview" id="profile-photo-preview">?</div>
      <div class="profile-photo-actions">
        <label class="btn btn-gold" for="profile-photo-input">📷 Changer la photo</label>
        <input type="file" id="profile-photo-input" accept="image/*" style="display:none" onchange="handleProfilePhotoChange(event)">
        <small class="muted">JPG, PNG · recadrée automatiquement</small>
      </div>
    </div>
    <div class="form-group">
      <label>Nom d'artiste</label>
      <input id="profile-name-input" placeholder="Ton nom public">
      <small class="muted">Visible par les autres artistes dans les recherches et discussions.</small>
    </div>
    <button class="btn btn-gold btn-block" id="profile-save-btn" onclick="saveProfile()">Enregistrer le nom</button>
    <button class="btn btn-ghost btn-block" style="margin-top:8px" onclick="closeProfileModal()">Fermer</button>
  </div>
</div>
`);

/* ---------- Helpers ---------- */
window.setAvatar = function(el, name, url){
  if(!el) return;
  if(url){
    el.style.backgroundImage = `url("${url}")`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    el.textContent = '';
    el.classList.add('has-avatar');
  } else {
    el.style.backgroundImage = '';
    el.textContent = initials(name || '?');
    el.classList.remove('has-avatar');
  }
};

window.getAvatarUrl = function(email){
  if(!email) return null;
  if(currentUser && email === currentUser.email) return currentUser.avatar_url || null;
  const c = state.contacts.find(x => x.email === email) || state.allProfiles.find(x => x.email === email);
  return (c && c.avatar_url) || null;
};

/* ---------- Bouton profil dans la topbar ---------- */
(function addTopbarAvatar(){
  const notifWrap = document.querySelector('.notif-wrap');
  if(!notifWrap || document.querySelector('.profile-top-btn')) return;
  notifWrap.insertAdjacentHTML('afterend', `
    <button class="profile-top-btn" onclick="openProfileModal()" aria-label="Mon profil">
      <div class="avatar profile-top-avatar" id="profile-top-avatar">?</div>
    </button>
  `);
})();

window.updateMyAvatars = function(){
  if(!currentUser) return;
  const url = currentUser.avatar_url || null;
  const name = currentUser.name || '?';
  window.setAvatar(document.getElementById('user-avatar'), name, url);
  window.setAvatar(document.getElementById('profile-top-avatar'), name, url);
  window.setAvatar(document.getElementById('profile-photo-preview'), name, url);
  const chatAvatar = document.getElementById('chat-avatar');
  if(chatAvatar && currentChatWith){
    const u = state.contacts.find(x => x.email === currentChatWith);
    if(u) window.setAvatar(chatAvatar, u.name, u.avatar_url || null);
  }
};

/* ---------- Override enterApp ---------- */
const _origEnterApp = window.enterApp;
if(_origEnterApp){
  window.enterApp = async function(){
    await _origEnterApp();
    setTimeout(() => {
      window.updateMyAvatars();
      const chip = document.querySelector('.user-chip');
      if(chip) chip.onclick = openProfileModal;
    }, 200);
  };
}

/* ---------- Override renderContacts ---------- */
window.renderContacts = function(){
  const q = (document.getElementById('chat-contact-search')?.value || '').toLowerCase().trim();
  const list = state.contacts.filter(u =>
    !q || (u.name||'').toLowerCase().includes(q) || (u.email||'').toLowerCase().includes(q)
  );
  const contactsEl = document.getElementById('contacts');
  if(!contactsEl) return;
  contactsEl.innerHTML = list.length ? list.map(u => {
    const hasAvatar = !!u.avatar_url;
    const bg = hasAvatar ? `background-image:url('${u.avatar_url}');background-size:cover;background-position:center` : '';
    const content = hasAvatar ? '' : initials(u.name);
    return `
      <div class="contact ${currentChatWith === u.email ? 'active' : ''}" onclick="openChat(decodeURIComponent('${encodeURIComponent(u.email)}'))">
        <div class="avatar ${hasAvatar?'has-avatar':''}" style="${bg}">${content}</div>
        <div style="flex:1;min-width:0"><div class="name">${esc(u.name)}</div><div class="preview">${esc(u.email)}</div></div>
      </div>`;
  }).join('') : '<p class="muted" style="padding:20px;text-align:center">Aucun artiste trouvé.</p>';
};

/* ---------- Override openChat ---------- */
const _origOpenChat = window.openChat;
if(_origOpenChat){
  window.openChat = function(email){
    _origOpenChat(email);
    const u = state.contacts.find(x => x.email === email);
    if(u) window.setAvatar(document.getElementById('chat-avatar'), u.name, u.avatar_url || null);
  };
}

/* ---------- Override renderNewChatList ---------- */
window.renderNewChatList = function(){
  const q = (document.getElementById('new-chat-search')?.value || '').toLowerCase().trim();
  const list = state.contacts.filter(u =>
    !q || (u.name||'').toLowerCase().includes(q) || (u.email||'').toLowerCase().includes(q)
  );
  const el = document.getElementById('new-chat-list');
  if(!el) return;
  el.innerHTML = list.length ? list.map(u => {
    const hasAvatar = !!u.avatar_url;
    const bg = hasAvatar ? `background-image:url('${u.avatar_url}');background-size:cover;background-position:center` : '';
    const content = hasAvatar ? '' : initials(u.name);
    return `
      <div class="contact" onclick="startNewChat(decodeURIComponent('${encodeURIComponent(u.email)}'))">
        <div class="avatar ${hasAvatar?'has-avatar':''}" style="${bg}">${content}</div>
        <div style="flex:1;min-width:0"><div class="name">${esc(u.name)}</div><div class="preview">${esc(u.email)}</div></div>
      </div>`;
  }).join('') : '<p class="muted" style="padding:20px;text-align:center">Aucun artiste trouvé.</p>';
};

/* ---------- Modal open / close ---------- */
window.openProfileModal = function(){
  if(!currentUser) return;
  document.getElementById('profile-name-input').value = currentUser.name || '';
  window.updateMyAvatars();
  document.getElementById('profile-modal-backdrop').classList.add('show');
};
window.closeProfileModal = function(){
  document.getElementById('profile-modal-backdrop').classList.remove('show');
};
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && document.getElementById('profile-modal-backdrop')?.classList.contains('show')){
    window.closeProfileModal();
  }
});

/* ---------- Redimensionnement image (canvas) ---------- */
function _resizeImage(file, maxSize = 400){
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const size = Math.min(img.width, img.height);
          const sx = (img.width - size) / 2;
          const sy = (img.height - size) / 2;
          canvas.width = maxSize;
          canvas.height = maxSize;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, sx, sy, size, size, 0, 0, maxSize, maxSize);
          canvas.toBlob(blob => {
            if(blob) resolve(blob);
            else reject(new Error('Canvas failed'));
          }, 'image/jpeg', 0.85);
        } catch(err){ reject(err); }
      };
      img.onerror = () => reject(new Error('Image illisible'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Lecture échouée'));
    reader.readAsDataURL(file);
  });
}

/* ---------- Upload photo ---------- */
window.handleProfilePhotoChange = async function(e){
  const file = e.target.files && e.target.files[0];
  if(!file || !currentUser) return;
  e.target.value = '';
  if(!file.type.startsWith('image/')){ openModal('Erreur','Choisis une image (JPG/PNG).'); return; }
  if(file.size > 15 * 1024 * 1024){ openModal('Erreur','Image trop lourde (max 15 Mo).'); return; }
  const preview = document.getElementById('profile-photo-preview');
  if(preview) preview.classList.add('profile-uploading');
  try {
    const blob = await _resizeImage(file, 400);
    const fileName = `${currentUser.id}_${Date.now()}.jpg`;
    // Supprimer l'ancienne photo
    if(currentUser.avatar_url && currentUser.avatar_url.includes('/avatars/')){
      const oldName = currentUser.avatar_url.split('/avatars/').pop().split('?')[0];
      try { await sb.storage.from('avatars').remove([decodeURIComponent(oldName)]); } catch(err){}
    }
    const { error: upErr } = await sb.storage.from('avatars').upload(fileName, blob, {
      contentType: 'image/jpeg',
      upsert: false
    });
    if(upErr) throw upErr;
    const { data: pub } = sb.storage.from('avatars').getPublicUrl(fileName);
    const { error: dbErr } = await sb.from('profiles').update({ avatar_url: pub.publicUrl }).eq('id', currentUser.id);
    if(dbErr) throw dbErr;
    currentUser.avatar_url = pub.publicUrl;
    window.updateMyAvatars();
    await refreshContacts();
  } catch(err){
    openModal('Erreur upload', esc(err.message) + '<br><br><small>Vérifie que le bucket <b>avatars</b> existe et que le SQL a été exécuté.</small>');
  } finally {
    if(preview) preview.classList.remove('profile-uploading');
  }
};

/* ---------- Enregistrer le nom ---------- */
window.saveProfile = async function(){
  const name = document.getElementById('profile-name-input').value.trim();
  if(!name){ openModal('Erreur','Le nom est requis.'); return; }
  if(name.length < 2){ openModal('Erreur','Nom trop court (min 2 caractères).'); return; }
  if(name.length > 40){ openModal('Erreur','Nom trop long (max 40 caractères).'); return; }
  const btn = document.getElementById('profile-save-btn');
  if(btn){ btn.disabled = true; btn.textContent = 'Enregistrement…'; }
  try {
    const { error } = await sb.from('profiles').update({ name }).eq('id', currentUser.id);
    if(error) throw error;
    currentUser.name = name;
    const el = document.getElementById('user-name'); if(el) el.textContent = name;
    const homeName = document.getElementById('home-name'); if(homeName) homeName.textContent = name.split(' ')[0];
    const homeSpec = document.getElementById('home-name-spec'); if(homeSpec) homeSpec.textContent = name.split(' ')[0];
    window.updateMyAvatars();
    await refreshContacts();
    openModal('✅ Enregistré', 'Ton profil a été mis à jour.<br><br>Les autres artistes te verront avec ce nom dans leurs discussions.');
  } catch(e){
    openModal('Erreur', esc(e.message));
  } finally {
    if(btn){ btn.disabled = false; btn.textContent = 'Enregistrer le nom'; }
  }
};

/* ---------- Realtime : mise à jour photos/noms entre utilisateurs ---------- */
sb.channel('artivo-profile-rt')
  .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles' }, payload => {
    if(!currentUser) return;
    const updated = payload.new;
    if(updated.email === currentUser.email){
      currentUser.avatar_url = updated.avatar_url;
      currentUser.name = updated.name;
      window.updateMyAvatars();
      const n = document.getElementById('user-name'); if(n) n.textContent = updated.name;
    }
    // Mettre à jour le cache contacts
    const c = state.contacts.find(x => x.email === updated.email);
    if(c){
      c.name = updated.name;
      c.avatar_url = updated.avatar_url;
    }
    if(currentTab === 'chat'){
      renderContacts();
      if(currentChatWith){
        const u = state.contacts.find(x => x.email === currentChatWith);
        if(u) window.setAvatar(document.getElementById('chat-avatar'), u.name, u.avatar_url || null);
      }
    }
  })
  .subscribe();

/* ---------- Init (si auto-login avant chargement) ---------- */
setTimeout(() => {
  if(currentUser){
    window.updateMyAvatars();
    renderContacts();
    if(currentChatWith){
      const u = state.contacts.find(x => x.email === currentChatWith);
      if(u) window.setAvatar(document.getElementById('chat-avatar'), u.name, u.avatar_url || null);
    }
    const chip = document.querySelector('.user-chip');
    if(chip){ chip.style.cursor = 'pointer'; chip.onclick = openProfileModal; }
  }
}, 800);

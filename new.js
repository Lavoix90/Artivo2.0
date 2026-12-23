/* ============================================================
   ARTIVO — news.js : Fil d'actualité
   ============================================================ */

const _nstyle = document.createElement('style');
_nstyle.textContent = `
.news-form{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px;margin-bottom:22px}
.news-form textarea{width:100%;border:1px solid #e5e1d8;border-radius:10px;padding:12px;font-size:14px;resize:vertical;min-height:70px}
.news-form-row{display:flex;gap:8px;margin-top:12px;align-items:center;flex-wrap:wrap}
.news-photo-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:8px;background:#faf8f3;border:1px solid var(--line);font-size:13px;cursor:pointer}
.news-photo-btn input{display:none}
.news-photo-preview{margin-top:10px;position:relative;display:inline-block;max-width:100%}
.news-photo-preview img{max-width:100%;max-height:220px;border-radius:10px;display:block}
.news-photo-preview button{position:absolute;top:6px;right:6px;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.7);color:#fff;font-size:14px}
.news-post{background:#fff;border:1px solid var(--line);border-radius:var(--radius);margin-bottom:18px;overflow:hidden}
.news-post-head{display:flex;gap:11px;align-items:center;padding:14px 16px}
.news-post-head .avatar{width:40px;height:40px;font-size:14px;background-size:cover;background-position:center}
.news-post-head .meta{flex:1;min-width:0}
.news-post-head .name{font-size:14px;font-weight:600}
.news-post-head .date{font-size:11px;color:var(--muted)}
.news-post-head .actions{display:flex;gap:4px}
.news-post-head .actions button{width:32px;height:32px;border-radius:50%;font-size:15px;color:var(--muted)}
.news-post-head .actions button:hover{background:#faf8f3}
.news-post-body{padding:0 16px 12px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}
.news-post-image{padding:0 0 4px}
.news-post-image img{width:100%;max-height:500px;object-fit:cover;display:block}
.news-post-foot{display:flex;gap:14px;padding:10px 16px;border-top:1px solid #f0ede5;font-size:13px;color:var(--muted)}
.news-like-btn{display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;transition:.15s}
.news-like-btn:hover{background:#faf8f3}
.news-like-btn.liked{color:#c0392b;font-weight:600}
.news-empty{text-align:center;padding:40px 20px;color:var(--muted);font-size:14px}
`;
document.head.appendChild(_nstyle);

// Injection nav + panel
(function injectNews(){
  const sidebarFoot = document.querySelector('.sidebar-foot');
  if(sidebarFoot && !document.querySelector('.nav-item[data-tab="news"]')){
    sidebarFoot.insertAdjacentHTML('beforebegin', `
      <div class="nav-item" data-tab="news" onclick="switchTab('news')">
        <span class="ic">📰</span><span class="label">Actus</span>
      </div>
    `);
  }
  const content = document.querySelector('.content');
  if(content && !document.getElementById('panel-news')){
    content.insertAdjacentHTML('beforeend', `
      <div class="tab-panel" id="panel-news">
        <div class="page-head"><h2>Fil d'actualité</h2><p>Partagez vos projets, sorties et news avec la communauté.</p></div>
        <div class="news-form">
          <textarea id="news-body" placeholder="Quoi de neuf ? Un nouveau projet ? Une sortie à venir ?"></textarea>
          <div class="news-form-row">
            <label class="news-photo-btn">📷 Photo<input type="file" id="news-photo-input" accept="image/*" onchange="handleNewsPhoto(event)"></label>
            <span class="muted" id="news-photo-status"></span>
            <button class="btn btn-gold" style="margin-left:auto" id="news-publish-btn" onclick="publishPost()">Publier</button>
          </div>
          <div class="news-photo-preview hidden" id="news-photo-preview">
            <img id="news-photo-img" src="">
            <button onclick="clearNewsPhoto()">✕</button>
          </div>
        </div>
        <div id="news-list"><div class="news-empty">Chargement…</div></div>
      </div>
    `);
  }
})();

let _newsPosts = [], _newsPhotoBlob = null;

function _resizeNewsImage(file, maxSize = 1200){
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
          canvas.toBlob(b => b ? resolve(b) : reject(new Error('Canvas')), 'image/jpeg', 0.85);
        } catch(err){ reject(err); }
      };
      img.onerror = () => reject(new Error('Image illisible'));
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

window.handleNewsPhoto = async function(e){
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  e.target.value = '';
  if(!file.type.startsWith('image/')){ openModal('Erreur','Choisis une image.'); return; }
  if(file.size > 12 * 1024 * 1024){ openModal('Erreur','Photo trop lourde (max 12 Mo).'); return; }
  document.getElementById('news-photo-status').textContent = 'Traitement…';
  try {
    const blob = await _resizeNewsImage(file, 1200);
    _newsPhotoBlob = blob;
    document.getElementById('news-photo-img').src = URL.createObjectURL(blob);
    document.getElementById('news-photo-preview').classList.remove('hidden');
    document.getElementById('news-photo-status').textContent = 'Photo prête';
  } catch(err){
    document.getElementById('news-photo-status').textContent = '';
    openModal('Erreur', esc(err.message));
  }
};
window.clearNewsPhoto = function(){
  _newsPhotoBlob = null;
  document.getElementById('news-photo-preview').classList.add('hidden');
  document.getElementById('news-photo-status').textContent = '';
};

window.publishPost = async function(){
  const body = document.getElementById('news-body').value.trim();
  if(!body && !_newsPhotoBlob){ openModal('Erreur','Écris un texte ou ajoute une photo.'); return; }
  const btn = document.getElementById('news-publish-btn');
  btn.disabled = true; btn.textContent = 'Publication…';
  try {
    let imageUrl = null;
    if(_newsPhotoBlob){
      const fileName = `${currentUser.id}_${Date.now()}.jpg`;
      const { error: upErr } = await sb.storage.from('posts').upload(fileName, _newsPhotoBlob, { contentType:'image/jpeg' });
      if(upErr) throw upErr;
      const { data: pub } = sb.storage.from('posts').getPublicUrl(fileName);
      imageUrl = pub.publicUrl;
    }
    const { error } = await sb.from('posts').insert({
      author_email: currentUser.email,
      author_name: currentUser.name,
      body: body || '',
      image_url: imageUrl
    });
    if(error) throw error;
    document.getElementById('news-body').value = '';
    clearNewsPhoto();
    await loadNewsFeed();
  } catch(e){
    openModal('Erreur', esc(e.message));
  } finally {
    btn.disabled = false; btn.textContent = 'Publier';
  }
};

async function loadNewsFeed(){
  const { data: posts } = await sb.from('posts').select('*').order('created_at', { ascending: false }).limit(80);
  const { data: likes } = await sb.from('post_likes').select('*');
  _newsPosts = (posts || []).map(p => ({
    ...p,
    likes: (likes || []).filter(l => l.post_id === p.id).map(l => l.user_email)
  }));
  renderNewsFeed();
}
window.loadNewsFeed = loadNewsFeed;

function renderNewsFeed(){
  const list = document.getElementById('news-list');
  if(!list) return;
  if(!_newsPosts.length){
    list.innerHTML = '<div class="news-empty">Aucune publication pour le moment. Sois le premier !</div>';
    return;
  }
  list.innerHTML = _newsPosts.map(p => {
    const liked = p.likes.includes(currentUser.email);
    const isAuthor = p.author_email === currentUser.email;
    const isAdmin = currentUser.role === 'admin';
    const avatarUrl = getAvatarUrl ? getAvatarUrl(p.author_email) : null;
    const avatarStyle = avatarUrl ? `background-image:url('${avatarUrl}');background-size:cover;background-position:center` : '';
    const avatarContent = avatarUrl ? '' : initials(p.author_name || p.author_email);
    return `
      <div class="news-post">
        <div class="news-post-head">
          <div class="avatar ${avatarUrl?'has-avatar':''}" style="${avatarStyle}">${avatarContent}</div>
          <div class="meta">
            <div class="name">${esc(p.author_name)}</div>
            <div class="date">${fmtTime(p.created_at)}</div>
          </div>
          <div class="actions">
            ${(isAuthor || isAdmin) ? `<button onclick="deletePost('${p.id}')" title="Supprimer">🗑</button>` : ''}
          </div>
        </div>
        ${p.body ? `<div class="news-post-body">${esc(p.body)}</div>` : ''}
        ${p.image_url ? `<div class="news-post-image"><img src="${p.image_url}" alt=""></div>` : ''}
        <div class="news-post-foot">
          <button class="news-like-btn ${liked?'liked':''}" onclick="togglePostLike('${p.id}')">
            ${liked ? '❤️' : '🤍'} <span>${p.likes.length || ''}</span> ${p.likes.length ? (p.likes.length===1?'like':'likes') : 'Like'}
          </button>
        </div>
      </div>`;
  }).join('');
}

window.togglePostLike = async function(postId){
  const post = _newsPosts.find(p => p.id === postId);
  if(!post) return;
  const liked = post.likes.includes(currentUser.email);
  if(liked){
    await sb.from('post_likes').delete().eq('post_id', postId).eq('user_email', currentUser.email);
  } else {
    await sb.from('post_likes').insert({ post_id: postId, user_email: currentUser.email });
  }
  await loadNewsFeed();
};

window.deletePost = async function(postId){
  if(!confirm('Supprimer cette publication ?')) return;
  const post = _newsPosts.find(p => p.id === postId);
  if(post && post.image_url && post.image_url.includes('/posts/')){
    const name = post.image_url.split('/posts/').pop().split('?')[0];
    try { await sb.storage.from('posts').remove([decodeURIComponent(name)]); } catch(e){}
  }
  await sb.from('posts').delete().eq('id', postId);
  await loadNewsFeed();
};

// Realtime
sb.channel('artivo-news-rt')
  .on('postgres_changes', { event: '*', schema:'public', table:'posts' }, () => { if(currentTab === 'news') loadNewsFeed(); })
  .on('postgres_changes', { event: '*', schema:'public', table:'post_likes' }, () => { if(currentTab === 'news') loadNewsFeed(); })
  .subscribe();

// Wrap switchTab
const _origSwitchTabForNews = window.switchTab;
window.switchTab = function(tab){
  _origSwitchTabForNews(tab);
  if(tab === 'news') loadNewsFeed();
};

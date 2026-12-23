/* ============================================================
   ARTIVO — final.js
   Landing publique + Mode spectateur + French labels +
   Search messages + Report reviews + GA + Découverte
   ============================================================ */

/* ============================================================
   1. LANDING PUBLIQUE
   ============================================================ */
const _landingCSS = document.createElement('style');
_landingCSS.textContent = `
#view-landing{position:fixed;inset:0;background:#0a0a0a;color:#fff;z-index:2000;overflow-y:auto;display:flex;flex-direction:column;min-height:100vh}
#view-landing.hidden{display:none}
.landing-hero{position:relative;padding:60px 24px 40px;text-align:center;background:radial-gradient(ellipse at top,#1a1a1a 0%,#0a0a0a 70%)}
.landing-hero::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(201,169,97,.03) 40px,rgba(201,169,97,.03) 80px);pointer-events:none}
.landing-brand{position:relative;display:inline-flex;align-items:center;gap:12px;font-family:'Playfair Display',serif;font-weight:700;font-size:22px;letter-spacing:.15em;margin-bottom:32px}
.landing-brand .brand-mark{width:36px;height:36px;background:linear-gradient(135deg,#d4af37,#8a6d2f);border-radius:9px;display:grid;place-items:center;font-size:17px;color:#fff}
.landing-title{position:relative;font-family:'Playfair Display',serif;font-weight:900;font-size:clamp(32px,7vw,54px);line-height:1.05;margin-bottom:16px;letter-spacing:-.01em}
.landing-title em{color:var(--gold-l);font-style:italic}
.landing-sub{position:relative;color:rgba(255,255,255,.75);font-size:16px;max-width:480px;margin:0 auto 32px;line-height:1.55}
.landing-cta{position:relative;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:20px}
.landing-cta .btn{padding:14px 26px;font-size:15px}
.landing-cta .btn-ghost{border-color:rgba(255,255,255,.25);color:#fff}
.landing-cta .btn-ghost:hover{border-color:var(--gold-l);background:rgba(201,169,97,.1)}
.landing-beats-section{padding:40px 20px 30px;max-width:960px;margin:0 auto;width:100%}
.landing-section-title{font-family:'Playfair Display',serif;font-size:26px;text-align:center;margin-bottom:6px;color:var(--gold-l)}
.landing-section-sub{text-align:center;color:rgba(255,255,255,.6);font-size:13px;margin-bottom:24px}
.landing-beats{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.landing-beat-card{background:linear-gradient(135deg,rgba(201,169,97,.12),rgba(201,169,97,.04));border:1px solid rgba(201,169,97,.25);border-radius:16px;padding:20px;text-align:center;transition:.2s}
.landing-beat-card:hover{border-color:var(--gold);transform:translateY(-2px)}
.landing-beat-genre{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-l);margin-bottom:8px}
.landing-beat-title{font-family:'Playfair Display',serif;font-size:20px;margin-bottom:4px}
.landing-beat-meta{font-size:12px;color:rgba(255,255,255,.55);margin-bottom:16px}
.landing-play-btn{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#d4af37,#c9a961);color:#fff;font-size:17px;display:grid;place-items:center;margin:0 auto;box-shadow:0 12px 30px -10px rgba(201,169,97,.6);transition:.15s}
.landing-play-btn:hover{transform:scale(1.08)}
.landing-play-btn:active{transform:scale(.95)}
.landing-features{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;max-width:900px;margin:0 auto;padding:30px 20px}
.landing-feature{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:20px;text-align:center}
.landing-feature-icon{font-size:34px;margin-bottom:8px}
.landing-feature h3{font-family:'Playfair Display',serif;font-size:16px;margin-bottom:4px;color:var(--gold-l)}
.landing-feature p{font-size:12px;color:rgba(255,255,255,.6)}
.landing-footer{padding:32px 20px 44px;text-align:center;border-top:1px solid rgba(255,255,255,.08);margin-top:auto}
.landing-footer-links{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin-bottom:16px;font-size:13px}
.landing-footer-links a{color:rgba(255,255,255,.55);text-decoration:none;transition:.15s}
.landing-footer-links a:hover{color:var(--gold-l)}
.landing-footer-wa{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:24px;background:#25D366;color:#fff;text-decoration:none;font-weight:500;font-size:13px;margin-bottom:14px}
.landing-footer-wa:hover{background:#20bd5a}
.landing-copy{font-size:11px;color:rgba(255,255,255,.4);letter-spacing:.05em}
body.landing-visible .wa-float{display:none}

/* Mode spectateur */
.mode-box{background:#faf8f3;border-radius:10px;padding:14px;margin-bottom:12px;font-size:13px;line-height:1.5}
.mode-box b{color:var(--gold-d)}
.mode-toggle-btn{margin-top:10px;width:100%;padding:10px;border-radius:8px;border:1px solid var(--line);background:#fff;font-size:13px;font-weight:500;cursor:pointer;transition:.15s}
.mode-toggle-btn:hover{border-color:var(--gold);background:rgba(201,169,97,.08)}

/* Découverte */
.discover-section{margin-top:32px}
.discover-header{margin-bottom:20px}
.discover-header h2{font-size:26px;margin-bottom:4px}
.discover-subtitle{font-family:'Playfair Display',serif;font-size:17px;margin:24px 0 12px;color:var(--gold-d)}
.discover-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.discover-card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;text-align:center;transition:.15s;cursor:pointer}
.discover-card:hover{border-color:var(--gold);box-shadow:0 8px 20px -10px rgba(201,169,97,.35)}
.discover-card .avatar{width:54px;height:54px;margin:0 auto 10px;font-size:18px;background-size:cover;background-position:center}
.discover-card .dname{font-size:14px;font-weight:600;margin-bottom:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.discover-card .dmeta{font-size:11px;color:var(--muted)}
.discover-rec{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px}
.discover-rec .dname{font-size:14px;font-weight:600}
.discover-rec .dmeta{font-size:11px;color:var(--muted)}
.discover-rec audio{width:100%;height:32px}
.discover-empty{font-size:13px;color:var(--muted);text-align:center;padding:12px;background:#faf8f3;border-radius:10px}
`;
document.head.appendChild(_landingCSS);

/* Injection HTML landing */
document.body.insertAdjacentHTML('beforeend', `
<div id="view-landing">
  <div class="landing-hero">
    <div class="landing-brand"><span class="brand-mark">A</span>ARTIVO</div>
    <h1 class="landing-title">La plateforme des <em>artistes gabonais</em></h1>
    <p class="landing-sub">Collabore, échange, crée et partage ta musique. Chat sécurisé, studio d'enregistrement intégré, instrumentaux gratuits. <strong>100 % gratuit.</strong></p>
    <div class="landing-cta">
      <button class="btn btn-ghost" onclick="landingDiscover()">🎧 Découvrir sans compte</button>
      <button class="btn btn-gold" onclick="landingJoin()">🎤 Rejoindre ARTIVO</button>
    </div>
  </div>

  <div class="landing-beats-section" id="landing-beats-section">
    <h2 class="landing-section-title">Écoute un aperçu</h2>
    <p class="landing-section-sub">3 instrumentaux disponibles sans inscription</p>
    <div class="landing-beats" id="landing-beats"><p style="color:rgba(255,255,255,.5);text-align:center;grid-column:1/-1">Chargement…</p></div>
  </div>

  <div class="landing-features">
    <div class="landing-feature"><div class="landing-feature-icon">🎤</div><h3>Collabore</h3><p>Chat, projets, appels vidéo</p></div>
    <div class="landing-feature"><div class="landing-feature-icon">🎙️</div><h3>Enregistre</h3><p>Studio multi-pistes intégré</p></div>
    <div class="landing-feature"><div class="landing-feature-icon">🎵</div><h3>Écoute</h3><p>Instrumentaux libres d'utilisation</p></div>
    <div class="landing-feature"><div class="landing-feature-icon">📰</div><h3>Partage</h3><p>Actus et sorties en temps réel</p></div>
  </div>

  <div class="landing-footer">
    <div class="landing-footer-links">
      <a href="about.html" target="_blank">À propos</a>
      <a href="privacy.html" target="_blank">Confidentialité</a>
      <a href="terms.html" target="_blank">CGU</a>
    </div>
    <a class="landing-footer-wa" href="https://wa.me/24174620184?text=${encodeURIComponent('Bonjour, je souhaite des informations sur ARTIVO.')}" target="_blank">
      💬 Nous contacter sur WhatsApp
    </a>
    <div class="landing-copy">© 2024 ARTIVO — Koulamoutou, Gabon 🇬🇦</div>
  </div>
</div>
`);

/* Landing : audio player */
let _landingBeats = [];
let _landingAudio = null, _landingAudioIdx = null;

async function loadLandingBeats(){
  if(_landingBeats.length) return;
  try {
    const { data } = await sb.from('beats').select('*').order('created_at').limit(3);
    _landingBeats = data || [];
  } catch(e){ _landingBeats = []; }
  renderLandingBeats();
}

function renderLandingBeats(){
  const el = document.getElementById('landing-beats');
  if(!el) return;
  if(!_landingBeats.length){ el.innerHTML = '<p style="color:rgba(255,255,255,.5);text-align:center;grid-column:1/-1">Bientôt disponible…</p>'; return; }
  el.innerHTML = _landingBeats.map((b, i) => `
    <div class="landing-beat-card">
      <div class="landing-beat-genre">${esc(b.genre || 'Instrumental')}</div>
      <div class="landing-beat-title">${esc(b.title)}</div>
      <div class="landing-beat-meta">${b.bpm || ''} BPM · ${esc(b.dur || '')}</div>
      <button class="landing-play-btn" id="landing-play-${i}" onclick="landingPlayBeat(${i})">▶</button>
    </div>`).join('');
}

window.landingPlayBeat = function(i){
  const beat = _landingBeats[i];
  if(!beat || !beat.url) return;
  if(_landingAudioIdx === i && _landingAudio && !_landingAudio.paused){
    _landingAudio.pause();
    const btn = document.getElementById('landing-play-'+i); if(btn) btn.textContent = '▶';
    return;
  }
  if(_landingAudio){
    _landingAudio.pause();
    if(_landingAudioIdx !== null){
      const prev = document.getElementById('landing-play-'+_landingAudioIdx);
      if(prev) prev.textContent = '▶';
    }
  }
  _landingAudio = new Audio(beat.url);
  _landingAudioIdx = i;
  const btn = document.getElementById('landing-play-'+i); if(btn) btn.textContent = '❚❚';
  _landingAudio.play().then(() => {}).catch(() => {
    if(btn) btn.textContent = '▶';
    _landingAudio = null; _landingAudioIdx = null;
  });
  _landingAudio.onended = () => {
    const btn = document.getElementById('landing-play-'+i); if(btn) btn.textContent = '▶';
    _landingAudio = null; _landingAudioIdx = null;
  };
};

window.landingDiscover = function(){
  loadLandingBeats();
  setTimeout(() => {
    const el = document.getElementById('landing-beats-section');
    if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
};

window.landingJoin = function(){
  document.getElementById('view-landing').classList.add('hidden');
  document.body.classList.remove('landing-visible');
  if(window.showAuth) showAuth('signup');
};

/* Landing : logique de visibilité */
function showLanding(){
  const el = document.getElementById('view-landing');
  if(el){ el.classList.remove('hidden'); document.body.classList.add('landing-visible'); }
  loadLandingBeats();
}
function hideLanding(){
  const el = document.getElementById('view-landing');
  if(el){ el.classList.add('hidden'); document.body.classList.remove('landing-visible'); }
}

/* Au chargement : montrer la landing si pas de session */
sb.auth.getSession().then(({data}) => {
  if(!data.session){
    showLanding();
  } else {
    hideLanding();
  }
});

/* Observer les changements de session */
sb.auth.onAuthStateChange((event, session) => {
  if(event === 'SIGNED_OUT'){
    showLanding();
  }
  if(event === 'SIGNED_IN'){
    hideLanding();
  }
});

/* Au cas où enterApp serait appelé (login auto) : cacher la landing */
setTimeout(() => {
  if(currentUser){
    hideLanding();
  }
}, 800);

/* ============================================================
   2. MODE SPECTATEUR RÉVERSIBLE (dans le profil)
   ============================================================ */
function injectModeToggleInProfile(){
  const modal = document.querySelector('#profile-modal-backdrop .profile-modal');
  if(!modal || document.getElementById('mode-toggle-wrap')) return;
  const saveBtn = modal.querySelector('#profile-save-btn');
  if(!saveBtn) return;
  saveBtn.insertAdjacentHTML('beforebegin', `
    <div class="form-group" id="mode-toggle-wrap">
      <label>Mode du compte</label>
      <div class="mode-box">
        <div id="mode-desc">—</div>
        <button class="mode-toggle-btn" id="mode-toggle-btn" onclick="toggleAccountMode()">—</button>
      </div>
    </div>
  `);
}

function updateModeToggleUI(){
  const desc = document.getElementById('mode-desc');
  const btn = document.getElementById('mode-toggle-btn');
  if(!desc || !btn || !currentUser) return;
  if(currentUser.role === 'spectator'){
    desc.innerHTML = `🎧 <b>Spectateur</b> — tu peux écouter les instrumentaux, donner ton avis et voir les actus.`;
    btn.textContent = '🎤 Passer en mode Artiste';
  } else {
    desc.innerHTML = `🎤 <b>Artiste</b> — tu peux chatter, créer des projets, publier, enregistrer dans le studio.`;
    btn.textContent = '🎧 Passer en mode Spectateur';
  }
}

window.toggleAccountMode = async function(){
  if(!currentUser) return;
  const newRole = currentUser.role === 'spectator' ? 'user' : 'spectator';
  const btn = document.getElementById('mode-toggle-btn');
  if(btn){ btn.disabled = true; btn.textContent = 'Changement…'; }
  try {
    const { error } = await sb.from('profiles').update({ role: newRole }).eq('id', currentUser.id);
    if(error) throw error;
    openModal('✅ Mode changé', `Tu es maintenant en mode <b>${newRole === 'spectator' ? '🎧 Spectateur' : '🎤 Artiste'}</b>.<br><br>La page va se recharger automatiquement.`);
    setTimeout(() => location.reload(), 1800);
  } catch(e){
    openModal('Erreur', esc(e.message));
    if(btn){ btn.disabled = false; updateModeToggleUI(); }
  }
};

/* Ré-injecter le toggle à chaque ouverture du profil */
const _origOpenProfileModalFinal = window.openProfileModal;
window.openProfileModal = function(){
  _origOpenProfileModalFinal();
  injectModeToggleInProfile();
  updateModeToggleUI();
};

/* Injection initiale après chargement (au cas où) */
setTimeout(injectModeToggleInProfile, 1000);

/* ============================================================
   3. FRANÇAIS : Beats → Instrumentaux, Like → J'aime
   ============================================================ */
function fixFrenchLabels(){
  // Nav
  const navBeats = document.querySelector('.nav-item[data-tab="beats"] .label');
  if(navBeats && navBeats.textContent.trim() === 'Beats') navBeats.textContent = 'Instrumentaux';

  // Panel beats heading
  const beatsH2 = document.querySelector('#panel-beats .page-head h2');
  if(beatsH2 && beatsH2.textContent.includes('Beats')) beatsH2.textContent = beatsH2.textContent.replace('Beats', 'Instrumentaux');

  // Home artist cards cat
  document.querySelectorAll('.home-artist .card .cat').forEach(el => {
    if(el.textContent.trim() === 'Beats') el.textContent = 'Instrumentaux';
  });

  // Studio heading
  const studioH3 = document.querySelector('#studio-beats-list h3');
  if(studioH3 && studioH3.textContent.startsWith('Beats disponibles')){
    studioH3.textContent = studioH3.textContent.replace('Beats', 'Instrumentaux');
  }

  // News like buttons
  document.querySelectorAll('.news-like-btn').forEach(btn => {
    btn.childNodes.forEach(node => {
      if(node.nodeType === 3){
        const t = node.textContent;
        if(t.includes('Like') || t.includes('likes')){
          node.textContent = t.replace(/\blikes\b/g, "j'aime").replace(/\bLike\b/g, "J'aime");
        }
      }
    });
  });

  // Search placeholder
  const searchInput = document.getElementById('search-input');
  if(searchInput && searchInput.placeholder.includes('beats')){
    searchInput.placeholder = searchInput.placeholder.replace('beats', 'instrumentaux');
  }
}

setInterval(fixFrenchLabels, 500);
setTimeout(fixFrenchLabels, 100);

/* ============================================================
   4. RECHERCHE MESSAGES
   ============================================================ */
const _origOnSearchFinal = window.onSearch;
window.onSearch = async function(q){
  _origOnSearchFinal(q);
  if(!q || q.length < 2 || !currentUser) return;
  try {
    const { data: msgs } = await sb.from('messages').select('*')
      .or(`sender_email.eq.${currentUser.email},receiver_email.eq.${currentUser.email}`)
      .ilike('body', `%${q}%`)
      .order('created_at', { ascending: false })
      .limit(5);
    if(!msgs || !msgs.length) return;
    const currentVal = document.getElementById('search-input')?.value;
    if(currentVal !== q) return;
    const res = document.getElementById('search-results');
    if(!res) return;
    const extras = msgs.filter(m => !m.is_system && !m.body.startsWith('[AUDIO]')).map(m => {
      const other = m.sender_email === currentUser.email ? m.receiver_email : m.sender_email;
      const otherName = (typeof getName === 'function' ? getName(other) : other) || other;
      return `
        <div class="search-result" onclick="jumpToMessage('${esc(other)}')">
          <div class="r-cat">Message · ${esc(otherName)}</div>
          <div>${esc((m.body || '').slice(0, 80))}</div>
        </div>`;
    }).join('');
    if(extras){
      if(res.classList.contains('empty')){
        res.classList.remove('empty');
        res.innerHTML = extras;
      } else {
        res.innerHTML += extras;
      }
    }
  } catch(e){ /* silencieux */ }
};

window.jumpToMessage = async function(email){
  if(window.clearSearch) clearSearch();
  try {
    if(typeof refreshContacts === 'function') await refreshContacts();
  } catch(e){}
  if(typeof switchTab === 'function') switchTab('chat');
  setTimeout(() => {
    if(typeof openChat === 'function') openChat(email);
  }, 250);
};

/* ============================================================
   5. SIGNALER UN AVIS
   ============================================================ */
window.renderReviews = function(){
  const el = document.getElementById('reviews-list');
  if(!el) return;
  if(!state.reviews.length){
    el.innerHTML = '<p class="muted" style="text-align:center;padding:20px">Aucun avis.</p>';
    return;
  }
  el.innerHTML = state.reviews.map(r => `
    <div class="review-item" data-review-id="${r.id}">
      <div class="review-head">
        <span class="who">${esc(r.author_name)}</span>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="date">${fmtTime(r.created_at)}</span>
          <button onclick="reportReview('${r.id}')" style="background:none;border:none;color:#e67e22;font-size:14px;cursor:pointer;padding:0" title="Signaler">⚑</button>
        </div>
      </div>
      <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
      <div class="review-body">${esc(r.body)}</div>
    </div>`).join('');
};

window.reportReview = function(id){
  const review = state.reviews.find(r => r.id === id);
  if(window.openReportModal){
    openReportModal('review', id, review ? review.body : '');
  }
};

/* ============================================================
   6. GOOGLE ANALYTICS (optionnel)
   ============================================================ */
// ⚠️ Remplis cette variable avec ton ID Google Analytics (ex: "G-ABC123XYZ")
const GA_ID = "";

if(GA_ID && GA_ID.startsWith('G-')){
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
  console.log('📊 Google Analytics activé');
}

/* ============================================================
   7. MODE DÉCOUVERTE
   ============================================================ */
(function injectDiscover(){
  const home = document.getElementById('panel-home');
  if(!home || document.getElementById('discover-section')) return;
  home.insertAdjacentHTML('beforeend', `
    <div class="discover-section" id="discover-section">
      <div class="discover-header">
        <h2>Découvrir</h2>
        <p class="muted">Artistes actifs, derniers inscrits et enregistrements populaires</p>
      </div>
      <h3 class="discover-subtitle">🎤 Artistes actifs</h3>
      <div class="discover-grid" id="discover-active"><div class="discover-empty">Chargement…</div></div>
      <h3 class="discover-subtitle">✨ Derniers inscrits</h3>
      <div class="discover-grid" id="discover-latest"><div class="discover-empty">Chargement…</div></div>
      <h3 class="discover-subtitle">🎧 Enregistrements les plus écoutés</h3>
      <div class="discover-grid" id="discover-top"><div class="discover-empty">Chargement…</div></div>
    </div>
  `);
})();

async function loadDiscoverSection(){
  if(!currentUser) return;
  try {
    // Derniers inscrits
    const { data: latest } = await sb.from('profiles')
      .select('email, name, avatar_url, created_at')
      .eq('role', 'user').eq('banned', false)
      .order('created_at', { ascending: false }).limit(6);

    // Activité (posts + messages + recordings)
    const [posts, messages, recs] = await Promise.all([
      sb.from('posts').select('author_email'),
      sb.from('messages').select('sender_email').eq('is_system', false),
      sb.from('studio_recordings').select('author_email')
    ]);
    const activity = {};
    (posts.data || []).forEach(p => { activity[p.author_email] = (activity[p.author_email] || 0) + 1; });
    (messages.data || []).forEach(m => { activity[m.sender_email] = (activity[m.sender_email] || 0) + 1; });
    (recs.data || []).forEach(r => { activity[r.author_email] = (activity[r.author_email] || 0) + 1; });

    const topEmails = Object.entries(activity).sort((a,b) => b[1]-a[1]).slice(0, 6);
    let activeProfiles = [];
    if(topEmails.length){
      const { data: profs } = await sb.from('profiles').select('email, name, avatar_url').in('email', topEmails.map(t => t[0]));
      activeProfiles = topEmails.map(([email, count]) => {
        const p = (profs || []).find(x => x.email === email);
        return p ? { ...p, activity: count } : null;
      }).filter(Boolean);
    }

    // Enregistrements les plus écoutés
    const { data: listens } = await sb.from('studio_listens').select('recording_id');
    const listenCount = {};
    (listens || []).forEach(l => { listenCount[l.recording_id] = (listenCount[l.recording_id] || 0) + 1; });
    const topRecIds = Object.entries(listenCount).sort((a,b) => b[1]-a[1]).slice(0, 4).map(([id]) => id);
    let topRecs = [];
    if(topRecIds.length){
      const { data: recData } = await sb.from('studio_recordings').select('*').in('id', topRecIds);
      topRecs = (recData || []).sort((a,b) => (listenCount[b.id] || 0) - (listenCount[a.id] || 0));
    }

    renderDiscover({ latest: latest || [], active: activeProfiles, topRecs, listenCount });
  } catch(e){ console.error('Discover error', e); }
}

function renderDiscover({ latest, active, topRecs, listenCount }){
  const activeEl = document.getElementById('discover-active');
  const latestEl = document.getElementById('discover-latest');
  const topEl = document.getElementById('discover-top');

  if(activeEl){
    activeEl.innerHTML = active.length ? active.map(u => {
      const style = u.avatar_url ? `background-image:url('${u.avatar_url}');background-size:cover;background-position:center` : '';
      const content = u.avatar_url ? '' : initials(u.name || u.email);
      return `
        <div class="discover-card" onclick="openChatFromDiscover('${esc(u.email)}')">
          <div class="avatar ${u.avatar_url?'has-avatar':''}" style="${style}">${content}</div>
          <div class="dname">${esc(u.name)}</div>
          <div class="dmeta">${u.activity} activité${u.activity > 1 ? 's' : ''}</div>
        </div>`;
    }).join('') : '<div class="discover-empty">Pas encore d\'activité.</div>';
  }

  if(latestEl){
    latestEl.innerHTML = latest.length ? latest.map(u => {
      const style = u.avatar_url ? `background-image:url('${u.avatar_url}');background-size:cover;background-position:center` : '';
      const content = u.avatar_url ? '' : initials(u.name || u.email);
      const dateStr = new Date(u.created_at).toLocaleDateString('fr-FR', {day:'numeric', month:'short'});
      return `
        <div class="discover-card" onclick="openChatFromDiscover('${esc(u.email)}')">
          <div class="avatar ${u.avatar_url?'has-avatar':''}" style="${style}">${content}</div>
          <div class="dname">${esc(u.name)}</div>
          <div class="dmeta">Inscrit le ${dateStr}</div>
        </div>`;
    }).join('') : '<div class="discover-empty">Aucun artiste inscrit.</div>';
  }

  if(topEl){
    topEl.innerHTML = topRecs.length ? topRecs.map(r => `
      <div class="discover-rec">
        <div class="dname">${esc(r.title)}</div>
        <div class="dmeta">${esc(r.author_name)} · 🎧 ${listenCount[r.id] || 0} écoute${(listenCount[r.id]||0) > 1 ? 's' : ''}</div>
        <audio controls preload="none" src="${r.audio_url}"></audio>
      </div>
    `).join('') : '<div class="discover-empty">Aucun enregistrement écouté pour le moment.</div>';
  }
}

window.openChatFromDiscover = async function(email){
  if(currentUser.role === 'spectator'){
    openModal('Mode spectateur', 'Passe en mode Artiste depuis ton profil pour discuter.');
    return;
  }
  try { if(typeof refreshContacts === 'function') await refreshContacts(); } catch(e){}
  switchTab('chat');
  setTimeout(() => { if(typeof openChat === 'function') openChat(email); }, 250);
};

// Charger la découverte quand on entre dans l'app
const _origEnterAppFinal = window.enterApp;
window.enterApp = async function(){
  await _origEnterAppFinal();
  hideLanding();
  setTimeout(loadDiscoverSection, 600);
};

// Et quand on retourne sur l'accueil
const _origSwitchTabFinal = window.switchTab;
window.switchTab = function(tab){
  _origSwitchTabFinal(tab);
  if(tab === 'home') setTimeout(loadDiscoverSection, 200);
};

console.log('✅ final.js chargé : landing, découverte, spectateur, français, recherche messages, signalements avis');

/* ============================================================
   ARTIVO — enhancements.js
   Liens légaux + signalements + recherche posts + limite vocale 60s
   ============================================================ */

/* ---------- 1. CSS ---------- */
const _enhStyle = document.createElement('style');
_enhStyle.textContent = `
.legal-links{display:flex;gap:16px;justify-content:center;padding:20px 0 10px;flex-wrap:wrap;font-size:12px;margin-top:8px}
.legal-links a{color:var(--muted);text-decoration:none;transition:.15s}
.legal-links a:hover{color:var(--gold-d);text-decoration:underline}
.sidebar-legal{padding:10px 0 4px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;font-size:10px}
.sidebar-legal a{color:rgba(255,255,255,.45);text-decoration:none}
.sidebar-legal a:hover{color:var(--gold-l)}
.report-btn{color:#e67e22!important}
.post-report-btn{color:#e67e22!important}
.report-item{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:12px}
.report-target{background:#faf8f3;border-radius:8px;padding:10px;margin-bottom:12px;font-size:12px;color:var(--muted);max-height:80px;overflow:hidden}
`;
document.head.appendChild(_enhStyle);

/* ---------- 2. Liens légaux dans la page de connexion ---------- */
(function addAuthLegalLinks(){
  const authBox = document.querySelector('.auth-box');
  if(!authBox || document.getElementById('legal-links-auth')) return;
  authBox.insertAdjacentHTML('beforeend', `
    <div class="legal-links" id="legal-links-auth">
      <a href="about.html" target="_blank">À propos</a>
      <a href="privacy.html" target="_blank">Confidentialité</a>
      <a href="terms.html" target="_blank">Conditions</a>
    </div>
  `);
})();

/* ---------- 3. Liens légaux dans la sidebar (une fois connecté) ---------- */
(function addSidebarLegalLinks(){
  const sidebarFoot = document.querySelector('.sidebar-foot');
  if(!sidebarFoot || document.getElementById('legal-links-sidebar')) return;
  sidebarFoot.insertAdjacentHTML('beforeend', `
    <div class="sidebar-legal" id="legal-links-sidebar">
      <a href="about.html" target="_blank">À propos</a>
      <a href="privacy.html" target="_blank">Confidentialité</a>
      <a href="terms.html" target="_blank">Conditions</a>
    </div>
  `);
})();

/* ---------- 4. Simplification inscription : tout le monde Artiste par défaut ---------- */
const _origDoSignup = window.doSignup;
window.doSignup = async function(){
  // Forcer la valeur "user" quelle que soit la sélection
  const radios = document.querySelectorAll('input[name="su-role"]');
  radios.forEach(r => { r.checked = (r.value === 'user'); });
  return _origDoSignup();
};

/* ---------- 5. Limite 60 secondes pour les messages vocaux ---------- */
const _origStartVoice = window.startVoiceRecording;
let _voiceLimitTimer = null;
window.startVoiceRecording = async function(){
  await _origStartVoice();
  if(_voiceLimitTimer) clearTimeout(_voiceLimitTimer);
  _voiceLimitTimer = setTimeout(() => {
    const bar = document.getElementById('recording-bar');
    if(bar && bar.classList.contains('show')){
      window.stopVoiceRecording();
      if(window.openModal) openModal('⏱ Limite atteinte', 'Les messages vocaux sont limités à <b>60 secondes</b> pour économiser le stockage.');
    }
  }, 60000);
};

/* ---------- 6. Bouton "Signaler" dans le menu des messages ---------- */
(function addReportToMessageMenu(){
  const deleteBtn = document.getElementById('msg-menu-delete');
  if(!deleteBtn || document.getElementById('msg-menu-report')) return;
  deleteBtn.insertAdjacentHTML('afterend', `
    <button class="msg-menu-action report-btn" id="msg-menu-report" onclick="reportCurrentMessage()">⚑ Signaler ce message</button>
  `);
})();

/* ---------- 7. Système de signalement ---------- */
window.openReportModal = function(targetType, targetId, preview){
  const labels = { message:'message', post:'publication', review:'avis', user:'utilisateur' };
  openModal('⚑ Signaler', `
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px">
      Signaler ce ${labels[targetType] || 'contenu'} comme inapproprié ? Notre équipe le vérifiera.
    </p>
    ${preview ? `<div class="report-target">${esc(preview.slice(0, 120))}${preview.length > 120 ? '…' : ''}</div>` : ''}
    <div class="form-group">
      <label>Motif</label>
      <select id="report-reason" style="width:100%">
        <option value="spam">Spam / publicité abusive</option>
        <option value="harcelement">Harcèlement / insultes</option>
        <option value="contenu_illegal">Contenu illégal</option>
        <option value="copyright">Violation de droits d'auteur</option>
        <option value="autre">Autre</option>
      </select>
    </div>
    <div class="form-group">
      <label>Détails (optionnel)</label>
      <textarea id="report-details" rows="2" placeholder="Explique en quelques mots…"></textarea>
    </div>
    <button class="btn btn-gold btn-block" onclick="submitReport('${targetType}', '${targetId}')">Envoyer le signalement</button>
    <button class="btn btn-ghost btn-block" style="margin-top:8px" onclick="closeModal()">Annuler</button>
  `);
};

window.submitReport = async function(targetType, targetId){
  const reason = document.getElementById('report-reason').value;
  const details = (document.getElementById('report-details').value || '').trim();
  try {
    const { error } = await sb.from('reports').insert({
      reporter_email: currentUser.email,
      target_type: targetType,
      target_id: targetId,
      reason,
      details: details || null
    });
    if(error) throw error;
    closeModal();
    openModal('✅ Signalement envoyé', 'Merci. Notre équipe va examiner ce contenu rapidement.');
  } catch(e){
    openModal('Erreur', esc(e.message));
  }
};

window.reportCurrentMessage = function(){
  if(typeof _menuMsgId === 'undefined' || !_menuMsgId) return;
  const msg = (typeof _currentMessages !== 'undefined' ? _currentMessages : []).find(m => m.id === _menuMsgId);
  const preview = msg ? (msg.body || '').replace(/^\[STICKER\]:/, '🎨 ').replace(/^\[AUDIO\]:/, '🎤 ') : '';
  const id = _menuMsgId;
  closeMessageMenu();
  openReportModal('message', id, preview);
};

/* ---------- 8. Bouton Signaler sur les posts Actus ---------- */
setInterval(() => {
  document.querySelectorAll('.news-post').forEach(el => {
    if(el.querySelector('.post-report-btn')) return;
    const postId = el.id.replace('post-', '');
    if(!postId) return;
    const head = el.querySelector('.news-post-head .actions');
    if(!head) return;
    head.insertAdjacentHTML('beforeend', `
      <button class="post-report-btn" onclick="reportPost('${postId}')" title="Signaler">⚑</button>
    `);
  });
}, 1500);

window.reportPost = function(postId){
  const post = (typeof _newsPosts !== 'undefined' ? _newsPosts : []).find(p => p.id === postId);
  openReportModal('post', postId, post ? post.body : '');
};

/* ---------- 9. Section admin : signalements ---------- */
function addAdminReportsSection(){
  const adminView = document.getElementById('view-admin');
  if(!adminView || document.getElementById('admin-reports-section')) return;
  const head = adminView.querySelector('.admin-head');
  if(!head) return;
  head.insertAdjacentHTML('afterend', `
    <div class="admin-section" id="admin-reports-section">
      <div class="admin-section-head"><h3>⚑ Signalements</h3></div>
      <div id="admin-reports-list"><div class="admin-empty">Chargement…</div></div>
    </div>
  `);
}

const _origRenderAdminEnh = window.renderAdmin;
window.renderAdmin = async function(){
  await _origRenderAdminEnh();
  addAdminReportsSection();
  await renderAdminReports();
};

async function renderAdminReports(){
  const list = document.getElementById('admin-reports-list');
  if(!list) return;
  const { data: reports } = await sb.from('reports').select('*').order('created_at', { ascending: false }).limit(100);
  if(!reports || !reports.length){
    list.innerHTML = '<div class="admin-empty">Aucun signalement.</div>';
    return;
  }
  list.innerHTML = reports.map(r => `
    <div class="admin-row">
      <div class="info">
        <b>${esc(r.target_type)}</b> · ${esc(r.reason)} · ${r.status === 'pending' ? '⏳ en attente' : '✅ traité'}
        <br><small>Signalé par ${esc(r.reporter_email)} · ${fmtTime(r.created_at)}</small>
        ${r.details ? `<br><small style="color:#ffb0a8">Détails : ${esc(r.details)}</small>` : ''}
      </div>
      <div class="actions">
        ${r.status === 'pending' ? `<button class="btn-sm" onclick="resolveReport('${r.id}')">Marquer traité</button>` : ''}
        <button class="btn-sm danger" onclick="deleteReport('${r.id}')">Supprimer</button>
      </div>
    </div>
  `).join('');
}

window.resolveReport = async function(id){
  await sb.from('reports').update({ status: 'resolved' }).eq('id', id);
  await renderAdminReports();
};
window.deleteReport = async function(id){
  if(!confirm('Supprimer ce signalement ?')) return;
  await sb.from('reports').delete().eq('id', id);
  await renderAdminReports();
};

/* ---------- 10. Recherche étendue : inclure les posts Actus ---------- */
const _origOnSearch = window.onSearch;
window.onSearch = async function(q){
  _origOnSearch(q);
  if(!q || q.length < 2) return;
  const res = document.getElementById('search-results');
  if(!res) return;
  try {
    const { data: posts } = await sb.from('posts').select('*').ilike('body', `%${q}%`).limit(5);
    if(!posts || !posts.length) return;
    const currentVal = document.getElementById('search-input')?.value;
    if(currentVal !== q) return;
    const extras = posts.map(p => `
      <div class="search-result" onclick="clearSearch();switchTab('news')">
        <div class="r-cat">Post · Actu</div>
        <div><b>${esc(p.author_name)}</b> — ${esc((p.body||'').slice(0, 60))}</div>
      </div>`).join('');
    if(res.classList.contains('empty')){
      res.classList.remove('empty');
      res.innerHTML = extras;
    } else {
      res.innerHTML += extras;
    }
  } catch(e){ /* silencieux */ }
};

console.log('✅ Enhancements loaded : legal links, reports, voice limit, search posts');
// ============ GOOGLE ANALYTICS ============
(function loadGA(){
  const GA_ID = "G-XXXXXXXXXX"; // ← remplace par ton ID
  if(!GA_ID.startsWith('G-')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
})();

/* ============================================================
   ARTIVO — fix.js
   Corrige le crash #chat-messages + rend Actus/Studio visibles
   ============================================================ */

// 1) Recréer un #chat-messages caché pour éviter le crash de enterApp()
if (!document.getElementById('chat-messages')) {
  const dummy = document.createElement('div');
  dummy.id = 'chat-messages';
  dummy.style.display = 'none';
  document.body.appendChild(dummy);
}

// 2) Ajuster la barre du bas sur iPhone pour afficher plus d'onglets
const fixStyle = document.createElement('style');
fixStyle.textContent = `
@media(max-width:900px){
  .sidebar .nav-item{min-width:50px!important;padding:6px 2px!important;font-size:9px!important}
  .sidebar .nav-item .ic{font-size:16px!important}
}
`;
document.head.appendChild(fixStyle);

// 3) Réorganiser les onglets : Accueil, Actus, Discussion, Studio, Instrumentaux, Projets...
function reorderNav(){
  const sidebar = document.querySelector('.sidebar');
  const foot = sidebar && sidebar.querySelector('.sidebar-foot');
  if(!sidebar || !foot) return;
  const order = ['home','news','chat','studio','beats','projects','ideas','reviews','contact','admin'];
  order.forEach(tab => {
    let el = sidebar.querySelector(`.nav-item[data-tab="${tab}"]`);
    if(tab === 'admin') el = document.getElementById('nav-admin');
    if(el) sidebar.insertBefore(el, foot);
  });
}

// 4) Relancer proprement les données après connexion
function ensureDataLoaded(){
  if(typeof currentUser === 'undefined' || !currentUser) return;
  if(typeof window.waLoadContacts === 'function') window.waLoadContacts();
  if(typeof window.loadNewsFeed === 'function') window.loadNewsFeed();
  if(typeof window.loadDiscoverSection === 'function') window.loadDiscoverSection();
  reorderNav();
}

// 5) Envelopper enterApp pour ne jamais bloquer le chargement
const _prevEnterApp = window.enterApp;
window.enterApp = async function(){
  try {
    if(typeof _prevEnterApp === 'function') await _prevEnterApp();
  } catch(e) {
    console.error('enterApp error capturée:', e);
  }
  reorderNav();
  setTimeout(ensureDataLoaded, 400);
};

// 6) Quand on clique sur Discussion ou Actus, forcer le rafraîchissement
const _prevSwitchTab = window.switchTab;
window.switchTab = function(tab){
  try { if(typeof _prevSwitchTab === 'function') _prevSwitchTab(tab); } catch(e){}
  reorderNav();
  if(tab === 'chat'){
    setTimeout(() => {
      if(typeof window.waLoadContacts === 'function') window.waLoadContacts();
      if(currentChatWith && typeof window.waRenderChat === 'function') window.waRenderChat();
    }, 100);
  }
  if(tab === 'news'){
    setTimeout(() => {
      if(typeof window.loadNewsFeed === 'function') window.loadNewsFeed();
    }, 100);
  }
};

// 7) Lancer l'ordre au démarrage
setTimeout(() => {
  reorderNav();
  if(typeof currentUser !== 'undefined' && currentUser) ensureDataLoaded();
}, 800);
setInterval(reorderNav, 2000);

console.log('✅ fix.js chargé');

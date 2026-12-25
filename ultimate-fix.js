/* ============================================================
   ARTIVO — ultimate-fix.js
   Corrige le crash #chat-messages, recharge Idées + Instrumentaux,
   et répare l'avatar "?" en haut à droite
   ============================================================ */

(function(){
  const $ = s => document.querySelector(s);

  // 1) Éviter définitivement le crash sur #chat-messages
  function ensureChatDummy(){
    if(!document.getElementById('chat-messages')){
      const d = document.createElement('div');
      d.id = 'chat-messages';
      d.style.display = 'none';
      document.body.appendChild(d);
    }
  }
  ensureChatDummy();
  setInterval(ensureChatDummy, 1000);

  // 2) Rendu fiable des Idées
  async function loadIdeasUltimate(){
    const grid = $('#ideas-grid');
    if(!grid) return;
    try {
      const { data, error } = await sb.from('ideas').select('*').order('created_at', { ascending: false });
      if(error) throw error;
      const ideas = data || [];
      if(!ideas.length){
        grid.innerHTML = '<p class="muted" style="text-align:center;padding:20px">Aucune idée pour le moment. Ajoute-en depuis l’admin.</p>';
        return;
      }
      grid.innerHTML = ideas.map(i => `
        <div class="card">
          <div class="cat">${esc(i.cat || 'Idée')}</div>
          <h3>${esc(i.title || 'Sans titre')}</h3>
          <p>${esc(i.desc || '')}</p>
        </div>
      `).join('');
    } catch(e) {
      grid.innerHTML = `<p class="muted" style="text-align:center;padding:20px">Erreur idées : ${esc(e.message)}</p>`;
    }
  }

  // 3) Rendu fiable des Instrumentaux + lecteur audio
  let audioUlt = null;
  let currentIdxUlt = null;

  function fmtDurUlt(sec){
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
  }

  window.playBeatUltimate = function(i){
    const beat = (window._beatsUltimate || [])[i];
    if(!beat || !beat.url) return;

    if(currentIdxUlt === i && audioUlt){
      if(audioUlt.paused){
        audioUlt.play();
        const btn = document.getElementById('beat-play-ult-' + i);
        if(btn) btn.textContent = '❚❚';
      } else {
        audioUlt.pause();
        const btn = document.getElementById('beat-play-ult-' + i);
        if(btn) btn.textContent = '▶';
      }
      return;
    }

    if(audioUlt){
      audioUlt.pause();
      if(currentIdxUlt !== null){
        const prevBtn = document.getElementById('beat-play-ult-' + currentIdxUlt);
        if(prevBtn) prevBtn.textContent = '▶';
        const prevFill = document.getElementById('beat-fill-ult-' + currentIdxUlt);
        if(prevFill) prevFill.style.width = '0%';
      }
    }

    audioUlt = new Audio(beat.url);
    currentIdxUlt = i;
    const btn = document.getElementById('beat-play-ult-' + i);
    if(btn) btn.textContent = '❚❚';

    audioUlt.addEventListener('timeupdate', () => {
      const fill = document.getElementById('beat-fill-ult-' + i);
      const time = document.getElementById('beat-time-ult-' + i);
      if(fill && audioUlt.duration) fill.style.width = (audioUlt.currentTime / audioUlt.duration * 100) + '%';
      if(time) time.textContent = fmtDurUlt(audioUlt.currentTime);
    });

    audioUlt.addEventListener('ended', () => {
      if(btn) btn.textContent = '▶';
      const fill = document.getElementById('beat-fill-ult-' + i);
      if(fill) fill.style.width = '0%';
      const time = document.getElementById('beat-time-ult-' + i);
      if(time) time.textContent = '0:00';
      audioUlt = null;
      currentIdxUlt = null;
    });

    audioUlt.play().catch(() => {
      if(btn) btn.textContent = '▶';
      openModal('Audio', 'Impossible de lire ce fichier. Vérifie le lien MP3.');
    });
  };

  window.seekBeatUltimate = function(i, e){
    if(currentIdxUlt !== i || !audioUlt || !audioUlt.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audioUlt.currentTime = pct * audioUlt.duration;
  };

  async function loadBeatsUltimate(){
    const grid = $('#beats-grid');
    if(!grid) return;
    try {
      const { data, error } = await sb.from('beats').select('*').order('created_at', { ascending: true });
      if(error) throw error;
      const beats = data || [];
      window._beatsUltimate = beats;
      if(!beats.length){
        grid.innerHTML = '<p class="muted" style="text-align:center;padding:20px">Aucun instrumental pour le moment. Ajoute-en depuis l’admin.</p>';
        return;
      }
      grid.innerHTML = beats.map((b, i) => `
        <div class="card">
          <div class="cat">${esc(b.genre || 'Instrumental')}</div>
          <h3>${esc(b.title || 'Sans titre')}</h3>
          <div class="player-row">
            <button class="play-btn" id="beat-play-ult-${i}" onclick="playBeatUltimate(${i})">▶</button>
            <div class="player-bar" onclick="seekBeatUltimate(${i}, event)">
              <div class="player-fill" id="beat-fill-ult-${i}"></div>
            </div>
            <span class="player-time" id="beat-time-ult-${i}">0:00</span>
          </div>
          <div class="meta"><span>${b.bpm || ''} BPM</span><span>${esc(b.dur || '')}</span></div>
        </div>
      `).join('');
    } catch(e) {
      grid.innerHTML = `<p class="muted" style="text-align:center;padding:20px">Erreur instrumentaux : ${esc(e.message)}</p>`;
    }
  }

  // 4) Réparer l’avatar "?" en haut à droite
  async function fixTopbarAvatar(){
    if(typeof currentUser === 'undefined' || !currentUser) return;
    let name = currentUser.name || '';
    let avatar = currentUser.avatar_url || '';

    if(!name){
      try {
        const { data } = await sb.from('profiles').select('name, avatar_url').eq('email', currentUser.email).maybeSingle();
        if(data){
          name = data.name || '';
          avatar = data.avatar_url || '';
          currentUser.name = name;
          currentUser.avatar_url = avatar;
        }
      } catch(e){}
    }

    const display = name || currentUser.email || '?';
    const initialsStr = display.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);

    const setAv = el => {
      if(!el) return;
      if(avatar){
        el.style.backgroundImage = `url("${avatar}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
        el.textContent = '';
        el.classList.add('has-avatar');
      } else {
        el.style.backgroundImage = '';
        el.textContent = initialsStr || '?';
      }
    };

    setAv(document.getElementById('profile-top-avatar'));
    setAv(document.getElementById('user-avatar'));
    const un = document.getElementById('user-name');
    if(un && name) un.textContent = name;
    const ue = document.getElementById('user-email');
    if(ue && currentUser.email) ue.textContent = currentUser.email;
  }

  // 5) Recharger selon l’onglet
  function refreshByTab(tab){
    if(tab === 'ideas') loadIdeasUltimate();
    if(tab === 'beats') loadBeatsUltimate();
    fixTopbarAvatar();
  }

  const prevSwitch = window.switchTab;
  window.switchTab = function(tab){
    try { if(typeof prevSwitch === 'function') prevSwitch(tab); } catch(e){}
    setTimeout(() => refreshByTab(tab), 120);
  };

  // 6) Envelopper enterApp pour ne plus jamais planter
  const prevEnter = window.enterApp;
  window.enterApp = async function(){
    ensureChatDummy();
    try {
      if(typeof prevEnter === 'function') await prevEnter();
    } catch(e) {
      console.warn('enterApp catch:', e);
    }
    setTimeout(() => {
      loadIdeasUltimate();
      loadBeatsUltimate();
      fixTopbarAvatar();
    }, 350);
  };

  // 7) Lancement initial
  setTimeout(() => {
    loadIdeasUltimate();
    loadBeatsUltimate();
    fixTopbarAvatar();
  }, 700);

  setTimeout(() => {
    loadIdeasUltimate();
    loadBeatsUltimate();
    fixTopbarAvatar();
  }, 2200);

  console.log('✅ ultimate-fix.js chargé');
})();

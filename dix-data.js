/* ============================================================
   ARTIVO — fix-data.js
   Recharge et affiche correctement les Idées et Instrumentaux
   ============================================================ */

(function(){
  const $ = s => document.querySelector(s);

  // --- IDÉES ---
  async function loadIdeasFix(){
    const grid = $('#ideas-grid');
    if(!grid) return;
    grid.innerHTML = '<p class="muted" style="text-align:center;padding:20px">Chargement des idées…</p>';
    try {
      const { data, error } = await sb.from('ideas').select('*').order('created_at', { ascending: false });
      if(error) throw error;
      const ideas = data || [];
      if(!ideas.length){
        grid.innerHTML = '<p class="muted" style="text-align:center;padding:20px">Aucune idée pour le moment.</p>';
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
      grid.innerHTML = `<p class="muted" style="text-align:center;padding:20px">Erreur : ${esc(e.message)}</p>`;
    }
  }

  // --- INSTRUMENTAUX ---
  let audioFix = null;
  let currentIdxFix = null;

  async function loadBeatsFix(){
    const grid = $('#beats-grid');
    if(!grid) return;
    grid.innerHTML = '<p class="muted" style="text-align:center;padding:20px">Chargement des instrumentaux…</p>';
    try {
      const { data, error } = await sb.from('beats').select('*').order('created_at', { ascending: true });
      if(error) throw error;
      const beats = data || [];
      window._beatsFix = beats;
      if(!beats.length){
        grid.innerHTML = '<p class="muted" style="text-align:center;padding:20px">Aucun instrumental pour le moment.</p>';
        return;
      }
      grid.innerHTML = beats.map((b, i) => `
        <div class="card">
          <div class="cat">${esc(b.genre || 'Instrumental')}</div>
          <h3>${esc(b.title || 'Sans titre')}</h3>
          <div class="player-row">
            <button class="play-btn" id="beat-play-fix-${i}" onclick="playBeatFix(${i})">▶</button>
            <div class="player-bar" onclick="seekBeatFix(${i}, event)">
              <div class="player-fill" id="beat-fill-fix-${i}"></div>
            </div>
            <span class="player-time" id="beat-time-fix-${i}">0:00</span>
          </div>
          <div class="meta"><span>${b.bpm || ''} BPM</span><span>${esc(b.dur || '')}</span></div>
        </div>
      `).join('');
    } catch(e) {
      grid.innerHTML = `<p class="muted" style="text-align:center;padding:20px">Erreur : ${esc(e.message)}</p>`;
    }
  }

  function formatDuree(sec){
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
  }

  window.playBeatFix = function(i){
    const beat = (window._beatsFix || [])[i];
    if(!beat || !beat.url) return;

    // Si on reclique sur le même beat en cours
    if(currentIdxFix === i && audioFix){
      if(audioFix.paused){
        audioFix.play();
        const btn = document.getElementById('beat-play-fix-' + i);
        if(btn) btn.textContent = '❚❚';
      } else {
        audioFix.pause();
        const btn = document.getElementById('beat-play-fix-' + i);
        if(btn) btn.textContent = '▶';
      }
      return;
    }

    // Arrêter le précédent
    if(audioFix){
      audioFix.pause();
      if(currentIdxFix !== null){
        const prevBtn = document.getElementById('beat-play-fix-' + currentIdxFix);
        if(prevBtn) prevBtn.textContent = '▶';
        const prevFill = document.getElementById('beat-fill-fix-' + currentIdxFix);
        if(prevFill) prevFill.style.width = '0%';
      }
    }

    audioFix = new Audio(beat.url);
    currentIdxFix = i;
    const btn = document.getElementById('beat-play-fix-' + i);
    if(btn) btn.textContent = '❚❚';

    audioFix.addEventListener('timeupdate', () => {
      const fill = document.getElementById('beat-fill-fix-' + i);
      const time = document.getElementById('beat-time-fix-' + i);
      if(fill && audioFix.duration) fill.style.width = (audioFix.currentTime / audioFix.duration * 100) + '%';
      if(time) time.textContent = formatDuree(audioFix.currentTime);
    });

    audioFix.addEventListener('ended', () => {
      if(btn) btn.textContent = '▶';
      const fill = document.getElementById('beat-fill-fix-' + i);
      if(fill) fill.style.width = '0%';
      const time = document.getElementById('beat-time-fix-' + i);
      if(time) time.textContent = '0:00';
      audioFix = null;
      currentIdxFix = null;
    });

    audioFix.play().catch(() => {
      if(btn) btn.textContent = '▶';
    });
  };

  window.seekBeatFix = function(i, e){
    if(currentIdxFix !== i || !audioFix || !audioFix.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audioFix.currentTime = pct * audioFix.duration;
  };

  // --- CORRIGER L'AVATAR "?" EN HAUT ---
  function fixAvatarProfil(){
    if(typeof currentUser === 'undefined' || !currentUser) return;
    const name = currentUser.name || '?';
    const url = currentUser.avatar_url || '';
    const initiales = name.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);

    const setAv = (el) => {
      if(!el) return;
      if(url){
        el.style.backgroundImage = `url("${url}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
        el.textContent = '';
        el.classList.add('has-avatar');
      } else {
        el.style.backgroundImage = '';
        el.textContent = initiales;
      }
    };
    setAv(document.getElementById('profile-top-avatar'));
    setAv(document.getElementById('user-avatar'));
    const un = document.getElementById('user-name');
    if(un) un.textContent = name;
    const ue = document.getElementById('user-email');
    if(ue) ue.textContent = currentUser.email || '';
  }

  // --- RE-VÉRIFIER QUAND ON CHANGE D'ONGLET ---
  const ancienSwitchTab = window.switchTab;
  window.switchTab = function(tab){
    if(typeof ancienSwitchTab === 'function') ancienSwitchTab(tab);
    if(tab === 'ideas') setTimeout(loadIdeasFix, 100);
    if(tab === 'beats') setTimeout(loadBeatsFix, 100);
    if(tab === 'home') setTimeout(fixAvatarProfil, 150);
  };

  // --- LANCEMENT AU DÉMARRAGE ---
  setTimeout(() => {
    loadIdeasFix();
    loadBeatsFix();
    fixAvatarProfil();
  }, 900);

  setTimeout(() => {
    loadIdeasFix();
    loadBeatsFix();
    fixAvatarProfil();
  }, 2500);

  console.log('✅ fix-data.js chargé');
})();

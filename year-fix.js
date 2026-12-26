/* ============================================================
   ARTIVO — year-fix.js
   Remplace automatiquement "2024" par l'année en cours partout
   ============================================================ */

(function(){
  // ⚠️ Change cette valeur quand tu passes à une autre année
  const YEAR = 2026;

  function fixYears(){
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(node => {
      if(node.nodeValue && /\b2024\b/.test(node.nodeValue)){
        node.nodeValue = node.nodeValue.replace(/\b2024\b/g, YEAR);
      }
    });
  }

  function run(){
    fixYears();
    // Surveille les contenus dynamiques (landing, actus, etc.)
    try {
      const obs = new MutationObserver(() => fixYears());
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch(e){}
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
  setTimeout(fixYears, 500);
  setTimeout(fixYears, 1500);
  setTimeout(fixYears, 3000);
})();

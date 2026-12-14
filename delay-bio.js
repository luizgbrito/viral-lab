(function(){
  var THRESHOLD = 35 * 60 + 4; // 2104 segundos
  var revelado  = false;
  var elapsed   = 0;

  function mostrar() {
    if (revelado) return;
    revelado = true;
    var el = document.getElementById('conteudo-apos-vsl');
    if (el) el.classList.add('desbloqueado');
  }

  // — Estratégia 1: postMessage que o VTurb/Converteai envia do iframe —
  window.addEventListener('message', function(e) {
    if (revelado) return;
    try {
      var d = (typeof e.data === 'string') ? JSON.parse(e.data) : e.data;
      // VTurb envia eventos com currentTime em vários formatos
      var ct = null;
      if (d && typeof d.currentTime === 'number')       ct = d.currentTime;
      if (d && d.data && typeof d.data.currentTime === 'number') ct = d.data.currentTime;
      if (d && d.time  && typeof d.time === 'number')   ct = d.time;
      if (ct !== null && ct >= THRESHOLD) mostrar();
    } catch(err) {}
  });

  // — Estratégias 2 e 3: polling a cada 1s —
  function getVideoTime() {
    // smartplayer.instances
    if (typeof smartplayer !== 'undefined' && smartplayer.instances) {
      for (var i = 0; i < smartplayer.instances.length; i++) {
        var inst = smartplayer.instances[i];
        if (!inst) continue;
        if (inst.video && inst.video.currentTime > 0) return inst.video.currentTime;
        if (typeof inst.currentTime === 'number' && inst.currentTime > 0) return inst.currentTime;
      }
    }
    // <video> no DOM e shadowRoots
    var players = document.querySelectorAll('vturb-smartplayer');
    for (var p = 0; p < players.length; p++) {
      var pl = players[p];
      var v  = pl.querySelector('video');
      if (v && v.currentTime > 0) return v.currentTime;
      if (pl.shadowRoot) {
        v = pl.shadowRoot.querySelector('video');
        if (v && v.currentTime > 0) return v.currentTime;
      }
    }
    // qualquer <video> na página
    var vids = document.querySelectorAll('video');
    for (var j = 0; j < vids.length; j++) {
      if (vids[j].currentTime > 0) return vids[j].currentTime;
    }
    return -1;
  }

  var poll = setInterval(function() {
    if (revelado) { clearInterval(poll); return; }
    elapsed++;
    var ct = getVideoTime();
    if (ct >= THRESHOLD) {
      mostrar();
      clearInterval(poll);
    } else if (elapsed >= THRESHOLD) {
      // Estratégia 4: fallback por tempo de página
      mostrar();
      clearInterval(poll);
    }
  }, 1000);
})();

(function() {
  'use strict';

  // Animacion de contadores en las tarjetas estadisticas
  function animarContadores() {
    var contadores = document.querySelectorAll('.stat-value');
    
    contadores.forEach(function(elemento) {
      var valorFinal = parseInt(elemento.textContent) || 0;
      if (valorFinal === 0) return;
      
      var duracion = 1000;
      var inicio = 0;
      var incremento = valorFinal / (duracion / 16);
      var actual = 0;
      var startTime = null;

      function actualizar(timestamp) {
        if (!startTime) startTime = timestamp;
        var progreso = timestamp - startTime;
        actual = Math.min(Math.floor(incremento * (progreso / 16)), valorFinal);
        elemento.textContent = actual;
        
        if (actual < valorFinal) {
          requestAnimationFrame(actualizar);
        } else {
          elemento.textContent = valorFinal;
        }
      }

      elemento.textContent = '0';
      requestAnimationFrame(actualizar);
    });
  }

  // Iniciar animacion cuando el DOM este listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animarContadores);
  } else {
    animarContadores();
  }

})();
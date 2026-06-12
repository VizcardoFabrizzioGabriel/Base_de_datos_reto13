(function() {
  'use strict';

  // Toggle del sidebar en responsive
  var menuToggle = document.getElementById('menuToggle');
  var sidebar = document.getElementById('sidebar');
  
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
    });
  }

  // Cerrar sidebar al hacer click fuera en responsive
  document.addEventListener('click', function(e) {
    if (window.innerWidth <= 1024 && sidebar && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });

  // Confirmacion antes de eliminar
  window.confirmarEliminacion = function(event, nombre) {
    var mensaje = '¿Esta seguro de eliminar "' + nombre + '"? Esta accion no se puede deshacer.';
    if (!confirm(mensaje)) {
      event.preventDefault();
      return false;
    }
    return true;
  };

  // Cerrar toast al hacer click
  document.querySelectorAll('.toast-close').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var toast = this.closest('.toast');
      if (toast) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(function() {
          toast.remove();
        }, 300);
      }
    });
  });

  // Auto-cerrar toasts despues de 5 segundos
  setTimeout(function() {
    document.querySelectorAll('.toast-container').forEach(function(container) {
      container.querySelectorAll('.toast').forEach(function(toast) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(function() {
          container.remove();
        }, 300);
      });
    });
  }, 5000);

})();
(function() {
  'use strict';

  // Validacion en tiempo real del documento
  var inputDocumento = document.getElementById('documento');
  if (inputDocumento) {
    inputDocumento.addEventListener('input', function() {
      this.value = this.value.replace(/[^0-9]/g, '');
    });
  }

  // Validacion en tiempo real del telefono
  var inputTelefono = document.getElementById('telefono');
  if (inputTelefono) {
    inputTelefono.addEventListener('input', function() {
      this.value = this.value.replace(/[^0-9\s\-\+]/g, '');
    });
  }

  // Validacion del formulario antes de enviar
  var formCliente = document.querySelector('form[action^="/clientes/crear"], form[action^="/clientes/editar"]');
  if (formCliente) {
    formCliente.addEventListener('submit', function(e) {
      var nombre = document.getElementById('nombre_razon_social');
      var documento = document.getElementById('documento');
      var telefono = document.getElementById('telefono');
      var correo = document.getElementById('correo');
      var valido = true;
      var errores = [];

      // Limpiar errores previos
      document.querySelectorAll('.form-error-inline').forEach(function(el) {
        el.remove();
      });
      document.querySelectorAll('.is-invalid').forEach(function(el) {
        el.classList.remove('is-invalid');
      });

      if (!nombre.value.trim() || nombre.value.trim().length < 2) {
        valido = false;
        nombre.classList.add('is-invalid');
        errores.push('El nombre debe tener al menos 2 caracteres');
      }

      if (!documento.value.trim() || documento.value.trim().length < 8) {
        valido = false;
        documento.classList.add('is-invalid');
        errores.push('El documento debe tener al menos 8 digitos');
      }

      if (!telefono.value.trim() || telefono.value.trim().length < 7) {
        valido = false;
        telefono.classList.add('is-invalid');
        errores.push('El telefono debe tener al menos 7 digitos');
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!correo.value.trim() || !emailRegex.test(correo.value.trim())) {
        valido = false;
        correo.classList.add('is-invalid');
        errores.push('Ingrese un correo electronico valido');
      }

      if (!valido) {
        e.preventDefault();
        mostrarErrores(errores);
      }
    });
  }

  function mostrarErrores(errores) {
    var container = document.querySelector('.form-layout');
    if (!container) return;

    var errorDiv = document.createElement('div');
    errorDiv.className = 'form-error-inline';
    errorDiv.innerHTML = '<ul>' + errores.map(function(e) {
      return '<li>' + e + '</li>';
    }).join('') + '</ul>';

    var existing = container.querySelector('.form-error-inline');
    if (existing) {
      existing.remove();
    }

    container.insertBefore(errorDiv, container.firstChild);
  }

})();
(function() {
  'use strict';

  // Contador de palabras en tiempo real
  var textarea = document.getElementById('contenido');
  var contador = document.getElementById('contadorPalabras');
  var btnGuardar = document.getElementById('btnGuardar');
  var limitePalabras = 25;

  function contarPalabras() {
    if (!textarea) return;
    
    var texto = textarea.value.trim();
    var palabras = texto.length > 0 ? texto.split(/\s+/).filter(function(p) {
      return p.length > 0;
    }).length : 0;

    if (contador) {
      contador.textContent = palabras + ' palabra' + (palabras !== 1 ? 's' : '');
    }

    if (palabras > limitePalabras) {
      if (contador) contador.classList.add('exceeded');
      textarea.classList.add('is-invalid');
      if (btnGuardar) btnGuardar.disabled = true;
    } else {
      if (contador) contador.classList.remove('exceeded');
      textarea.classList.remove('is-invalid');
      if (btnGuardar) btnGuardar.disabled = false;
    }
  }

  if (textarea) {
    textarea.addEventListener('input', contarPalabras);
    contarPalabras();
  }

  // Validacion del select de cliente
  var selectCliente = document.getElementById('id_cliente');
  if (selectCliente) {
    selectCliente.addEventListener('change', function() {
      if (this.value) {
        this.classList.remove('is-invalid');
      }
    });
  }

  // Validacion del costo
  var inputCosto = document.getElementById('costo');
  if (inputCosto) {
    inputCosto.addEventListener('input', function() {
      if (parseFloat(this.value) < 0) {
        this.value = 0;
      }
    });
  }

  // Validacion del formulario antes de enviar
  var formAnuncio = document.getElementById('formAnuncio');
  if (formAnuncio) {
    formAnuncio.addEventListener('submit', function(e) {
      var valido = true;
      var errores = [];

      document.querySelectorAll('.form-error-inline').forEach(function(el) {
        el.remove();
      });
      document.querySelectorAll('.is-invalid').forEach(function(el) {
        if (el.id !== 'contenido') el.classList.remove('is-invalid');
      });

      if (!selectCliente || !selectCliente.value) {
        valido = false;
        if (selectCliente) selectCliente.classList.add('is-invalid');
        errores.push('Debe seleccionar un cliente');
      }

      if (!textarea || !textarea.value.trim()) {
        valido = false;
        if (textarea) textarea.classList.add('is-invalid');
        errores.push('El contenido del anuncio es obligatorio');
      } else {
        var texto = textarea.value.trim();
        var palabras = texto.split(/\s+/).filter(function(p) {
          return p.length > 0;
        }).length;
        if (palabras > limitePalabras) {
          valido = false;
          textarea.classList.add('is-invalid');
          errores.push('El anuncio no puede superar las ' + limitePalabras + ' palabras');
        }
      }

      var fechaPub = document.getElementById('fecha_publicacion');
      if (!fechaPub || !fechaPub.value) {
        valido = false;
        if (fechaPub) fechaPub.classList.add('is-invalid');
        errores.push('La fecha de publicacion es obligatoria');
      } else {
        var hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        var fechaSeleccionada = new Date(fechaPub.value);
        fechaSeleccionada.setHours(0, 0, 0, 0);
        if (fechaSeleccionada < hoy) {
          valido = false;
          if (fechaPub) fechaPub.classList.add('is-invalid');
          errores.push('La fecha de publicacion debe ser igual o posterior a hoy');
        }
      }

      if (!inputCosto || !inputCosto.value || parseFloat(inputCosto.value) < 0) {
        valido = false;
        if (inputCosto) inputCosto.classList.add('is-invalid');
        errores.push('El costo debe ser un valor positivo');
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
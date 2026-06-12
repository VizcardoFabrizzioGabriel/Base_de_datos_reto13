(function() {
  'use strict';

  // Utilidades de validacion globales
  window.Validaciones = {
    
    // Valida un correo electronico
    esCorreoValido: function(correo) {
      var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(correo);
    },

    // Valida un numero de documento (solo numeros, min 8 digitos)
    esDocumentoValido: function(documento) {
      var regex = /^[0-9]{8,20}$/;
      return regex.test(documento);
    },

    // Valida un telefono
    esTelefonoValido: function(telefono) {
      var regex = /^[0-9\s\-\+]{7,15}$/;
      return regex.test(telefono);
    },

    // Valida que un texto no este vacio y tenga minimo de caracteres
    esTextoValido: function(texto, minimo) {
      minimo = minimo || 1;
      return texto && texto.trim().length >= minimo;
    },

    // Valida que un numero sea positivo
    esNumeroPositivo: function(numero) {
      return !isNaN(numero) && parseFloat(numero) >= 0;
    },

    // Valida una fecha (igual o posterior a hoy)
    esFechaFutura: function(fecha) {
      if (!fecha) return false;
      var hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      var fechaSel = new Date(fecha);
      fechaSel.setHours(0, 0, 0, 0);
      return fechaSel >= hoy;
    },

    // Cuenta palabras en un texto
    contarPalabras: function(texto) {
      if (!texto) return 0;
      return texto.trim().split(/\s+/).filter(function(p) {
        return p.length > 0;
      }).length;
    },

    // Formatea un numero como moneda
    formatearMoneda: function(monto) {
      return 'S/ ' + parseFloat(monto || 0).toFixed(2);
    },

    // Sanitiza un texto para prevenir XSS basico
    sanitizar: function(texto) {
      var div = document.createElement('div');
      div.textContent = texto;
      return div.innerHTML;
    }

  };

})();
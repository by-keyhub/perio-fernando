(function () {
  "use strict";
  var WA = "5493764111504";

  // Header: cambia de tono al hacer scroll
  var header = document.querySelector(".header");
  function marcarScroll() { header.classList.toggle("con-scroll", window.scrollY > 8); }
  marcarScroll();
  window.addEventListener("scroll", marcarScroll, { passive: true });

  // Menú en celular
  var boton = document.querySelector(".btn-menu");
  var panel = document.getElementById("menu-movil");
  function cerrarMenu(volverFoco) {
    panel.hidden = true;
    boton.setAttribute("aria-expanded", "false");
    boton.textContent = "Menú";
    document.body.classList.remove("menu-abierto");
    if (volverFoco) boton.focus();
  }
  if (boton && panel) {
    boton.addEventListener("click", function () {
      var abrir = panel.hidden;
      if (!abrir) { cerrarMenu(false); return; }
      panel.hidden = false;
      boton.setAttribute("aria-expanded", "true");
      boton.textContent = "Cerrar";
      document.body.classList.add("menu-abierto");
      var primero = panel.querySelector("a");
      if (primero) primero.focus();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) cerrarMenu(true);
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) cerrarMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024 && !panel.hidden) cerrarMenu(false);
    });
  }

  // Botón flotante: en la portada aparece cuando ya no se ven sus botones
  var flotante = document.querySelector(".flotante");
  var accionesPortada = document.querySelector(".portada .acciones");
  if (flotante && accionesPortada && "IntersectionObserver" in window) {
    flotante.classList.add("oculto");
    new IntersectionObserver(function (entradas) {
      flotante.classList.toggle("oculto", entradas[0].isIntersecting);
    }).observe(accionesPortada);
  }

  // Índice de tratamientos: resalta la sección visible
  var indice = document.querySelectorAll(".trat-indice a");
  if (indice.length && "IntersectionObserver" in window) {
    var porId = {};
    indice.forEach(function (a) { porId[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting && porId[e.target.id]) {
          indice.forEach(function (a) { a.classList.remove("activo"); a.removeAttribute("aria-current"); });
          porId[e.target.id].classList.add("activo");
          porId[e.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    document.querySelectorAll(".tratamiento[id]").forEach(function (s) { obs.observe(s); });
  }

  // Formulario de turno: valida y abre WhatsApp con el mensaje armado
  var form = document.getElementById("form-turno");
  if (form) {
    var exito = document.getElementById("form-exito");
    var campos = ["nombre", "telefono"].map(function (n) {
      return { input: form.elements[n], error: document.getElementById("e-" + n) };
    });
    function validar(c) {
      var ok = c.input.value.trim() !== "";
      c.input.setAttribute("aria-invalid", ok ? "false" : "true");
      c.error.hidden = ok;
      return ok;
    }
    campos.forEach(function (c) {
      c.input.addEventListener("input", function () {
        if (c.input.getAttribute("aria-invalid") === "true") validar(c);
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      exito.hidden = true;
      var invalidos = campos.filter(function (c) { return !validar(c); });
      if (invalidos.length) { invalidos[0].input.focus(); return; }
      var motivo = form.elements.motivo.value.trim();
      var msg = "Hola Dr. Gómez, quiero solicitar un turno.\n" +
        "Nombre: " + form.elements.nombre.value.trim() + "\n" +
        "Teléfono: " + form.elements.telefono.value.trim() + "\n" +
        "Obra social: " + form.elements.obra.value +
        (motivo ? "\nMotivo: " + motivo : "");
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      exito.hidden = false;
    });
  }
})();

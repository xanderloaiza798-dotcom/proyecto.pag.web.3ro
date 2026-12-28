// ===== Residuos de la actividad =====
const residuos = [
  { nombre: "Botella plástica", imagen: "botella", tipo: "plastico", dato: "Es plástico: va vacía y limpia." },
  { nombre: "Caja de cartón", imagen: "caja", tipo: "papel", dato: "El cartón limpio y seco se puede reciclar." },
  { nombre: "Cáscara de banano", imagen: "banano", tipo: "organico", dato: "Es de origen natural." },
  { nombre: "Frasco de vidrio", imagen: "frasco", tipo: "vidrio-metal", dato: "El vidrio se puede reciclar." },
  { nombre: "Lata", imagen: "lata", tipo: "vidrio-metal", dato: "Es de metal: enjuágala antes." },
  { nombre: "Hoja de papel", imagen: "hoja", tipo: "papel", dato: "Úsala por las dos caras antes de botarla." },
  { nombre: "Vaso plástico", imagen: "vaso", tipo: "plastico", dato: "Si está limpio, va con los plásticos." },
  { nombre: "Restos de manzana", imagen: "manzana", tipo: "organico", dato: "Los restos de fruta son orgánicos." },
  { nombre: "Botella de vidrio", imagen: "botella-vidrio", tipo: "vidrio-metal", dato: "Es vidrio: también se puede reutilizar." },
  { nombre: "Periódico", imagen: "periodico", tipo: "papel", dato: "Es papel: mantenlo seco." }
];

let lista, actual, aciertos, primerIntento, bloqueado;
const $ = (id) => document.getElementById(id);
const tachos = document.querySelectorAll(".tacho");

// Empieza una partida con los residuos en desorden
function iniciar() {
  lista = [...residuos].sort(() => Math.random() - 0.5);
  actual = 0;
  aciertos = 0;
  $("residuo").hidden = false;
  $("reiniciar").hidden = true;
  mostrar();
}

function mostrar() {
  const r = lista[actual];
  primerIntento = true;
  bloqueado = false;
  $("contador").textContent = "Residuo " + (actual + 1) + " de " + lista.length;
  $("puntos").textContent = "Puntos: " + aciertos;
  $("progreso").style.width = (actual / lista.length) * 100 + "%";
  $("imagen").className = "icono img-" + r.imagen;
  $("imagen").setAttribute("aria-label", r.nombre);
  $("nombre").textContent = r.nombre;
  $("mensaje").textContent = "";
}

// Comprueba la respuesta. Solo suma punto si acierta al primer intento.
function responder(tacho) {
  if (bloqueado) return;
  const r = lista[actual];

  if (tacho.dataset.tipo !== r.tipo) {
    primerIntento = false;
    $("mensaje").textContent = "Incorrecto, inténtalo otra vez.";
    $("mensaje").className = "mal";
    tacho.classList.add("error");
    setTimeout(() => tacho.classList.remove("error"), 400);
    return;
  }

  bloqueado = true;
  if (primerIntento) aciertos++;
  $("puntos").textContent = "Puntos: " + aciertos;
  $("mensaje").textContent = "¡Correcto! " + r.dato;
  $("mensaje").className = "bien";
  tacho.classList.add("abierto");

  setTimeout(() => {
    tacho.classList.remove("abierto");
    actual++;
    if (actual < lista.length) mostrar();
    else terminar();
  }, 1800);
}

function terminar() {
  $("progreso").style.width = "100%";
  $("residuo").hidden = true;
  $("reiniciar").hidden = false;
  const frase = aciertos >= 8 ? "¡Excelente!" : aciertos >= 5 ? "¡Buen trabajo!" : "Sigue practicando.";
  $("mensaje").textContent = frase + " Acertaste " + aciertos + " de " + lista.length + " al primer intento.";
}

// Tocar o arrastrar
tachos.forEach((tacho) => {
  tacho.addEventListener("click", () => responder(tacho));
  tacho.addEventListener("dragover", (e) => { e.preventDefault(); tacho.classList.add("encima"); });
  tacho.addEventListener("dragleave", () => tacho.classList.remove("encima"));
  tacho.addEventListener("drop", (e) => { e.preventDefault(); tacho.classList.remove("encima"); responder(tacho); });
});
$("residuo").addEventListener("dragstart", (e) => e.dataTransfer.setData("text", "residuo"));
$("reiniciar").addEventListener("click", iniciar);

// Las tarjetas aparecen al bajar por la página
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); });
});
document.querySelectorAll(".aparece").forEach((el) => observador.observe(el));

// Resalta en el menú la sección que se está viendo
window.addEventListener("scroll", () => {
  let id = "inicio";
  document.querySelectorAll("section").forEach((s) => { if (s.getBoundingClientRect().top < 200) id = s.id; });
  document.querySelectorAll("nav a").forEach((a) => a.classList.toggle("activo", a.hash === "#" + id));
});

iniciar();

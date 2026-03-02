const contenedor = document.getElementById("lista-himnos");
const buscador = document.getElementById("buscador-himnos");

function renderHimnos(lista) {
  contenedor.innerHTML = "";

  lista.forEach(himno => {
    const card = document.createElement("a");
    card.className = "himno-card";
    card.href = `plantillaCadaHimno.html?id=${himno.id}`;

    card.innerHTML = `
      <div class="himno-card-image"
           style="background-image:url('${himno.imagen}')"></div>

      <div class="himno-card-content">
        <h3 class= "himnos-title">${himno.titulo}</h3>
        <p class="himnos-autor">${himno.autor}</p>
        <p class="himnos-text">${himno.descripcion}</p>
      </div>
    `;

    contenedor.appendChild(card);
  });
}

// Render inicial
renderHimnos(ordenarPorTitulo(HIMNOS));

// Buscador
buscador.addEventListener("input", e => {
  const texto = normalizarTexto(e.target.value);

  const filtrados = HIMNOS.filter(h =>
    normalizarTexto(h.titulo).includes(texto) ||
    normalizarTexto(h.titulo_original).includes(texto) ||
    normalizarTexto(h.autor).includes(texto) ||
    normalizarTexto(h.año).includes(texto)
  );

  renderHimnos(ordenarPorTitulo(filtrados));
});

//Funciones para eliminar simbolos y ordenar los titulos alfabeticamente

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")                 // separa acentos
    .replace(/[\u0300-\u036f]/g, "")  // elimina acentos
    .replace(/[^a-zA-Z0-9 ]/g, "")    // elimina símbolos
    .toLowerCase()
    .trim();
}

function ordenarPorTitulo(lista) {
  return [...lista].sort((a, b) =>
    normalizarTexto(a.titulo)
      .localeCompare(normalizarTexto(b.titulo), "es")
  );
}
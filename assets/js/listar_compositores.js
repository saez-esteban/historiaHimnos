const contenedorComp = document.getElementById("lista-compositores");
const buscador = document.getElementById("buscador-compositores");

function renderCompositores(lista) {
  contenedorComp.innerHTML = "";

  lista.forEach(compositor => {
    const card = document.createElement("a");
    card.className = "himno-card";
    card.href = `plantillaCadaCompositor.html?id=${compositor.id}`;

    card.innerHTML = `
      <div class="himno-card-image"
           style="background-image:url('${compositor.imagen}')"></div>

      <div class="himno-card-content">
        <h3 class= "himnos-title">${compositor.nombre}</h3>
        <p class="himnos-autor">${compositor.año_nacimiento} - ${compositor.año_fallecimiento}</p>
        <p class="himnos-text">${compositor.descripcion}</p>
      </div>
    `;

    contenedorComp.appendChild(card);
  });
}

// Render inicial
renderCompositores(ordenarPorTitulo(COMPOSITORES));

// Buscador
buscador.addEventListener("input", e => {

  const texto = normalizarTexto(e.target.value);

  const filtrados = COMPOSITORES.filter(c =>
    normalizarTexto(c.nombre).includes(texto) ||
    normalizarTexto(c.residencia).includes(texto)
  );

  renderCompositores(ordenarPorTitulo(filtrados));
});

//Funciones para eliminar simbolos y ordenar los compositores alfabeticamente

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
    normalizarTexto(a.nombre)
      .localeCompare(normalizarTexto(b.nombre), "es")
  );
}
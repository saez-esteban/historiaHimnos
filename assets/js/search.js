function resaltarTexto(textoOriginal, busquedaNormalizada) {
  if (!busquedaNormalizada) return textoOriginal;

  const textoNormalizado = normalizarTexto(textoOriginal);

  // Dividir búsqueda en palabras
  const palabras = busquedaNormalizada
    .split(" ")
    .filter(p => p.length > 1);

  if (palabras.length === 0) return textoOriginal;

  // Escapar caracteres especiales para regex
  const palabrasEscapadas = palabras.map(p =>
    p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );

  const regex = new RegExp(`(${palabrasEscapadas.join("|")})`, "gi");

  return textoOriginal.replace(regex, match =>
    `<span class="highlight">${match}</span>`
  );
}

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")                  // separa letras y acentos
    .replace(/[\u0300-\u036f]/g, "")   // elimina acentos
    .replace(/[^a-zA-Z0-9ñÑ ]/g, "")   // elimina símbolos
    .toLowerCase()
    .replace(/\s+/g, " ")              // múltiples espacios → uno
    .trim();
}

function initHeaderSearch() {
  const input = document.getElementById("search-input");
  const results = document.getElementById("search-results");

  if (!input || !results) return;

  input.addEventListener("input", () => {

    const q = normalizarTexto(input.value);
    results.innerHTML = "";

    if (q.length < 2) return;

    let found = false;

    // ======================
    // Buscar HIMNOS
    // ======================
    HIMNOS
      .filter(h =>
        normalizarTexto(h.titulo).includes(q) ||
        normalizarTexto(h.titulo_original).includes(q) ||
        normalizarTexto(h.año).includes(q)
      )
      .forEach(h => {
        found = true;
        results.innerHTML += `
          <a href="plantillaCadaHimno.html?id=${h.id}">
            
            <strong>[Himno]</strong> ${resaltarTexto(h.titulo, q)}
          </a>
        `;
      });

    // ======================
    // Buscar COMPOSITORES
    // ======================
    COMPOSITORES
      .filter(c =>
        normalizarTexto(c.nombre).includes(q)
      )
      .forEach(c => {
        found = true;
        results.innerHTML += `
          <a href="plantillaCadaCompositor.html?id=${c.id}">
            <strong>[Escritor/Compositor]</strong> ${resaltarTexto(c.nombre, q)}
          </a>
        `;
      });

    // ======================
    // Buscar en LETRAS
    // ======================
    LETRAS
      .filter(l => {
        const textoNormalizado = normalizarTexto(l.letra);
        return textoNormalizado.includes(q);
      })
      .forEach(l => {
        const textoNormalizado = normalizarTexto(l.letra);
        const posicion = textoNormalizado.indexOf(q);

        if (posicion === -1) return;

        found = true;

        const inicio = Math.max(0, posicion - 60);
        const fin = Math.min(textoNormalizado.length, posicion + 60);
        const fragmento = textoNormalizado.substring(inicio, fin);

        results.innerHTML += `
          <a href="plantillaCadaHimno.html?id=${l.himno_id}">
            <strong>[Letra del himno ${l.himno_id} - ${l.idioma}]</strong><br>
            <span class="preview-text">
              ...${resaltarTexto(fragmento, q)}...
            </span>
          </a>
        `;
      });

    if (!found) {
      results.innerHTML = `
        <div class="muted">Sin resultados</div>
      `;
    }
  });

  // Limpiar resultados al hacer clic fuera
  document.addEventListener("click", e => {
    if (!e.target.closest(".header-search")) {
      results.innerHTML = "";
    }
  });
}
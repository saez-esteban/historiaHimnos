const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const himno = HIMNOS.find(h => h.id === id);

if (!himno) {
  document.getElementById("himno-titulo").textContent =
    "Himno no encontrado";
} else {
  document.getElementById("himno-titulo").textContent = himno.titulo;
  document.getElementById("himno-titulo-original").textContent = himno.titulo_original;
  document.getElementById("himno-anio").textContent = himno.año;
  document.getElementById("himno-historia").innerHTML = himno.historia;
  document.getElementById("himno-imagen").style.backgroundImage = `url('${himno.imagen}')`;
  const autorEl = document.getElementById("himno-autor");
  const compositorEl = document.getElementById("himno-compositor");
  

  let autoresHTML = [];

  // Autor principal
  if (himno.autor) {
    if (himno.autor_id) {
      autoresHTML.push(
        `<a href="plantillaCadaCompositor.html?id=${himno.autor_id}">
          ${himno.autor}
        </a>`
      );
    } else {
      autoresHTML.push(himno.autor);
    }
  }

  // Segundo autor (opcional)
  if (himno.autor2) {
    if (himno.autor2_id) {
      autoresHTML.push(
        `<a href="plantillaCadaCompositor.html?id=${himno.autor2_id}">
          ${himno.autor2}
        </a>`
      );
    } else {
      autoresHTML.push(himno.autor2);
    }
  }

  // Insertar autores en el HTML
  autorEl.innerHTML = autoresHTML.join(", ");


if (himno.compositor_id) {
  compositorEl.innerHTML = `
    <a href="plantillaCadaCompositor.html?id=${himno.compositor_id}">
      ${himno.compositor}
    </a>
  `;
} else {
  compositorEl.textContent = himno.compositor;
}
}

/* Contenedor y logica para mostrar la letra de cada himno en 2 versiones */

const contenedorLetras = document.getElementById("letras-himno");

const letrasHimno = LETRAS.filter(
  l => l.himno_id === himno.id
);

if (letrasHimno.length === 0) {
  contenedorLetras.innerHTML = `
    <p class="muted-text">Letra no disponible.</p>
  `;
} else {
  letrasHimno.forEach(letra => {
    const div = document.createElement("div");
    div.className = "letra-col";

    const esEspanol =
      letra.idioma.toLowerCase() === "español" ||
      letra.idioma.toLowerCase() === "espanol";

    const titulo = esEspanol
      ? "Versión en Español"
      : `Versión original (${letra.idioma})`;

    div.innerHTML = `
      <h3>${titulo}</h3>
      ${formatearLetra(letra.letra)}
    `;

    contenedorLetras.appendChild(div);
  });
}

/* Funcion para formatear la letra a HTML */

function formatearLetra(texto) {
  // Limpiar espacios extremos
  const limpio = texto.trim();

  // Separar estrofas por líneas vacías
  const estrofas = limpio.split(/\n\s*\n/);

  let html = "";

  estrofas.forEach(estrofa => {
    const lineas = estrofa.split("\n");

    lineas.forEach(linea => {
      const textoLinea = linea.trim();

      if (!textoLinea) return;

      // Detectar Coro / Refrain
      if (
        textoLinea.toLowerCase() === "refrain:" ||
        textoLinea.toLowerCase() === "refrain" ||
        textoLinea.toLowerCase() === "coro:" ||
        textoLinea.toLowerCase() === "coro" ||
        textoLinea.toLowerCase() === "estribillo:" ||
        textoLinea.toLowerCase() === "estribillo"
                                      
      ) {
        html += `<p class="letra-seccion">${textoLinea}</p>`;
      } else {
        html += `<p>${textoLinea}</p>`;
      }
    });

    // Separación visual entre estrofas
    html += `<div class="estrofa-separador"></div>`;
  });

  return html;
}

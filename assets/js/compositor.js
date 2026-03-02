const params_com = new URLSearchParams(window.location.search);
const id_com = params_com.get("id");

const compositor = COMPOSITORES.find(c => c.id === id_com);

if (!compositor) {
  document.getElementById("compositor-id").textContent =
    "Compositor no encontrado";
} else {
  document.getElementById("compositor-nombre").textContent = compositor.nombre;
  document.getElementById("compositor-historia").innerHTML = compositor.historia;
  document.getElementById("compositor-fecha_nacimiento").textContent = compositor.año_nacimiento;
  document.getElementById("compositor-fecha_fallecimiento").textContent = compositor.año_fallecimiento;
  document.getElementById("compositor-imagen").style.backgroundImage = `url('${compositor.imagen}')`;

}

const lista = document.getElementById("lista-himnos-compositor");

// Filtrar himnos del compositor
const himnosDelCompositor = HIMNOS.filter(
  h => h.autor_id === compositor.id || 
         h.compositor_id === compositor.id ||
         (h.autor2_id && h.autor2_id === compositor.id)
  );
  

if (himnosDelCompositor.length === 0) {
  lista.innerHTML = `
    <li class="muted-text">
      No hay himnos registrados de este compositor.
    </li>
  `;
} else {
  himnosDelCompositor.forEach(himno => {
    const li = document.createElement("li");

    li.innerHTML = `
      <a href="plantillaCadaHimno.html?id=${himno.id}">
        ${himno.titulo}
      </a>
    `;

    lista.appendChild(li);
  });
}
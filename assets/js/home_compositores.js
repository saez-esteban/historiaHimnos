const contenedor1 = document.getElementById("lista-compositores");


COMPOSITORES.slice(0, 6).forEach(compositor => {
  const card = document.createElement("a");
  card.className = "himno-card";
  card.href = `plantillaCadaCompositor.html?id=${compositor.id}`;

  card.innerHTML = `
    <div class="himno-card-image"
         style="background-image: url('${compositor.imagen}');">
    </div>

    <div class="himno-card-content">
      <h3 class="himno-card-title">${compositor.nombre}</h3>
      <p class="himno-card-text">${compositor.descripcion}</p>
    </div>
  `;

  contenedor1.appendChild(card);
});

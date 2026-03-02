const contenedor = document.getElementById("lista-himnos");


HIMNOS.slice(0, 6).forEach(himno => {
  const card = document.createElement("a");
  card.className = "himno-card";
  card.href = `plantillaCadaHimno.html?id=${himno.id}`;

  card.innerHTML = `
    <div class="himno-card-image"
         style="background-image: url('${himno.imagen}');">
    </div>

    <div class="himno-card-content">
      <h3 class="himno-card-title">${himno.titulo}</h3>
      <p class="himno-card-text">${himno.descripcion}</p>
    </div>
  `;

  contenedor.appendChild(card);
});

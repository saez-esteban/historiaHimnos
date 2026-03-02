function obtenerHimnoDelDia(himnos) {
    const hoy = new Date();
    const diaBase = new Date(2024, 0, 1); // fecha fija de inicio
  
    const diferenciaDias = Math.floor(
      (hoy - diaBase) / (1000 * 60 * 60 * 24)
    );
  
    const indice = diferenciaDias % himnos.length;
    return himnos[indice];
  }
  document.addEventListener("DOMContentLoaded", () => {
    const himno = obtenerHimnoDelDia(HIMNOS);
  
    document.getElementById("himno-dia-titulo").textContent = himno.titulo;
    document.getElementById("himno-dia-texto").textContent = himno.descripcion;
    
  
    const img = document.getElementById("himno-dia-imagen");
    img.style.backgroundImage = `url('${himno.imagen}')`;

    document.getElementById("himno-del-dia-link").href =
  `plantillaCadaHimno.html?id=${himno.id}`;

  });
  
function loadComponent(id, file) {
  return fetch(file)
    .then(res => res.text())
    .then(html => {
      document.getElementById(id).innerHTML = html;
    });
}
document.addEventListener("DOMContentLoaded", async () => {

  await loadComponent("header", "assets/components/header.html");
  await loadComponent("footer", "assets/components/footer.html");

  // 👇 ahora que el header ya existe, inicializamos buscador
  initHeaderSearch();

});

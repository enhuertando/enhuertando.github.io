
document.addEventListener("DOMContentLoaded", function () {

  const headerContainer = document.getElementById("site-header");

  if (!headerContainer) {
    return;
  }

  fetch("header.html")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("No se pudo cargar el encabezado");
      }

      return response.text();
    })
    .then(function (html) {
      headerContainer.innerHTML = html;
    })
    .catch(function (error) {
      console.error("Error al cargar el header:", error);
    });

});

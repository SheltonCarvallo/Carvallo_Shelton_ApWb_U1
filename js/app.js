$(document).ready(function () {


  // etermina si una película es -> estreno
  function esEstreno(fechaEstreno) {
    var hoy = new Date();                      
    var fechaPeli = new Date(fechaEstreno);      
    var diferenciaDias = (hoy - fechaPeli) / (1000 * 60 * 60 * 24); 
    return diferenciaDias <= 30;            
  }

  $.ajax({
    url: "data/peliculas.json",   
    method: "GET",                
    dataType: "json",            
    success: function (peliculas) {

      var html = "";
      peliculas.forEach(function (peli) {
        var nuevo = esEstreno(peli.estreno);
        var precio = nuevo ? peli.precios.estreno : peli.precios.normal;

        var badgeHtml = nuevo
          ? '<span class="badge bg-warning text-dark">🎬 ESTRENO</span>'
          : '<span class="badge bg-secondary">En cartelera</span>';

        var generos = peli.generos.join(", ");

        html += `
          <div class="col-md-4 mb-4">
            <div class="card h-100 shadow">
              <img src="img/${peli.imagen}" class="card-img-top" alt="${peli.titulo}">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${peli.titulo}</h5>
                <p class="card-text text-muted small">${generos}</p>
                <div class="mt-auto">
                  ${badgeHtml}
                  <p class="mt-2 mb-2 fw-bold">Precio: $${precio.toFixed(2)}</p>
                  <a href="pages/detalle.html?id=${peli.id}" class="btn btn-primary btn-sm">Ver más</a>
                  <button class="btn btn-danger btn-sm ver-trailer"
                          data-trailer="${peli.trailer}"
                          data-titulo="${peli.titulo}"
                          data-bs-toggle="modal"
                          data-bs-target="#modalTrailer">
                     Ver tráiler
                  </button>
                </div>
              </div>
            </div>
          </div>`;
      });

      setTimeout(function () {

        $("#spinner-carga").hide();

        $("#lista-peliculas").html(html);

      }, 4000); // 4 seg
    },

    error: function () {
      $("#spinner-carga").hide();
      $("#lista-peliculas").html(`
        <div class="col-12">
          <div class="alert alert-danger text-center">
            No se pudo cargar la lista de películas. Intenta nuevamente más tarde.
          </div>
        </div>
      `);
    }
  });

  $(document).on("click", ".ver-trailer", function () {

    var url    = $(this).data("trailer");
    var titulo = $(this).data("titulo");

    // Poner el título y la URL del tráiler en el modal
    $("#modalTrailerTitulo").text(titulo);
    $("#iframeTrailer").attr("src", url);
  });

  // EVENTO: cuando el modal se cierra
  $("#modalTrailer").on("hidden.bs.modal", function () {
    $("#iframeTrailer").attr("src", "");
  });

});

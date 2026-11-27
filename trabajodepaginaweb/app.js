const trabajosPracticos = [
  { nombre: "TP 1 · Tarjetas", ruta: "../trabajo 1/tarjetas.html" },
  { nombre: "TP 2 · Buscador", ruta: "../trabajo 2/buscador.html" },
  { nombre: "TP 3 · Tienda", ruta: "../trabajo 3/tienda.html" },
  { nombre: "TP 4 · Cubos", ruta: "../trabajo 4/cubos.html" },
  { nombre: "TP 5 · Página Principal", ruta: "../trabajo5/indux.html" }
];

const contenedorLista = document.getElementById("lista-tp");

contenedorLista.innerHTML = trabajosPracticos
  .map(
    (tp) => `
      <a href="${tp.ruta}" class="item-tp">
        <span>${tp.nombre}</span>
        <small>Ver página →</small>
      </a>
    `
  )
  .join("");
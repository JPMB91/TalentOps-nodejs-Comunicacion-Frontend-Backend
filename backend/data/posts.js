// Base de datos simulada

let posts = [
  {
    id: 1,
    titulo: "Bienvenido al Blog",
    contenido: "Este es el primer post de nuestro blog...",
    autor: "admin",
    etiquetas: ["bienvenida", "blog"],
    categoriaId: 4,
    estado: "publicado",
    fechaCreacion: new Date().toISOString(),
    fechaActualizacion: new Date().toISOString(),
    visitas: 0,
    likesCount: 0,
    likedBy: [],
  },
  {
    id: 2,
    titulo: "Bases de Javascript",
    contenido: "Este post contempla las bases de Javascript",
    autor: "admin",
    etiquetas: ["javascript", "fundamentos", "programacion"],
    categoriaId: 5,
    estado: "borrador",
    fechaCreacion: new Date().toISOString(),
    fechaActualizacion: new Date().toISOString(),
    visitas: 0,
    likesCount: 0,
    likedBy: [],
  },
];

module.exports = posts;

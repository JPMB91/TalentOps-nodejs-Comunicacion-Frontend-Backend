// /controller/postController

const posts = require("../data/posts");
const { body, param, query, validationResult } = require("express-validator");

// Middleware de validación para errores
const validarErrores = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: "Datos de entrada inválidos",
      details: errors.array(),
    });
  }
  next();
};

async function getPosts(req, res) {
  try {
    let resultados = [...posts];
    const {
      q,
      fields = ["titulo", "contenido"],
      autor,
      estado,
      etiqueta,
      etiquetas,
      categoria_id,
      fechaDesde,
      fechaHasta,
      ordenar = "relevancia",
      pagina = 1,
      limite = 10,
      busqueda,
    } = req.query;

    let puntajes = new Map();

    // Filtros
    if (autor) {
      resultados = resultados.filter((p) => p.autor === autor);
    }

    if (estado) {
      resultados = resultados.filter((p) => p.estado === estado);
    }

    if (etiqueta) {
      resultados = resultados.filter((p) => p.etiquetas.includes(etiqueta));
    }

    if (etiquetas) {
      const etiquetasBuscar = Array.isArray(etiquetas)
        ? etiquetas
        : [etiquetas];

      resultados - resultados.filter((e) => etiquetasBuscar.includes(e));
    }
    if (categoria_id) {
      resultados = resultados.filter(
        (t) => t.categoriaId === parseInt(req.query.categoria_id)
      );
    }

    if (fechaDesde) {
      resultados = resultados.filter(
        (p) => p.fechaCreacion >= new Date(fechaDesde)
      );
    }
    if (fechaHasta) {
      resultados = resultados.filter(
        (p) => p.fechaCreacion <= new Date(fechaHasta)
      );
    }
    // Búsqueda
    if (busqueda) {
      const termino = busqueda.toLowerCase();
      const palabras = termino.split(" ").filter(Boolean);
      const camposBusqueda = Array.isArray(fields) ? fields : [fields];

      resultados = resultados.filter((post) => {
        let puntaje = 0;
        1;

        camposBusqueda.forEach((campo) => {
          if (post[campo]) {
            const textoCompleto = post[campo].toLowerCase();

            if (textoCompleto.includes(termino)) {
              puntaje += 10;
            }

            palabras.forEach((palabra) => {
              if (textoCompleto.includes(palabra)) {
                puntaje += 3;
              }
            });
            if (campo === "titulo" && textoCompleto.includes(termino)) {
              puntaje += 5;
            }
          }
        });

        if (puntaje > 0) {
          puntajes.set(post.id, puntaje);
          return true;
        }
        return false;
      });
    }

    // Ordenamiento
    resultados.sort((a, b) => {
      switch (ordenar) {
        case "titulo":
          return a.titulo.localeCompare(b.titulo);
        case "visitas":
          return b.visitas - a.visitas;

        case "relevancia": {
          if (busqueda) {
            return (puntajes.get(b.id) || 0) - (puntajes.get(a.id) || 0);
          }
          return new Date(b.fechaCreacion) - new Date(a.fechaCreacion);
        }
        case "fechaCreacion":
        default:
          return new Date(b.fechaCreacion) - new Date(a.fechaCreacion);
      }
    });

    // Paginación
    const paginaNum = parseInt(pagina);
    const limiteNum = parseInt(limite);
    const inicio = (paginaNum - 1) * limiteNum;
    const paginados = resultados.slice(inicio, inicio + limiteNum);

    resultadosFinales = busqueda
      ? paginados.map((post) => ({
          ...post,
          _puntajes: puntajes.get(post.id) || 0,
        }))
      : paginados;

    res.json({
      posts: resultadosFinales,
      meta: {
        total: resultados.length,
        pagina: paginaNum,
        limite: limiteNum,
        paginasTotal: Math.ceil(resultados.length / limiteNum),
      },
      filtros: req.query,
    });
  } catch (error) {
    console.error("Error obteniendo posts:", error);
    res.status(500).json({
      error: "Error interno del servidor",
    });
  }
}

// Obtener post por ID
async function getPostById(req, res) {
  try {
    const { id } = req.params;
    const post = posts.find((p) => p.id === parseInt(id));

    if (!post) {
      return res.status(404).json({
        error: "Post no encontrado",
      });
    }

    // Incrementar visitas
    post.visitas += 1;

    res.json(post);
  } catch (error) {
    console.error("Error obteniendo post:", error);
    res.status(500).json({
      error: "Error interno del servidor",
    });
  }
}

module.exports = { getPosts, validarErrores, getPostById };

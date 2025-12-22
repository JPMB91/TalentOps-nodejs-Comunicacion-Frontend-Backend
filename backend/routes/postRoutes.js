// /routes/postRoutes.js
const express = require("express");
const {  query,param } = require("express-validator");
const { authenticate, authorize } = require("../middleware/auth");
const {
  getPosts,
  validarErrores, getPostById
 
} = require("../controller/postController");
const posts = require("../data/posts");

const router = express.Router();



// GET /posts - Listar posts (público)
router.get(
  "/",
  [
    query("pagina")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Página debe ser un número positivo"),
    query("limite")
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage("Límite debe estar entre 1 y 100"),
    query("ordenar")
      .optional()
      .isIn(["titulo", "visitas", "fechaCreacion", "relevancia"])
      .withMessage("Ordenamiento inválido"),
    query("fields")
      .optional()
      .custom((value) => {
        if (Array.isArray(value)) {
          return value.every((f) => ["titulo", "contenido"].includes(f));
        }
        return ["titulo", "contenido"].includes(value);
      }).withMessage( "Campos inválidos para la búsqueda"),
  ],
  validarErrores,
  getPosts
);

// GET /posts/:id - Obtener post específico (público)
router.get(
  "/:id",
  param("id").isInt().withMessage("ID debe ser un UUID válido"),
  validarErrores,
  getPostById
);

// POST /posts/:id/like - Toggle like (requiere autenticación)
router.post(
  "/:id/like",
  authenticate,  
  async (req, res) => {
    try {
      const postId = parseInt(req.params.id);
      const userId = req.user.userId; // <- Del token JWT decodificado

      const post = posts.find(p => p.id === postId);

      if (!post) {
        return res.status(404).json({
          error: "Post no encontrado",
          code: "POST_NOT_FOUND"
        });
      }

      // si ya dio like, quitar
      const likeIndex = post.likedBy.indexOf(userId);
      
      if (likeIndex > -1) {
        // quitar
        post.likedBy.splice(likeIndex, 1);
        post.likesCount--;
      } else {
        // Like
        post.likedBy.push(userId);
        post.likesCount++;
      }

      res.json({
        message: likeIndex > -1 ? "Like removido" : "Like agregado",
        post: {
          id: post.id,
          likesCount: post.likesCount,
          liked: likeIndex === -1 
        }
      });

    } catch (error) {
      console.error("Error en like:", error);
      res.status(500).json({
        error: "Error interno del servidor"
      });
    }
  }
);

module.exports= router;
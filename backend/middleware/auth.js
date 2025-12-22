const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require('dotenv').config();

const users = require("../data/users")


// Clave secreta (en producción usar variable de entorno)
const JWT_SECRET = process.env.JWT_SECRET;


// Generar token JWT
function generateToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      username: user.username,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: "24h" }
  );
}

// Verificar token JWT
function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// Middleware de autenticación
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Token de autenticación requerido",
      code: "AUTH_TOKEN_MISSING",
    });
  }

  const token = authHeader.substring(7);
  const decoded = verifyToken(token);

  if (!decoded) {
    return res.status(401).json({
      error: "Token inválido o expirado",
      code: "AUTH_TOKEN_INVALID",
    });
  }

  req.user = decoded;
  next();
}

// Middleware de autorización por roles
function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        error: "Autenticación requerida",
        code: "AUTH_REQUIRED",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: "Permisos insuficientes",
        code: "AUTH_FORBIDDEN",
      });
    }

    next();
  };
}

// Función para hashear contraseña
async function hashPassword(password) {
  return await bcrypt.hash(password, 10);
}

// Función para verificar contraseña
async function verifyPassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}

async function findUserByCredentials(username, password) {
  const user = await users.find((u) => u.username === username);

  if (!user) {
    return null;
  }

  // Verificar con bcrypt
  const isValidPassword = await verifyPassword(password, user.password);

  return isValidPassword ? user : null;
}

module.exports = {
  authenticate,
  authorize,
  generateToken,
  findUserByCredentials,
  hashPassword,
  verifyPassword,
};

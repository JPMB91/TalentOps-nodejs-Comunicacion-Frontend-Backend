const express = require('express');
const helmet = require('helmet')
const cors = require('cors');

const app = express();
const PORT = 3001;

const authRoutes = require("./routes/authRoutes")
const postRoutes =  require("./routes/postRoutes")

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(helmet()); 

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));


// Configuración CORS simple
app.use(cors({
  origin: 'http://localhost:3000', // Solo permitir este origen
  credentials: true, // Permitir cookies/autenticación
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos permitidos
  allowedHeaders: ['Content-Type', 'Authorization'] // Headers permitidos
}));

app.use("/auth", authRoutes);
app.use("/api/posts", postRoutes)

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/api/data', (req, res) => {
  res.json({ message: 'Data received', data: req.body });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
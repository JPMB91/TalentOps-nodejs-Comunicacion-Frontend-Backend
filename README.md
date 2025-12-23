# Blog App - Frontend + Backend

Aplicación de blog con sistema de autenticación JWT y funcionalidad de likes en posts.

## 🚀 Características

- Autenticación con JWT
- Listado de posts con búsqueda y filtros
- Sistema de likes en tiempo real
- Manejo de estados de carga y errores
- Interceptor de peticiones axios

## 📋 Requisitos

- Node.js >= 14
- npm o yarn

## 🛠️ Instalación

### Backend
```bash
cd backend
npm install
```

Crea un archivo `.env`:
```
JWT_SECRET=tu_clave_secreta_aqui
PORT=3001
```

### Frontend
```bash
cd frontend
npm install
```

## 🚀 Ejecución

### Lanzar ambos servidores con un comando

Desde la raíz del proyecto:
```bash
npm install
npm run dev
```

## 🌐 URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Usuarios de prueba
```
Usuario: juanLopez
Contraseña: password123

Usuario: mariaSilva  
Contraseña: maria456
```


## API Endpoints

### Autenticación
- `POST /auth/login` - Iniciar sesión

### Posts
- `GET /api/posts` - Listar posts (público)
- `GET /api/posts/:id` - Obtener post específico (público)
- `POST /api/posts/:id/like` - Toggle like (requiere auth)

##  Tecnologías

**Backend:**
- Express.js
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- cors

**Frontend:**
- React
- Axios
- CSS3

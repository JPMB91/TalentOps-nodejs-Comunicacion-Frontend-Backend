import "./App.css";
import Login from "./components/Login";
import { useEffect, useState } from "react";
import PostList from "./components/PostList";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Verificar si hay token al cargar
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setIsAuthenticated(true);
      // Opcional: verificar token con backend
    }
  }, []);

    const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <div className="App">
      {!isAuthenticated ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <>
          <header>
            <h1>Blog Posts</h1>
            <button onClick={handleLogout}>Cerrar Sesión</button>
          </header>
          <PostList />
        </>
      )}
    </div>
  );
}

export default App;
import { useState, useEffect } from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

export function App() {
  // Estado para controlar si el usuario está autenticado
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Verificar si hay un usuario guardado al cargar la app
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  // Función para manejar el login exitoso
  const handleLogin = (userData) => {
    // Guardar usuario en localStorage para persistir la sesión
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  // Función para manejar el logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  // Mostrar loading mientras se verifica la sesión
  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '1.2rem'
      }}>
        Cargando...
      </div>
    );
  }

  // Renderizar componente según el estado de autenticación
  return (
    <div>
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App
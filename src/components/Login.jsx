// Componente Login - Por implementar
import React, { useState } from 'react';
import Button from './ui/Button';
import Input from './ui/Input';
import '../styles/Login.css';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado!', { username, password });
    setError('');
    
    // Validación simple (por ahora)
    if (username === 'admin' && password === 'admin123') {
      // Login exitoso - crear objeto de usuario
      const userData = {
        id: 1,
        username: 'admin',
        role: 'admin',
        loginTime: new Date().toISOString()
      };
      
      // Llamar a la función onLogin que viene del App.jsx
      onLogin(userData);
    } else {
      setError('Credenciales incorrectas. Usa admin/admin123');
    }
  };

  return (
    <div className='lg-container-main'>
      {/* Panel izquierdo - Banner */}
      <div className='lg-banner-container'>
        {/* Imagen de fondo */}
        <img 
          src="/login-banner.png" 
          alt="Banner educativo" 
          className='lg-banner-image'
        />
      </div>

      {/* Panel derecho - Formulario */}
      <div className='lg-inputs-container'>
        <div className='lg-welcome-text-container'>
          <h2 className='lg-main-text'>Bienvenido a Cluster</h2>
          <p className='lg-extra-text'>Accede a tu panel de administración</p>
        </div>
        
        <form className='lg-login-form' onSubmit={handleSubmit}>
          <Input 
            labelContect={'Usuario'} 
            id={'username'} 
            name={'username'} 
            placeholder={'Ingresa tu usuario'}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <Input 
            labelContect={'Contraseña'} 
            id={'password'} 
            name={'password'} 
            placeholder={'Ingresa tu contraseña'}
            type={'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          {/* Mostrar error si existe */}
          {error && (
            <div style={{ 
              color: 'red', 
              fontSize: '0.9rem', 
              textAlign: 'center',
              marginBottom: '10px'
            }}>
              ❌ {error}
            </div>
          )}
          
          <Button 
            buttonContent="Iniciar Sesión"
            onClick={(e) => {
              console.log('Botón clickeado!');
              handleSubmit(e);
            }}
            type="submit"
          />
        </form>
      </div>
    </div>
  );
};

export default Login;
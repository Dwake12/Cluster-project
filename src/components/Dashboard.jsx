// Componente Dashboard - Por implementar
import React, { useState } from 'react';
import LateralBarDashboard from './layaout/LateralBarDashboard.jsx';
import HeaderDashboard from './layaout/HeaderDashboard.jsx';
import Alumnos from './Alumnos.jsx';
import '../styles/Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  // Estado para manejar la navegación
  const [currentView, setCurrentView] = useState('dashboard');

  // Función para cambiar la vista
  const handleNavigation = (view) => {
    setCurrentView(view);
  };

  // Renderizar contenido según la vista actual
  const renderMainContent = () => {
    switch (currentView) {
      case 'alumnos':
        return <Alumnos />;
      case 'secciones':
        return <div><h2>📚 Secciones</h2><p>Módulo en desarrollo...</p></div>;
      case 'mensualidades':
        return <div><h2>💰 Mensualidades</h2><p>Módulo en desarrollo...</p></div>;
      default:
        return (
          <div>
            <h1>🎓 Panel de Administración</h1>
            <p>Bienvenido, {user.username}!</p>
            <p>Aquí va el contenido principal del dashboard...</p>
          </div>
        );
    }
  };

  return (
    <div className='dashboard-container-main'>
       <LateralBarDashboard 
         user={user} 
         onLogout={onLogout} 
         onNavigation={handleNavigation}
         currentView={currentView}
       />
       
       {/* Contenido principal */}
       <div className='dashboard-content'>
         <HeaderDashboard user={user} />
         
         {/* Área de contenido principal */}
         <div className='dashboard-main-content'>
           {renderMainContent()}
         </div>
       </div>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import '../../styles/LateralBarDashboard.css';
// Importando los iconos
import dashboard from '../../assets/icons-dashboard/inicio-icon.png'
import alumnosIcon from '../../assets/icons-dashboard/alumnos-icon.png';
import seccionesIcon from '../../assets/icons-dashboard/secciones-icon.png';
import mensualidadesIcon from '../../assets/icons-dashboard/emnsualidades-icon.png';
import cerrarSesionIcon from '../../assets/icons-dashboard/cerrar-sesion-icon.png';

const LateralBarDashboard = ({ user, onLogout, onNavigation, currentView }) => {
  const handleNavigation = (view) => {
    if (onNavigation) {
      onNavigation(view);
    }
  };

  const createLateralOpionList = ({view, text, icon}) => {
    const isActive = currentView === view;
    return(
        <li className='lateral-bar-dashboard-opction'>
            <button 
              className={`lateral-bar-dashboard-link ${isActive ? 'active' : ''}`}
              onClick={() => handleNavigation(view)}
            >
              <img src={icon} alt={text} className='lateral-bar-icon' />
              {text}
            </button>
        </li> 
    )
  }
  return (
    <div className='lateral-bar-dashboard-main-container'>
      <div className='lateral-bar-dashboard-icon'>
        <span>Cluster</span>
      </div>
      <ul className='lateral-bar-dashboard-options-container'>
        {createLateralOpionList({view: 'dashboard', text:'Dashboard', icon: dashboard})}
        {createLateralOpionList({view: 'alumnos', text:'Alumnos', icon: alumnosIcon})}
        {createLateralOpionList({view: 'secciones', text:'Secciones', icon: seccionesIcon})}
        {createLateralOpionList({view: 'mensualidades', text:'Mensualidades', icon: mensualidadesIcon})}
      </ul>
      
      {/* Botón de logout */}
      <div className='lateral-bar-dashboard-on-logout-button'>
        <button onClick={onLogout} className='logout-button'>
          <img src={cerrarSesionIcon} alt="Cerrar Sesión" className='lateral-bar-icon' />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default LateralBarDashboard;
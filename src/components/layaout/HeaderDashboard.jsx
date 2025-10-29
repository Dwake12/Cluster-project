import React, { useState } from 'react';
import '../../styles/HeaderDashboard.css'
import userUnknow from '../../assets/icons-header/foto-usuario.jpg'

const HeaderDashboard = ({ user }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Buscando:', searchTerm);
        // Aquí iría la lógica de búsqueda real
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    return(
        <div className='header-main-container'>
            <div className='header-bar-search-container'>
                <form onSubmit={handleSearch} className='search-form'>
                    <div className={`search-input-container ${isSearchFocused ? 'focused' : ''}`}>
                        <input
                            type="text"
                            placeholder="Buscar estudiantes, pagos, secciones..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                            className='search-input'
                        />
                        <button type="submit" className='search-button'>
                            🔍
                        </button>
                    </div>
                </form>
            </div>

            <div className='header-user-login-container'>
                <img className='header-user-img' src={userUnknow} alt="Usuario" />
                <span>{user?.username || 'Admin'}</span>
            </div>
        </div>
    )
}

export default HeaderDashboard;
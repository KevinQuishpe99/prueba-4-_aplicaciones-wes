import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" style={{ fontSize: '20px', fontWeight: 'bold' }}>
          Sistema de Reservas
        </Link>
        
        <div style={{ float: 'right' }}>
          {user ? (
            <>
              <span style={{ marginRight: '20px' }}>
                Hola, {user.nombre} {user.apellido}
              </span>
              <Link to="/reserva">Reservar Cancha</Link>
              <Link to="/mis-reservas">Mis Reservas</Link>
              {user.rol === 'admin' && (
                <Link to="/admin">Admin</Link>
              )}
              <button 
                onClick={onLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  marginLeft: '20px'
                }}
              >
                Cerrar Sesión
              </button>
            </>
          ) : (
            <Link to="/login">Iniciar Sesión</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

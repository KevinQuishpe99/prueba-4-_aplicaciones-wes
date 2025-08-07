import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ usuario, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🏟️ Sistema de Reservas</Link>
      </div>
      <div className="nav-links">
        {usuario ? (
          <>
            <Link to="/">Inicio</Link>
            <Link to="/reserva">Reservar</Link>
            <Link to="/mis-reservas">Mis Reservas</Link>
            {usuario.rol === 'admin' && (
              <Link to="/admin">Admin</Link>
            )}
            <span className="user-info">
              Hola, {usuario.correo}
            </span>
            <button onClick={onLogout} className="logout-btn">
              Cerrar Sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/">Inicio</Link>
            <Link to="/login">Iniciar Sesión</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

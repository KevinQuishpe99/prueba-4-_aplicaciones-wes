import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Login from './components/Login.jsx';
import Home from './components/Home.jsx';
import Reserva from './components/Reserva.jsx';
import MisReservas from './components/MisReservas.jsx';
import Admin from './components/Admin.jsx';
import './App.css';

function App() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
  }, []);

  const handleLogin = (usuarioData) => {
    setUsuario(usuarioData);
    localStorage.setItem('usuario', JSON.stringify(usuarioData));
  };

  const handleLogout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
  };

  return (
    <div className="App">
      <Navbar usuario={usuario} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home usuario={usuario} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/reserva" element={usuario ? <Reserva usuario={usuario} /> : <Navigate to="/login" />} />
          <Route path="/mis-reservas" element={usuario ? <MisReservas usuario={usuario} /> : <Navigate to="/login" />} />
          <Route path="/admin" element={usuario && usuario.rol === 'admin' ? <Admin /> : <Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

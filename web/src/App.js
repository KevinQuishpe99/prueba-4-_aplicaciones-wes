import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Home from './components/Home';
import Reserva from './components/Reserva';
import Admin from './components/Admin';
import MisReservas from './components/MisReservas';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay usuario guardado en localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <div className="App">
      <Navbar user={user} onLogout={logout} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={
            user ? <Navigate to="/" /> : <Login onLogin={login} />
          } />
          <Route path="/reserva" element={
            user ? <Reserva user={user} /> : <Navigate to="/login" />
          } />
          <Route path="/mis-reservas" element={
            user ? <MisReservas user={user} /> : <Navigate to="/login" />
          } />
          <Route path="/admin" element={
            user && user.rol === 'admin' ? <Admin /> : <Navigate to="/" />
          } />
        </Routes>
      </div>
    </div>
  );
}

export default App;

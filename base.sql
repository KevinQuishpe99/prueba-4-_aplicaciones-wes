

-- Tabla de usuarios
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    correo VARCHAR(150) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL, -- texto plano para desarrollo
    rol VARCHAR(20) DEFAULT 'usuario' CHECK (rol IN ('usuario', 'admin'))
);

-- Tabla de estados
CREATE TABLE estados (
    id SERIAL PRIMARY KEY,
    estado VARCHAR(50) NOT NULL UNIQUE
);

-- Tabla de canchas
CREATE TABLE canchas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    capacidad INT NOT NULL,
    estado_id INT NOT NULL,
    FOREIGN KEY (estado_id) REFERENCES estados(id)
);

-- Tabla de reservas
CREATE TABLE reservas (
    id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL,
    cancha_id INT NOT NULL,
    fecha DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    estado_id INT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (cancha_id) REFERENCES canchas(id),
    FOREIGN KEY (estado_id) REFERENCES estados(id)
);

-- Insertar datos de ejemplo

-- Estados
INSERT INTO estados (estado) VALUES 
('disponible'),
('reservada'),
('cancelada'),
('no disponible');


-- Usuarios
INSERT INTO usuarios (correo, contrasena, rol) VALUES 
('usuario@test.com', '123456', 'usuario'),
('admin@test.com', 'admin123', 'admin'),
('juan.perez@test.com', '123456', 'usuario'),
('maria.garcia@test.com', '123456', 'usuario'),
('carlos.lopez@test.com', '123456', 'usuario');

-- Canchas
INSERT INTO canchas (nombre, capacidad, estado_id) VALUES 
('Cancha de Fútbol 1', 22, 1),
('Cancha de Fútbol 2', 22, 1),
('Cancha de Básquet 1', 10, 1),
('Cancha de Básquet 2', 10, 1),
('Cancha de Futsal 1', 10, 1),
('Cancha de Futsal 2', 10, 1),
('Cancha de Ecuavóley 1', 6, 1),
('Cancha de Tenis 1', 4, 1),
('Cancha de Vóley 1', 12, 1);

-- Reservas de ejemplo
INSERT INTO reservas (usuario_id, cancha_id, fecha, hora_inicio, hora_fin, estado_id) VALUES 
(1, 1, '2024-01-15', '14:00:00', '16:00:00', 2),
(1, 3, '2024-01-16', '09:00:00', '11:00:00', 2),
(2, 5, '2024-01-17', '16:00:00', '18:00:00', 2),
(3, 2, '2024-01-18', '10:00:00', '12:00:00', 2),
(4, 4, '2024-01-19', '15:00:00', '17:00:00', 2),
(5, 6, '2024-01-20', '08:00:00', '10:00:00', 2),
(1, 7, '2024-01-21', '13:00:00', '15:00:00', 2),
(2, 8, '2024-01-22', '11:00:00', '13:00:00', 2),
(3, 9, '2024-01-23', '14:00:00', '16:00:00', 2);



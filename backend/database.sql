CREATE DATABASE tienda_coppel;

USE tienda_coppel;

CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT NOT NULL,
    precio DECIMAL(10,2) NOT NULL
);

INSERT INTO productos (nombre, descripcion, precio) VALUES
('Heladera', 'Heladera con freezer', 250000),
('Lavarropas', 'Lavarropas automático 7kg', 180000),
('Microondas', 'Microondas digital', 90000);


CREATE TABLE contacto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
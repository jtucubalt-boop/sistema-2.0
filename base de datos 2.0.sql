CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  usuario TEXT UNIQUE NOT NULL,
  clave TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS computadoras (
  id SERIAL PRIMARY KEY,
  nombre TEXT,
  marca TEXT,
  almacenamiento INTEGER,
  ram INTEGER,
  descripcion TEXT,
  estado TEXT,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO usuarios (usuario, clave) VALUES ('admin', '1234');

INSERT INTO computadoras (nombre, marca, almacenamiento, ram, descripcion, estado)
VALUES
('Laptop A', 'Dell', 512, 16, 'Equipo de oficina', 'Disponible'),
('Laptop B', 'HP', 256, 8, 'Equipo de soporte', 'En uso');

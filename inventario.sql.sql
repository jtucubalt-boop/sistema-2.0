CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  usuario TEXT UNIQUE NOT NULL,
  clave TEXT NOT NULL
);

DROP TABLE IF EXISTS computadoras;

CREATE TABLE computadoras (
  id SERIAL PRIMARY KEY,
  nombre TEXT,
  marca TEXT,
  almacenamiento INTEGER,
  ram INTEGER,
  descripcion TEXT,
  estado TEXT,
  fecha TIMESTAMP DEFAULT NOW()
);

SELECT * FROM computadoras;
INSERT INTO usuarios (usuario, clave)
VALUES ('Juan', '2025');




const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/computadoras', async (req, res) => {
  if (!req.session.usuario) return res.status(401).send('No autorizado');
  const result = await pool.query('SELECT * FROM computadoras ORDER BY fecha DESC');
  res.json(result.rows);
});

router.post('/computadoras', async (req, res) => {
  if (!req.session.usuario) return res.status(401).send('No autorizado');
  const { nombre, marca, almacenamiento, ram, descripcion, estado } = req.body;
  try {
    await pool.query(
      'INSERT INTO computadoras (nombre, marca, almacenamiento, ram, descripcion, estado, fecha) VALUES ($1, $2, $3, $4, $5, $6, NOW())',
      [nombre, marca, almacenamiento, ram, descripcion, estado]
    );
    res.status(201).send('Computadora agregada');
  } catch (err) {
    console.error('❌ Error al guardar computadora:', err);
    res.status(500).send('Error interno');
  }
});


router.put('/computadoras/:id', async (req, res) => {
  if (!req.session.usuario) return res.status(401).send('No autorizado');
  const { nombre, marca, almacenamiento, ram, descripcion, estado } = req.body;
  await pool.query(
    'UPDATE computadoras SET nombre=$1, marca=$2, almacenamiento=$3, ram=$4, descripcion=$5, estado=$6, fecha=NOW() WHERE id=$7',
    [nombre, marca, almacenamiento, ram, descripcion, estado, req.params.id]
  );
  res.send('Computadora actualizada');
});

router.delete('/computadoras/:id', async (req, res) => {
  if (!req.session.usuario) return res.status(401).send('No autorizado');
  await pool.query('DELETE FROM computadoras WHERE id = $1', [req.params.id]);
  res.send('Computadora eliminada');
});

module.exports = router;

const express = require('express');
const router = express.Router();
const pool = require('../db');

router.post('/login', async (req, res) => {
  const { usuario, clave } = req.body;
  const result = await pool.query('SELECT * FROM usuarios WHERE usuario = $1 AND clave = $2', [usuario, clave]);
  if (result.rows.length === 0) return res.status(401).send('Credenciales inválidas');
  req.session.usuario = usuario;
  res.send('Login exitoso');
});

router.get('/usuario-logueado', (req, res) => {
  if (!req.session.usuario) return res.status(401).send('No autorizado');
  res.send(req.session.usuario);
});

router.post('/logout', (req, res) => {
  req.session.destroy();
  res.send('Sesión cerrada');
});

module.exports = router;
router.get('/usuario-logueado', (req, res) => {
  if (req.session.usuario) {
    res.send(req.session.usuario);
  } else {
    res.status(401).send('No autorizado');
  }
});

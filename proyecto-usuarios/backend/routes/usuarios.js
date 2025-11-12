const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET todos los usuarios
router.get('/', (req, res) => {
  db.query('SELECT * FROM usuarios ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error al obtener usuarios' });
    res.json(results);
  });
});

// GET usuario por ID
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM usuarios WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error interno' });
    if (results.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(results[0]);
  });
});

// POST crear usuario
router.post('/', (req, res) => {
  const { nombre, email, telefono, rol, nivel_acceso, password } = req.body;
  const query = 'INSERT INTO usuarios (nombre, email, telefono, rol, nivel_acceso, password) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(query, [nombre, email, telefono, rol, nivel_acceso, password], (err, result) => {
    if (err) return res.status(500).json({ error: 'No se pudo crear el usuario' });
    res.json({ success: true, id: result.insertId });
  });
});

// POST login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM usuarios WHERE email = ?', [email], (err, results) => {
    if (results.length === 0) return res.status(401).json({ success: false });
    const usuario = results[0];
    if (usuario.password === password) {
      return res.json({ success: true });
    } else {
      return res.status(401).json({ success: false });
    }
  });
});

module.exports = router;
const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

app.use(session({
  secret: 'clave-secreta',
  resave: false,
  saveUninitialized: false
}));

// Rutas
const authRoutes = require('./routes/auth');
const inventarioRoutes = require('./routes/inventario');
const pdfRoutes = require('./routes/pdf');
const puppeteerPdfRoutes = require('./routes/puppeteer-pdf');
const pdfmakeRoutes = require('./routes/pdfmake-export');

app.use(authRoutes);
app.use(inventarioRoutes);
app.use(pdfRoutes);
app.use(puppeteerPdfRoutes);
app.use(pdfmakeRoutes);

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});

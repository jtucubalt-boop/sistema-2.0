const express = require('express');
const PDFDocument = require('pdfkit');
const path = require('path');
const router = express.Router();

function limpiarTexto(texto) {
  return texto.normalize('NFKD').replace(/[^\x00-\x7F]/g, '');
}

router.get('/exportar-pdf', (req, res) => {
  const doc = new PDFDocument();
  const fuentePath = path.join(__dirname, '../fonts/Roboto-Regular.ttf');
  doc.registerFont('Roboto', fuentePath);

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=inventario.pdf');
  doc.pipe(res);

  doc.font('Roboto').fontSize(18).text('Inventario de Computadoras', { align: 'center' });
  doc.moveDown();

  const computadoras = [
    // tus datos aquí
    // Ejemplo:
    // {
    //   nombre: 'Leonel',
    //   marca: 'HP',
    //   almacenamiento: 512,
    //   ram: 8,
    //   ubicacion: 'Lab 2',
    //   estado: 'Disponible',
    //   fecha: '29/05/2023'
    // }
  ];

  computadoras.forEach(comp => {
    const linea = `${comp.nombre} | ${comp.marca} | ${comp.almacenamiento} GB | ${comp.ram} GB | ${comp.ubicacion} | ${comp.estado} | ${comp.fecha}`;
    doc.font('Roboto').fontSize(12).text(limpiarTexto(linea));
  });

  doc.end();
});

module.exports = router;

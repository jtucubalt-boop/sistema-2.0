const express = require('express');
const puppeteer = require('puppeteer');
const path = require('path');
const router = express.Router();

router.get('/exportar-pdf', async (req, res) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Carga tu HTML directamente
  await page.setContent(`
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: 'Arial', sans-serif; }
        </style>
      </head>
      <body>
        <h1>Inventario de Computadoras</h1>
        <p>juan pablo | dell | 16 GB | laptop del lab 1 | En uso | 29/05/2023</p>
        <p>leonel | hp | 8 GB | computadora del lab 2 | Disponible | 29/05/2023</p>
      </body>
    </html>
  `);

  const pdfBuffer = await page.pdf({ format: 'A4' }); // ✅ esta línea es clave
  await browser.close();

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=inventario.pdf');
  res.send(pdfBuffer);
});

module.exports = router;


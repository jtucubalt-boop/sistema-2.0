const express = require('express');
const puppeteer = require('puppeteer');
const path = require('path');
const router = express.Router();

router.get('/exportar-pdf', async (req, res) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const fuentePath = `file://${path.join(__dirname, '../fonts/NotoSans-Regular.ttf')}`;

  await page.setContent(`
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          @font-face {
            font-family: 'NotoSans';
            src: url('${fuentePath}') format('truetype');
          }
          body {
            font-family: 'NotoSans', sans-serif;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <h1>Inventario</h1>
        <p>Texto limpio: Leonel, reparacion, nandú, util, accion</p>
      </body>
    </html>
  `);

  const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });

  await browser.close();

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=inventario.pdf');
  res.send(pdfBuffer);
});

module.exports = router;

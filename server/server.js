const express = require('express');
const cors = require('cors');
const multer = require('multer');
const XLSX = require('xlsx');
const fs = require('fs');
const csv = require('csv-parser');
const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());

const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
  const filePath = req.file.path;
  const ext = req.file.originalname.split('.').pop();

  let urls = [];

  try {
    // Excel
    if (ext === 'xlsx' || ext === 'xls') {
      const workbook = XLSX.readFile(filePath);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet);

      urls = data.map((row) => row.URL || row.url || Object.values(row)[1]);
      urls = urls.filter(Boolean);

      fs.unlinkSync(filePath);
      return res.json({ urls });
    }

    // CSV
    if (ext === 'csv') {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (row) => {
          urls.push(row.URL || row.url || Object.values(row)[1]);
        })
        .on('end', () => {
          fs.unlinkSync(filePath);
          res.json({ urls: urls.filter(Boolean) });
        });
    }
  } catch (err) {
    res.status(500).json({ error: 'Parsing failed' });
  }
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));

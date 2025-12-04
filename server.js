
const express = require('express');
const multer = require('multer');
const { processPdf } = require('./agent');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.post('/summarize', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  try {
    const { summary, exercises } = await processPdf(req.file.buffer);
    res.json({ summary, exercises });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error processing PDF.');
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

const express = require('express');
const app = express();
const fs = require('fs');
const cors = require('cors');
const upload = require('./src/utils/multer.js');
const cloudinary = require('./src/utils/cloudinaryConfig.js');
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello');
});

app.post('/upload', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json('No file found!');
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'uploads',
    });
    fs.unlinkSync(req.file.path);
    res
      .status(201)
      .json({ message: 'File uploaded', imageUrl: result.secure_url });
  } catch (error) {
    if (error) {
      res.status(500).json({ error: 'Upload failed!', error });
    }
  }
});

app.listen(port, () => {
  console.log(`Server is running ---> http://localhost:${port}`);
});

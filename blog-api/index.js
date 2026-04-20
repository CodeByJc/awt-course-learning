const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const port = process.env.PORT;
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');

const URL = process.env.MONGO_URI;
mongoose.connect(URL);
const db = mongoose.connection;
db.on('error', (error) => console.error(error));
db.once('open', () => console.log('Connected to Database'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/a', (req, res) => {
  res.send('Hello World!!!!');
});

app.use('/auth', authRoutes);

// Basic error handler to catch forwarded errors
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ status: 'error', message: err.message });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
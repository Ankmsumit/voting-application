require('dotenv').config();
const express = require('express');
const PORT = process.env.PORT || 3000;
const app = express()
const db = require('./db');
const bodyParser = require('body-parser');
app.use(bodyParser.json());

const userRoutes = require('./routes/userRoutes');
app.use('/user', userRoutes);




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
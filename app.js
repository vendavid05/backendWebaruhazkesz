// app.js
const express = require('express');
const cors = require('cors');
const termekRoutes = require('./termekRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Itt kötjük be a route-okat
app.use('/api', termekRoutes);

app.listen(3000, () => {
  console.log('A szerver fut a http://localhost:3000 címen');
});
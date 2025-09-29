const express = require('express');
const bodyParser = require('body-parser');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Student routes
app.use('/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Student API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

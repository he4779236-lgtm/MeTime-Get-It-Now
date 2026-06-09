const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// 🔹 Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// 🔹 Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/properties', require('./routes/properties'));
app.use('/api/messages', require('./routes/messages'));

// 🔹 Test route
app.get('/', (req, res) => {
  res.send('API شغال 🔥');
});

// 🔹 Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected ✅'))
  .catch(err => console.log(err));

// 🔹 Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
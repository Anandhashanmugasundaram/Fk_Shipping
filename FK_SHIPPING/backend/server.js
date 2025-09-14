const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const quoteRoutes = require('./routes/quoteRoutes.js');
const contactRoutes = require('./routes/contactRoutes.js');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Health / test endpoint
app.get('/api/data', (req, res) => {
  res.json({ message: 'Connected to backend successfully!' });
});

// Quote routes
app.use('/api/quotes', quoteRoutes);
app.use('/api/contact', contactRoutes);
// Global error fallback (optional)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));

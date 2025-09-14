const MainQuote = require('../models/mainQuoteModel.js'); // ensure this is correct

exports.createMainQuote = async (req, res) => {
  try {
    const mainQuote = await MainQuote.create(req.body);
    res.status(201).json({ quoteId: mainQuote._id, message: 'Quote created' });
  } catch (err) {
    console.error('Error creating main quote:', err);
    res.status(400).json({ message: 'Error creating main quote', error: err });
  }
};


// Create a new main quote
exports.createMainQuote = async (req, res) => {
  try {
    const newQuote = new MainQuote(req.body);
    const savedQuote = await newQuote.save();
    res.status(201).json(savedQuote);
  } catch (error) {
    console.error('Error creating main quote:', error);
    res.status(400).json({ message: 'Error creating main quote', error });
  }
};

// Get all main quotes
exports.listMainQuotes = async (req, res) => {
  try {
    const quotes = await MainQuote.find().sort({ submittedAt: -1 });
    res.json(quotes);
  } catch (error) {
    console.error('Error fetching main quotes:', error);
    res.status(500).json({ message: 'Error fetching main quotes', error });
  }
};

// Get a specific main quote by ID
exports.getMainQuoteById = async (req, res) => {
  try {
    const quote = await MainQuote.findById(req.params.id);
    if (!quote) {
      return res.status(404).json({ message: 'Main quote not found' });
    }
    res.json(quote);
  } catch (error) {
    console.error('Error fetching main quote:', error);
    res.status(500).json({ message: 'Error fetching main quote', error });
  }
};

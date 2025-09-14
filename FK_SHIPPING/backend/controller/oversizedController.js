const OversizedQuote = require('../models/oversizedQuoteModel.js');

// Create oversized quote
exports.createOversizedQuote = async (req, res) => {
  try {
    console.log("Received oversized quote payload:", req.body);

    const newQuote = new OversizedQuote(req.body);
    const savedQuote = await newQuote.save();

    console.log("Oversized quote created successfully with ID:", savedQuote._id);
    res.status(201).json(savedQuote);
  } catch (error) {
    console.error("Error creating oversized quote:", error.message, "\nStack:", error.stack);
    res.status(400).json({ message: 'Error creating oversized quote', error });
  }
};

// List all oversized quotes
exports.listOversizedQuotes = async (req, res) => {
  try {
    console.log("Fetching all oversized quotes...");
    const quotes = await OversizedQuote.find().sort({ createdAt: -1 });

    console.log(`Found ${quotes.length} oversized quotes`);
    res.json(quotes);
  } catch (error) {
    console.error("Error fetching oversized quotes:", error.message, "\nStack:", error.stack);
    res.status(500).json({ message: 'Error fetching oversized quotes', error });
  }
};

// Get oversized quote by ID
exports.getOversizedQuoteById = async (req, res) => {
  try {
    console.log("Fetching oversized quote with ID:", req.params.id);
    const quote = await OversizedQuote.findById(req.params.id);

    if (!quote) {
      console.warn("Oversized quote not found for ID:", req.params.id);
      return res.status(404).json({ message: 'Oversized quote not found' });
    }

    console.log("Oversized quote found:", quote._id);
    res.json(quote);
  } catch (error) {
    console.error("Error fetching oversized quote:", error.message, "\nStack:", error.stack);
    res.status(500).json({ message: 'Error fetching oversized quote', error });
  }
};

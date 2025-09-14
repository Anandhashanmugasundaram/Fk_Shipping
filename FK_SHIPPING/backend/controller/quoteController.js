const Quote = require('../models/quoteModel.js');

/**
 * Validate payload; returns array of error messages.
 */
function validateQuotePayload(body) {
  const errors = [];
  if (!body.route || !Array.isArray(body.route) || body.route.length === 0)
    errors.push('Route is required and must be a non-empty array.');

  if (!body.containers || !Array.isArray(body.containers) || body.containers.length === 0)
    errors.push('At least one container is required.');

  if (!body.commodity || typeof body.commodity !== 'object')
    errors.push('Commodity information is required.');

  if (body.commodity) {
    if (!body.commodity.type) errors.push('Commodity type is required.');
    if (body.commodity.dangerousCargo) {
      if (!body.commodity.imoClassification) errors.push('IMO classification required for dangerous cargo.');
      if (!body.commodity.unNumber) errors.push('UN number required for dangerous cargo.');
    }
  }

  return errors;
}

exports.createQuote = async (req, res) => {
  console.log('Incoming quote payload:', JSON.stringify(req.body, null, 2));
  const errors = validateQuotePayload(req.body);
  if (errors.length) return res.status(400).json({ errors });

  try {
    const quote = new Quote({
      route: req.body.route,
      containers: req.body.containers,
      commodity: req.body.commodity,
      metadata: {
        ip: req.ip,
        userAgent: req.get('User-Agent')
      }
    });

    await quote.save();
    console.log('Saved quote id:', quote._id);
    return res.status(201).json({ message: 'Quote submitted', quoteId: quote._id });
  } catch (err) {
    console.error('Error creating quote:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.listQuotes = async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ submittedAt: -1 }).limit(100);
    return res.json(quotes);
  } catch (err) {
    console.error('Error fetching quotes:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.getQuoteById = async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);
    if (!quote) return res.status(404).json({ error: 'Quote not found' });
    return res.json(quote);
  } catch (err) {
    console.error('Error fetching quote:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};


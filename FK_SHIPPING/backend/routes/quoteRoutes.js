const express = require('express');
const router = express.Router();
const quoteController = require('../controller/quoteController.js');
const mainQuoteController = require('../controller/mainQuoteController.js');
const oversizedQuoteController = require('../controller/oversizedController.js')

// For index.html
router.post('/', quoteController.createQuote);
router.get('/', quoteController.listQuotes);
router.get('/:id', quoteController.getQuoteById);

// For quote.html
router.post('/main', mainQuoteController.createMainQuote);
router.get('/main', mainQuoteController.listMainQuotes);
router.get('/main/:id', mainQuoteController.getMainQuoteById);

// For oversized quote.html
router.post('/oversized', oversizedQuoteController.createOversizedQuote);
router.get('/oversized', oversizedQuoteController.listOversizedQuotes);
router.get('/oversized/:id', oversizedQuoteController.getOversizedQuoteById);
module.exports = router;

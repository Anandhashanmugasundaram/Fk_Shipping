const mongoose = require('mongoose');

const ContainerSubSchema = new mongoose.Schema({
  type: String,
  quantity: Number,
  weight: Number,
  isSOC: Boolean
});

const CommoditySubSchema = new mongoose.Schema({
  type: String,
  isDangerous: Boolean,
  imoClass: String,
  unNumber: String
});

const mainQuoteSchema = new mongoose.Schema({
  route: [{
    city: String,
    transportType: String
  }],
  container: [ContainerSubSchema],    // use sub-schema
  commodity: CommoditySubSchema,      // use sub-schema
  date: {
    effectiveDate: Date,
    expiryDate: Date
  },
  company: {
    name: String,
    email: String,
    location: String
  }
}, { timestamps: true });


module.exports = mongoose.model('MainQuote', mainQuoteSchema);

const mongoose = require('mongoose');

const RouteSubSchema = new mongoose.Schema({
  from: {
    city: { type: String, required: true },
    countryRegion: { type: String, required: false },
    transportType: {
      type: String,
      enum: ['Merchant Haulage (CY)', 'Carrier Haulage (SD)'],
      required: false
    }
  },
  to: {
    city: { type: String, required: true },
    countryRegion: { type: String, required: false },
    transportType: {
      type: String,
      enum: ['Merchant Haulage (CY)', 'Carrier Haulage (SD)'],
      required: false
    }
  }
});

const ContainerSchema = new mongoose.Schema({
  type: { type: String, required: true },
  quantity: { type: Number, min: 0, required: true },
  weightKg: { type: Number, min: 0, required: true },
  shipperOwnContainer: { type: Boolean, default: false }
});

const CommoditySchema = new mongoose.Schema({
  type: { type: String, required: true },
  dangerousCargo: { type: Boolean, default: false },
  imoClassification: { type: String },
  unNumber: { type: String }
});

const QuoteSchema = new mongoose.Schema({
  route: { type: [RouteSubSchema], required: true },
  containers: { type: [ContainerSchema], required: true },
  commodity: { type: CommoditySchema, required: true },
  submittedAt: { type: Date, default: Date.now },
  metadata: {
    ip: String,
    userAgent: String
  }
});

module.exports = mongoose.model('Quote', QuoteSchema);

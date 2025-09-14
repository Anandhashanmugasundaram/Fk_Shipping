const mongoose = require('mongoose');

const RouteSchema = new mongoose.Schema({
  fromCity: String,
  fromTransportType: { type: String, enum: ['Merchant Haulage (CY)', 'Carrier Haulage (SD)'] },
  toCity: String,
  toTransportType: { type: String, enum: ['Merchant Haulage (CY)', 'Carrier Haulage (SD)'] }
});

const ContainerSchema = new mongoose.Schema({
  containerType: String,
  containerQuantity: Number,
  weightKg: Number,
  cargoLengthCm: Number,
  cargoWidthCm: Number,
  cargoHeightCm: Number,
  isSOC: Boolean
});

const IMOClassSchema = new mongoose.Schema({
  imoClass: String,
  unNumber: String
});

const CommoditySchema = new mongoose.Schema({
  commodityType: String,
  isDangerous: Boolean,
  imoClasses: [IMOClassSchema] // multiple IMO/UN if dangerous
});

const OversizedQuoteSchema = new mongoose.Schema({
  route: [RouteSchema],          // multiple From/To routes
  containers: [ContainerSchema], // multiple containers
  commodities: [CommoditySchema],// multiple commodities
  additionalInfo: String,        // text area
  files: [String],               // store file URLs or file names
  company: {
    name: String,
    email: String,
    location: String
  }
}, { timestamps: true });

module.exports = mongoose.model('OversizedQuote', OversizedQuoteSchema);

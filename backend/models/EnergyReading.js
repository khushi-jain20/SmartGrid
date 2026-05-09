const mongoose = require('mongoose');

const EnergyReadingSchema = new mongoose.Schema({
  deviceId: { type: String, required: true },
  voltage: { type: Number, required: true },
  current: { type: Number, required: true },
  power: { type: Number, required: true },
  isFault: { type: Boolean, default: false },
  deviceStatus: { type: String, default: 'online' },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('EnergyReading', EnergyReadingSchema);

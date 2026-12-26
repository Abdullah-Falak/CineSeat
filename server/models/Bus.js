const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  busNumber: {
    type: String,
    required: true,
    unique: true,
  },
  operator: String,
  type: {
    type: String,
    enum: ['AC', 'Non-AC'],
    default: 'Non-AC',
  },
  from: { type: String, required: true },
  to: { type: String, required: true },
  departureTime: String,
  arrivalTime: String,
  basePrice: { type: Number, required: true },
  availableSeats: { type: Number, default: 40 },
  totalSeats: { type: Number, default: 40 },
});

module.exports = mongoose.model('Bus', busSchema);

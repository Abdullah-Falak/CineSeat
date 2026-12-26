const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: String,
  genre: [String],
  image: String,
  duration: Number, // in minutes
  rating: Number,
  releaseDate: Date,
  status: {
    type: String,
    enum: ['Now Showing', 'Coming Soon'],
    default: 'Now Showing',
  },
  prices: {
    silver: { type: Number, default: 500 },
    gold: { type: Number, default: 800 },
    platinum: { type: Number, default: 1200 },
  },
  showtimes: [String], // e.g., ["10:00 AM", "01:30 PM", "07:00 PM"]
});

module.exports = mongoose.model('Movie', movieSchema);

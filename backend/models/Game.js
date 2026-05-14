const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Efootball', 'PUBG', 'Ludo', 'Other'],
  },
  description: String,
  game_type: {
    type: String,
    required: true,
    enum: ['Account', 'Item', 'Currency', 'Other'],
  },
  account_rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  images: [String], // Array of image URLs
  seller_contact: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Game', GameSchema);

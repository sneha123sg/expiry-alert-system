const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  expiryDate: {
    type: Date,
    required: true,
  },

  reminderDateTime: {
    type: Date,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  // Each product belongs to one user
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  notified: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Item", itemSchema);
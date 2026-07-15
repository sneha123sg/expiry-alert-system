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
  },
  email: {
    type: String,
  },
  notified: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Item", itemSchema);
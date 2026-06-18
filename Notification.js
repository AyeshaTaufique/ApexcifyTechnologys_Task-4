const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  time: { type: String, required: true },
  read: { type: Boolean, default: false },
  type: { type: String, enum: ['info', 'alert', 'success'], required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional
});

module.exports = mongoose.model('Notification', notificationSchema);
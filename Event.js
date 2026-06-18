const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  type: { type: String, enum: ['exam', 'holiday', 'meeting', 'sports', 'cultural'], required: true },
  audience: { type: String, enum: ['all', 'teachers', 'students', 'parents'], required: true },
});

module.exports = mongoose.model('Event', eventSchema);
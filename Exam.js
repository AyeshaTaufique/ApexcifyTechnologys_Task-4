const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  text: { type: String, required: true },
  options: { type: [String], required: true },
  correctOptionIndex: { type: Number, required: true },
});

const examSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  dueDate: { type: String, required: true },
  status: { type: String, enum: ['pending', 'submitted', 'expired'], default: 'pending' },
  questions: { type: [questionSchema], default: [] },
  score: { type: Number }, // for submitted exams
});

module.exports = mongoose.model('Exam', examSchema);
const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  status: { type: String, enum: ['present', 'absent', 'late'], required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
});

module.exports = mongoose.model('Attendance', attendanceSchema);
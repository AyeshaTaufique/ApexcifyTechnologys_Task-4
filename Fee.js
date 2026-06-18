const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  grade: { type: String, required: true },
  amount: { type: Number, required: true },
  dueDate: { type: String, required: true },
  status: { type: String, enum: ['paid', 'unpaid', 'overdue'], default: 'unpaid' },
  paymentDate: { type: String },
  category: { type: String, required: true },
});

module.exports = mongoose.model('Fee', feeSchema);
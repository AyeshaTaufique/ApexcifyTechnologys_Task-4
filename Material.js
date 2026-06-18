const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  grade: { type: String, required: true },
  teacherName: { type: String, required: true },
  fileSize: { type: String, required: true },
  fileType: { type: String, enum: ['pdf', 'docx', 'pptx', 'xlsx', 'zip'], required: true },
  downloadCount: { type: Number, default: 0 },
  uploadDate: { type: String, required: true },
});

module.exports = mongoose.model('Material', materialSchema);
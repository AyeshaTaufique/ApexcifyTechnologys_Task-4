const Exam = require('../models/Exam');

exports.getAll = async (req, res) => {
  try {
    const exams = await Exam.find();
    res.json(exams);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.submitExam = async (req, res) => {
  try {
    const { examId } = req.params;
    const { answers } = req.body; // object { questionId: selectedOptionIndex }
    const exam = await Exam.findById(examId);
    if (!exam) return res.status(404).json({ message: 'Exam not found' });
    if (exam.status === 'submitted') return res.status(400).json({ message: 'Exam already submitted' });
    
    let score = 0;
    exam.questions.forEach(q => {
      if (answers[q.id] !== undefined && answers[q.id] === q.correctOptionIndex) {
        score++;
      }
    });
    const percentage = Math.round((score / exam.questions.length) * 100);
    exam.status = 'submitted';
    exam.score = percentage;
    await exam.save();
    res.json({ score: percentage });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
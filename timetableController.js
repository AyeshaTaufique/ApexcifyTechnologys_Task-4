const Timetable = require('../models/Timetable');

exports.getByClass = async (req, res) => {
  try {
    const { className } = req.params;
    const slots = await Timetable.find({ className });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
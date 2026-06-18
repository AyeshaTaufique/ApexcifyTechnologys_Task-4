const Attendance = require('../models/Attendance');

exports.getAll = async (req, res) => {
  try {
    const records = await Attendance.find();
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { records } = req.body;
    // For simplicity, replace all records with the new set.
    await Attendance.deleteMany({});
    const newRecords = await Attendance.insertMany(records);
    res.json(newRecords);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
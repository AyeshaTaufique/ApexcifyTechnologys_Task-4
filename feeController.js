const Fee = require('../models/Fee');

exports.getAll = async (req, res) => {
  try {
    const fees = await Fee.find();
    res.json(fees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const fee = await Fee.findByIdAndUpdate(
      id,
      { status, paymentDate: status === 'paid' ? new Date().toISOString().slice(0,10) : undefined },
      { new: true }
    );
    if (!fee) return res.status(404).json({ message: 'Fee not found' });
    res.json(fee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const newFee = new Fee(req.body);
    await newFee.save();
    res.status(201).json(newFee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
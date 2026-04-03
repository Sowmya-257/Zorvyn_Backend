const Transaction = require("../models/Transaction");

// CREATE
exports.createTransaction = async (req, res) => {
  try {
    const { amount, type, category, notes } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ msg: "Invalid amount" });
    }

    const txn = await Transaction.create({
      amount,
      type,
      category,
      notes,
      createdBy: req.user.id,
    });

    res.status(201).json(txn);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// GET (with filter)
exports.getTransactions = async (req, res) => {
  try {
    const { type, category, page = 1, limit = 5 } = req.query;

    let filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;

    const skip = (page - 1) * limit;

    const txns = await Transaction.find(filter)
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Transaction.countDocuments(filter);

    res.json({
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data: txns,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// UPDATE
exports.updateTransaction = async (req, res) => {
  try {
    const txn = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(txn);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// DELETE
exports.deleteTransaction = async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};



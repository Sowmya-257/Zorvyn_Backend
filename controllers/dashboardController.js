const Transaction = require("../models/Transaction");

exports.getSummary = async (req, res) => {
  try {
    const txns = await Transaction.find();

    const totalIncome = txns
      .filter(t => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = txns
      .filter(t => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const categoryTotals = {};

    txns.forEach(t => {
      if (!categoryTotals[t.category]) {
        categoryTotals[t.category] = 0;
      }
      categoryTotals[t.category] += t.amount;
    });

    res.json({
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      categoryTotals,
      totalTransactions: txns.length
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
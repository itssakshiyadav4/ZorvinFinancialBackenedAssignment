const recordService = require('../services/recordService');
const { authorizeRoles } = require('../middleware/auth');

// Dashboard Controller
// Provides analytics APIs for financial summaries, category totals, monthly trends

const getSummary = [
  authorizeRoles('ADMIN', 'ANALYST', 'VIEWER'),
  async (req, res) => {
    try {
      const summary = await recordService.getDashboardSummary();
      res.json(summary);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch summary' });
    }
  }
];

const getCategoryTotals = [
  authorizeRoles('ADMIN', 'ANALYST', 'VIEWER'),
  async (req, res) => {
    try {
      const categories = await recordService.getCategoryTotals();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch category totals' });
    }
  }
];

const getMonthlyTotals = [
  authorizeRoles('ADMIN', 'ANALYST', 'VIEWER'),
  async (req, res) => {
    try {
      const monthly = await recordService.getMonthlyTotals();
      res.json(monthly);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch monthly totals' });
    }
  }
];

const getRecentTransactions = [
  authorizeRoles('ADMIN', 'ANALYST', 'VIEWER'),
  async (req, res) => {
    try {
      const transactions = await recordService.getRecentTransactions();
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch recent transactions' });
    }
  }
];

module.exports = { getSummary, getCategoryTotals, getMonthlyTotals, getRecentTransactions };
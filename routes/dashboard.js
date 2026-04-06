const express = require('express');
const { getSummary, getCategoryTotals, getMonthlyTotals, getRecentTransactions } = require('../controllers/dashboardController');

const router = express.Router();

/**
 * @swagger
 * /api/dashboard/summary:
 *   get:
 *     summary: Get financial summary (All roles)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Financial summary
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalIncome:
 *                   type: number
 *                 totalExpense:
 *                   type: number
 *                 netBalance:
 *                   type: number
 */

/**
 * @swagger
 * /api/dashboard/category-totals:
 *   get:
 *     summary: Get category-wise totals (All roles)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Category totals
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               additionalProperties:
 *                 type: object
 *                 properties:
 *                   income:
 *                     type: number
 *                   expense:
 *                     type: number
 */

/**
 * @swagger
 * /api/dashboard/monthly-totals:
 *   get:
 *     summary: Get monthly totals (All roles)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly totals
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               additionalProperties:
 *                 type: object
 *                 properties:
 *                   income:
 *                     type: number
 *                   expense:
 *                     type: number
 */

/**
 * @swagger
 * /api/dashboard/recent:
 *   get:
 *     summary: Get recent transactions (All roles)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recent transactions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FinancialRecord'
 */
router.get('/summary', getSummary);
router.get('/category-totals', getCategoryTotals);
router.get('/monthly-totals', getMonthlyTotals);
router.get('/recent', getRecentTransactions);

module.exports = router;
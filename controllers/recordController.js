const { body, param, query, validationResult } = require('express-validator');
const recordService = require('../services/recordService');
const { authorizeRoles } = require('../middleware/auth');

const getRecords = [
  authorizeRoles('ADMIN', 'ANALYST'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('type').optional().isIn(['INCOME', 'EXPENSE']).withMessage('Invalid type'),
  query('category').optional().notEmpty().withMessage('Category cannot be empty'),
  query('startDate').optional().isISO8601().withMessage('Invalid start date'),
  query('endDate').optional().isISO8601().withMessage('Invalid end date'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { page = 1, limit = 10, type, category, startDate, endDate } = req.query;
      const result = await recordService.getRecords(
        { type, category, startDate, endDate },
        parseInt(page),
        parseInt(limit)
      );
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch records' });
    }
  }
];

const getRecord = [
  authorizeRoles('ADMIN', 'ANALYST'),
  param('id').isInt().withMessage('Invalid record ID'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const record = await recordService.getRecordById(req.params.id);
      if (!record) {
        return res.status(404).json({ error: 'Record not found' });
      }
      res.json(record);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch record' });
    }
  }
];

const createRecord = [
  authorizeRoles('ADMIN'),
  body('amount').isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
  body('type').isIn(['INCOME', 'EXPENSE']).withMessage('Invalid type'),
  body('category').notEmpty().withMessage('Category is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('notes').optional().isString().withMessage('Notes must be a string'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const record = await recordService.createRecord(req.body, req.user.id);
      res.status(201).json(record);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create record' });
    }
  }
];

const updateRecord = [
  authorizeRoles('ADMIN'),
  param('id').isInt().withMessage('Invalid record ID'),
  body('amount').optional().isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
  body('type').optional().isIn(['INCOME', 'EXPENSE']).withMessage('Invalid type'),
  body('category').optional().notEmpty().withMessage('Category cannot be empty'),
  body('date').optional().isISO8601().withMessage('Valid date is required'),
  body('notes').optional().isString().withMessage('Notes must be a string'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const record = await recordService.updateRecord(req.params.id, req.body);
      res.json(record);
    } catch (error) {
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Record not found' });
      }
      res.status(500).json({ error: 'Failed to update record' });
    }
  }
];

const deleteRecord = [
  authorizeRoles('ADMIN'),
  param('id').isInt().withMessage('Invalid record ID'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      await recordService.deleteRecord(req.params.id);
      res.status(204).send();
    } catch (error) {
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Record not found' });
      }
      res.status(500).json({ error: 'Failed to delete record' });
    }
  }
];

module.exports = { getRecords, getRecord, createRecord, updateRecord, deleteRecord };
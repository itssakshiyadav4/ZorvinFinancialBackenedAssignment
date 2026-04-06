const prisma = require('../config/database');

// Financial Records Service
// Implements CRUD operations, filtering, pagination, and soft delete functionality

const createRecord = async (recordData, userId) => {
  return prisma.financialRecord.create({
    data: {
      ...recordData,
      date: new Date(recordData.date),
      createdBy: userId,
    },
  });
};

const getRecords = async (filters = {}, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const where = { deletedAt: null };

  if (filters.type) where.type = filters.type;
  if (filters.category) where.category = filters.category;
  if (filters.startDate && filters.endDate) {
    where.date = {
      gte: new Date(filters.startDate),
      lte: new Date(filters.endDate),
    };
  }

  const [records, total] = await Promise.all([
    prisma.financialRecord.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { name: true, email: true },
        },
      },
    }),
    prisma.financialRecord.count({ where }),
  ]);

  return {
    records,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const getRecordById = async (id) => {
  return prisma.financialRecord.findUnique({
    where: { id: parseInt(id) },
    include: {
      user: {
        select: { name: true, email: true },
      },
    },
  });
};

const updateRecord = async (id, recordData) => {
  const data = { ...recordData };
  if (data.date) {
    data.date = new Date(data.date);
  }
  return prisma.financialRecord.update({
    where: { id: parseInt(id) },
    data,
  });
};

const deleteRecord = async (id) => {
  return prisma.financialRecord.update({
    where: { id: parseInt(id) },
    data: { deletedAt: new Date() },
  });
};

const getDashboardSummary = async () => {
  const [income, expense] = await Promise.all([
    prisma.financialRecord.aggregate({
      where: { type: 'INCOME', deletedAt: null },
      _sum: { amount: true },
    }),
    prisma.financialRecord.aggregate({
      where: { type: 'EXPENSE', deletedAt: null },
      _sum: { amount: true },
    }),
  ]);

  const totalIncome = income._sum.amount || 0;
  const totalExpense = expense._sum.amount || 0;
  const netBalance = totalIncome - totalExpense;

  return {
    totalIncome,
    totalExpense,
    netBalance,
  };
};

const getCategoryTotals = async () => {
  const categories = await prisma.financialRecord.groupBy({
    by: ['category', 'type'],
    where: { deletedAt: null },
    _sum: { amount: true },
  });

  const result = {};
  categories.forEach(cat => {
    if (!result[cat.category]) result[cat.category] = { income: 0, expense: 0 };
    result[cat.category][cat.type.toLowerCase()] = cat._sum.amount;
  });

  return result;
};

const getMonthlyTotals = async () => {
  const records = await prisma.financialRecord.findMany({
    where: { deletedAt: null },
    select: {
      amount: true,
      type: true,
      date: true,
    },
  });

  const monthly = {};
  records.forEach(record => {
    const month = record.date.toISOString().slice(0, 7); // YYYY-MM
    if (!monthly[month]) monthly[month] = { income: 0, expense: 0 };
    monthly[month][record.type.toLowerCase()] += record.amount;
  });

  return monthly;
};

const getRecentTransactions = async (limit = 5) => {
  return prisma.financialRecord.findMany({
    where: { deletedAt: null },
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: { name: true },
      },
    },
  });
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  getDashboardSummary,
  getCategoryTotals,
  getMonthlyTotals,
  getRecentTransactions,
};
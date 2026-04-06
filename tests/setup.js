const { PrismaClient } = require('@prisma/client');
const { hashPassword } = require('../utils/auth');

const prisma = new PrismaClient();

const setupTestData = async () => {
  // Create test users
  const adminPassword = await hashPassword('admin123');
  const analystPassword = await hashPassword('analyst123');
  const viewerPassword = await hashPassword('viewer123');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      name: 'Test Admin',
      email: 'admin@test.com',
      password: adminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  });

  const analyst = await prisma.user.upsert({
    where: { email: 'analyst@test.com' },
    update: {},
    create: {
      name: 'Test Analyst',
      email: 'analyst@test.com',
      password: analystPassword,
      role: 'ANALYST',
      status: 'ACTIVE',
    },
  });

  const viewer = await prisma.user.upsert({
    where: { email: 'viewer@test.com' },
    update: {},
    create: {
      name: 'Test Viewer',
      email: 'viewer@test.com',
      password: viewerPassword,
      role: 'VIEWER',
      status: 'ACTIVE',
    },
  });

  // Create test records
  await prisma.financialRecord.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      amount: 5000.00,
      type: 'INCOME',
      category: 'Salary',
      date: new Date('2024-01-01'),
      notes: 'Monthly salary',
      createdBy: admin.id,
    },
  });

  await prisma.financialRecord.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      amount: 2000.00,
      type: 'EXPENSE',
      category: 'Rent',
      date: new Date('2024-01-05'),
      notes: 'Monthly rent',
      createdBy: admin.id,
    },
  });

  return { admin, analyst, viewer };
};

const cleanupTestData = async () => {
  await prisma.financialRecord.deleteMany();
  await prisma.user.deleteMany();
};

module.exports = { setupTestData, cleanupTestData };
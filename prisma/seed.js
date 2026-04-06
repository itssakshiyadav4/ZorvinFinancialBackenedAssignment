const { PrismaClient } = require('@prisma/client');
const { hashPassword } = require('../utils/auth');

const prisma = new PrismaClient();

async function main() {
  // Create an initial admin user
  const hashedPassword = await hashPassword('admin123');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@zorvyn.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@zorvyn.com',
      password: hashedPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  });

  console.log('Admin user created:', admin.email);

  // Create some sample financial records
  const records = [
    {
      amount: 5000.00,
      type: 'INCOME',
      category: 'Salary',
      date: new Date('2024-01-01'),
      notes: 'Monthly salary',
      createdBy: admin.id,
    },
    {
      amount: 2000.00,
      type: 'EXPENSE',
      category: 'Rent',
      date: new Date('2024-01-05'),
      notes: 'Monthly rent',
      createdBy: admin.id,
    },
    {
      amount: 1500.00,
      type: 'INCOME',
      category: 'Freelance',
      date: new Date('2024-01-10'),
      notes: 'Freelance project',
      createdBy: admin.id,
    },
  ];

  for (const record of records) {
    await prisma.financialRecord.create({
      data: record,
    });
  }

  console.log('Sample financial records created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
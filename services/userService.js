const prisma = require('../config/database');
const { hashPassword } = require('../utils/auth');

const createUser = async (userData) => {
  const hashedPassword = await hashPassword(userData.password);
  return prisma.user.create({
    data: {
      ...userData,
      password: hashedPassword,
    },
  });
};

const getUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
    },
  });
};

const getUserById = async (id) => {
  return prisma.user.findUnique({
    where: { id: parseInt(id) },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
    },
  });
};

const updateUser = async (id, userData) => {
  if (userData.password) {
    userData.password = await hashPassword(userData.password);
  }
  return prisma.user.update({
    where: { id: parseInt(id) },
    data: userData,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      createdAt: true,
    },
  });
};

const deleteUser = async (id) => {
  return prisma.user.delete({
    where: { id: parseInt(id) },
  });
};

const getUserByEmail = async (email) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserByEmail,
};
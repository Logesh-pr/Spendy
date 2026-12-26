import prisma from '../config/prisma.js';

export const createUser = async (req, res) => {
  try {
    const { name, email, clerkUserId } = req.body;

    const user = await prisma.user.create({
      data: { name, email, clerkUserId },
    });

    res
      .status(200)
      .json({ status: true, message: 'User created successfully', data: user });
  } catch (error) {
    console.log(error);
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();

    res.status(200).json({
      status: true,
      message: 'Data fetched successfully',
      data: users,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email: 'test@gmail.com' },
    });

    res
      .status(200)
      .json({ status: true, message: 'Successfully fetched user', data: user });
  } catch (error) {
    console.log(error);
  }
};

export const test = async (req, res) => {
  try {
  } catch (error) {
    console.log(error);
  }
};

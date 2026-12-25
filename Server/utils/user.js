import { clerkClient } from '@clerk/express';
import prisma from '../config/prisma.js';

export const syncUser = async (clerkUserId) => {
  const clerkUser = await clerkClient.users.getUser(clerkUserId);

  const primaryEmailId = clerkUser.emailAddresses.find(
    (email) => email.id === clerkUser.primaryEmailAddressId
  );

  if (!primaryEmailId) {
    throw new Error('Primary email is not found ');
  }

  const name =
    clerkUser.fullName ||
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join('') ||
    null;

  const user = await prisma.user.upsert({
    where: {
      clerkUserId,
    },
    update: {
      name,
      email: primaryEmailId.emailAddress,
    },

    create: {
      clerkUserId,
      name,
      email: primaryEmailId.emailAddress,

      financialProfile: {
        create: {},
      },

      include: {
        financialProfile: true,
      },
    },
  });

  return user;
};

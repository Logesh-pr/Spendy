/*
  Warnings:

  - You are about to drop the column `onBoardingCompletedAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `onBoardingStatus` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `onBoardingStep` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "onBoardingCompletedAt",
DROP COLUMN "onBoardingStatus",
DROP COLUMN "onBoardingStep",
ADD COLUMN     "onboardingCompletedAt" TIMESTAMP(3),
ADD COLUMN     "onboardingStatus" "OnBoardingStatus" NOT NULL DEFAULT 'NOT_STARTED',
ADD COLUMN     "onboardingStep" INTEGER NOT NULL DEFAULT 1;

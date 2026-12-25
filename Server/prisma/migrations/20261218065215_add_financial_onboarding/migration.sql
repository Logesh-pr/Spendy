-- CreateEnum
CREATE TYPE "OnBoardingStatus" AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "onBoardingCompletedAt" TIMESTAMP(3),
ADD COLUMN     "onBoardingStatus" "OnBoardingStatus" NOT NULL DEFAULT 'NOT_STARTED',
ADD COLUMN     "onBoardingStep" INTEGER NOT NULL DEFAULT 1;

-- CreateTable
CREATE TABLE "FinancialProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "monthlyTakeHomeSalary" DECIMAL(12,2),
    "usualSalaryDay" INTEGER,
    "hasReceivedLatestSalary" BOOLEAN,
    "lastSalaryCreditDate" TIMESTAMP(3),
    "currentAvailableBalance" DECIMAL(12,2),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FinancialProfile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FinancialProfile_userId_key" ON "FinancialProfile"("userId");

-- AddForeignKey
ALTER TABLE "FinancialProfile" ADD CONSTRAINT "FinancialProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

import { z } from 'zod';

const moneySchema = z
  .string()
  .regex(/^\d+(\.\d{1,2})?$/, 'Enter a valid amount');

export const stepOneSchema = z.object({
  monthlyTakeHomeSalary: moneySchema,
  usualSalaryDay: z.number().int().min(1).max(31),
});

export const stepTwoSchema = z
  .object({
    hasReceivedLatestSalary: z.boolean(),
    lastSalaryCreditDate: z.string().datetime().nullable().optional(),
    currentAvailableBalance: moneySchema.nullable().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.hasReceivedLatestSalary && !data.lastSalaryCreditDate) {
      ctx.addIssue({
        code: 'custom',
        path: ['lastSalaryCreditDate'],
        message: 'Salary credit date is required',
      });
    }
  });

import { z } from 'zod';

const moneySchema = z
  .string()
  .regex(/^\d+(\.\d{1,2})?$/, 'Enter a valid amount');

export const stepOneSchema = z.object({
  monthlyTakeHomeSalary: moneySchema,
  usualSalaryDay: z.number().int().min(1).max(31),
});

export const stepTwoSchema = z.object({
  hasReceivedLatestSalary: z.boolean({
    required_error:
      'Please select whether you have received your latest salary',
  }),

  currentAvailableBalance: moneySchema.nullable().optional(),
});

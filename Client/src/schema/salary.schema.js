import { z } from "zod";

export const salarySchema = z.object({
  monthlyTakeHomeSalary: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid salary")
    .refine((value) => Number(value) > 0, "Salary must be positive"),

  usualSalaryDay: z.number().int().min(1).max(31),
});

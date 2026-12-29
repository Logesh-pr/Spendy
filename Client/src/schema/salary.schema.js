import { z } from "zod";

export const salarySchema = z.object({
  monthlyTakeHomeSalary: z
    .string()
    .trim()
    .regex(
      /^[1-9]\d{3,5}(\.\d{1,2})?$/,
      "Salary must be between 1,000 and 999,999",
    )
    .transform(Number),

  usualSalaryDay: z
    .string()
    .regex(/^(?:[1-9]|[12]\d|3[01])$/, "Enter a day between 1 and 31")
    .transform(Number),
});

import { z } from "zod";

export const financialPositionSchema = z.object({
  hasReceivedLatestSalary: z
    .boolean()
    .nullable()
    .refine((value) => value !== null, "Please select Yes or No"),

  currentAvailableBalance: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\d+(\.\d{1,2})?$/.test(value),
      "Enter a valid amount",
    ),
});

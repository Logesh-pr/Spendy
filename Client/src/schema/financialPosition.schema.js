import { z } from "zod";

export const financialPositionSchema = z
  .object({
    hasReceivedLatestSalary: z
      .boolean()
      .nullable()
      .refine((value) => value !== null, "Please select Yes or No"),

    lastSalaryCreditDate: z.date().nullable(),

    currentAvailableBalance: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || /^\d+(\.\d{1,2})?$/.test(value),
        "Enter a valid amount",
      ),
  })
  .superRefine((data, ctx) => {
    if (data.hasReceivedLatestSalary === true && !data.lastSalaryCreditDate) {
      ctx.addIssue({
        code: "custom",
        path: ["lastSalaryCreditDate"],
        message: "Please select your salary credit date",
      });
    }
  });

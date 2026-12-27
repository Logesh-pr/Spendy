import { z } from "zod";

export const verifyOTP = z.object({
  code: z
    .string()
    .min(1, "Please enter your verification code")
    .length(6, "Verification code must contain 6 digits")
    .regex(/^[0-9]{6}$/, "Only numbers are allowed"),
});

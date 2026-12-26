import { z } from "zod";

export const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Enter you full name"),
    email: z.string().trim().email("Enter valid email"),
    password: z.string().min(8, "Password must contain atleast 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match ",
    path: ["confirmPassword"],
  });

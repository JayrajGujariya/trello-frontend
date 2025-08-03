 import * as z from "zod";
export const signupSchema = z.object({
  firstName: z.string().min(1), // ✅ correct case
  lastName: z.string().min(1),  // ✅ correct case
  email: z.string().email(),
  password: z
    .string()
    .min(8)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
      "Password must be strong"
    ),
});
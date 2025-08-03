 import * as z from "zod";

 const passwordValidation = new RegExp(
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
  );
export const loginSchema = z.object({
    email: z
      .string()
      .min(1, { message: "Email can not be empty." })
      .email({ message: "please enter valid email." }),
    password: z
      .string()
      .min(8, { message: "Must have at least 8 character" })
      .regex(passwordValidation, {
        message: "Your password is not valid",
      }),
});
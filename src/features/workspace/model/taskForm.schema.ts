import * as z from "zod";
export const taskFormSchema=z.object({
    title:z.string().min(3,{message:"title should be atleast 3 character"}),
    description:z.string(),
    status:z.string(),
    priority:z.string(),
    assignee:z.string(),
    duedate:z.string()
})

export const CardObj = z.object({
    inputvalue: z
      .string()
      .min(3, { message: "please enter atleast 3 char long" }),
  });
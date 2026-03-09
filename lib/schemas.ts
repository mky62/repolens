import { z } from "zod";

const stagenamevalidation = z
    .string()
    .min(3, { message: "must be atleast 3 characters"})
    .max(12, { message: "not more than 12 characters"})
    .regex(/^[a-zA-Z0-9_]+$/, {
    message: "Username can only contain letters, numbers, and underscores",
  });

const signinSchema = z.object({

    stagename: stagenamevalidation, 

    

    


})
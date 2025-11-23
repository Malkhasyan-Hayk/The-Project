import * as z from 'zod'

export const SignupFormSchema = z.object({
    email: z
        .email({error: "errorMessages.invalidEmail"}).trim(),
    password: z
        .string()
        .nonempty({
            error: "errorMessages.invalidPassword"
        })
        .trim(),
})


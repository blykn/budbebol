import { z } from "zod";

export const contactSchema = z.object({
    name: z
    .string()
    .trim()
    .min(2, "Имя должно содержать минимум 2 символа")
    .max(50, "Слишком длинное имя"),

    email: z
    .string()
    .trim()
    .max(254, "Слишком длинный email")
    .pipe(
        z.email({
            error: "Введите корректный email",
        })
    ),

    phone: z
    .string()
    .trim()
    .min(10, "Введите корректный номер телефона")
    .max(20, "Слишком длинный номер телефона")
    .regex(
        /^\+?[0-9\s()-]+$/,
        "Некорректный формат телефона"
    ),

    description: z
    .string()
    .trim()
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(2000, "Максимум 2000 символов"),
});

export type ContactFormValues = z.infer<
    typeof contactSchema
>;
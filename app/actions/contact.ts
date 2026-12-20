"use server";

import { contactSchema } from "@/lib/validations/contact";

export async function submitContactForm(data: unknown) {
  // Повторная серверная проверка
    const validation = contactSchema.safeParse(data);

    if (!validation.success) {
        const errors = validation.error.issues.reduce<
            Record<string, string[]>
        >((acc, issue) => {
            const field = issue.path[0];

            if (typeof field === "string") {
                acc[field] ??= [];
                acc[field].push(issue.message);
            }

            return acc;
        }, {});

        return {
            success: false,
            errors,
        };
    }

    // Получаем уже проверенные данные
    const { name, email, phone, description } = validation.data;

    try {
        // Здесь будет сохранение в БД,
        // отправка email или другая бизнес-логика.

        console.log({
            name,
            email,
            phone,
            description,
        });

        return {
            success: true,
            message: "Сообщение успешно отправлено!",
        };

    } catch (error) {
        console.error("Contact form error:", error);

        return {
            success: false,
            message: "Ошибка сервера. Попробуйте позже.",
        };
    }
}
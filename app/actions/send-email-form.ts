"use server";

import { Resend } from "resend";
import * as React from "react";
import { z } from "zod";

import { contactSchema } from "@/lib/validations/contact";
import { EmailTemplate } from "@/components/email-template";
import { verifyCaptcha } from "./captcha";

const resend = new Resend(process.env.RESEND_API_KEY);

const submissionSchema = contactSchema.extend({
    captchaToken: z.string().min(1),
});

export async function submitContactForm(data: unknown) {

    // 1. Серверная валидация
    const validation = submissionSchema.safeParse(data);

    if (!validation.success) {
        return {
            success: false,
            error: "VALIDATION_ERROR",
            message: "Проверьте правильность заполнения формы.",
        };
    }

    const {
        captchaToken,
        ...formValues
    } = validation.data;

    // 2. Проверка CAPTCHA
    const isCaptchaValid = await verifyCaptcha(captchaToken);

    if (!isCaptchaValid) {
        return {
            success: false,
            error: "CAPTCHA_FAILED",
            message: "Не удалось пройти проверку CAPTCHA.",
        };
    }

    // 3. Отправка письма
    try {
        const { data: result, error } = await resend.emails.send({
            from: "Budbebol web site <onboarding@resend.dev>",
            to: [process.env.CONTACT_EMAIL!],
            replyTo: formValues.email,
            subject: `Новая заявка от ${formValues.name}`,
            react: React.createElement(EmailTemplate, {
                ...formValues,
            }),
        });

        if (error) {
            console.error("Resend error:", error);

            return {
                success: false,
                error: "EMAIL_SEND_FAILED",
                message: "Не удалось отправить сообщение.",
            };
        }

        return {
            success: true,
            message: "Сообщение успешно отправлено!",
        };

    } catch (error) {
        console.error("Email sending failed:", error);

        return {
            success: false,
            error: "SERVER_ERROR",
            message: "Ошибка сервера. Попробуйте позже.",
        };
    }
}
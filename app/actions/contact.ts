"use server";

import { Resend } from "resend";
import * as React from "react";

import { contactSchema } from "@/lib/validations/contact";
import { EmailTemplate } from "@/components/email-template";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitContactForm(data: unknown) {

    const validation = contactSchema.safeParse(data);

    if (!validation.success) {
        return {
            success: false,
            message: "Проверьте правильность заполнения формы.",
        };
    }

    const { name, email, phone, description } = validation.data;

    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) {
        console.error("Resend environment variables are missing");

        return {
            success: false,
            message: "Ошибка конфигурации сервера.",
        };
    }

    try {
        const { data: result, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",

            to: [process.env.CONTACT_EMAIL],

            replyTo: email,

            subject: `Новая заявка от ${name}`,

            react: React.createElement(EmailTemplate, {
                name,
                email,
                phone,
                description,
            }),
        });

        if (error) {
            console.error("Resend error:", error);

            return {
                success: false,
                message: "Не удалось отправить сообщение.",
            };
        }

        console.log("Email sent:", result?.id);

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
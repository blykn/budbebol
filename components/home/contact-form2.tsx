"use client";

import {
    Field,
    Fieldset,
    Input,
    Label,
    Legend,
    Textarea,
} from "@headlessui/react";

import {
    useForm,
    type SubmitHandler,
    type Path,
} from "react-hook-form";

import {
    contactSchema,
    type ContactFormValues,
} from "@/lib/validations/contact";

import { zodResolver } from "@hookform/resolvers/zod";
import SendEmail from "./send-email-button";
import { useState } from "react";

import { submitContactForm } from "@/app/actions/contact";

const fields = [
    { label: "Имя", name: "name", type: "text" },
    { label: "Почта", name: "email", type: "email" },
    { label: "Телефон", name: "phone", type: "tel" },
    { label: "Описание", name: "description", type: "textarea" },
] satisfies {
    label: string;
    name: Path<ContactFormValues>;
    type: "text" | "email" | "tel" | "textarea";
}[];

export default function ContactForm2() {
    const [serverMessage, setServerMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
    const [isSending, setIsSending] = useState(false);

    // Здесь храним заполненные пользователем данные до прохождения CAPTCHA
    const [pendingFormData, setPendingFormData] = useState<ContactFormValues | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        mode: "onTouched",
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            description: "",
        },
    });

    // Вызывается после успешной проверки Zod
    const onSubmit: SubmitHandler<ContactFormValues> = (values) => {
        setServerMessage("");
        setIsSuccess(false);

        setPendingFormData(values);
        setIsCaptchaOpen(true);
    };

    // Вызывается после успешной CAPTCHA
    const handleCaptchaSuccess = async (captchaToken: string) => {
        if (!pendingFormData || isSending) return;

        setIsSending(true);
        setServerMessage("");

        try {
            const result = await submitContactForm({
                ...pendingFormData,
                captchaToken,
            });

            if (result.success) {
                setServerMessage(result.message);
                setIsSuccess(true);

                setIsCaptchaOpen(false);
                setPendingFormData(null);

                reset();

                setTimeout(() => {
                    setIsSuccess(false);
                }, 3000);
            } else {
                setServerMessage(result.message);
            }
        } catch (error) {
            console.error(error);

            setServerMessage(
                "Не удалось отправить сообщение. Попробуйте позже."
            );
        } finally {
            setIsSending(false);
        }
    };

    const closeCaptcha = () => {
        if (isSending) return;

        setIsCaptchaOpen(false);
        setPendingFormData(null);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Fieldset className="space-y-8 p-4">
                <Legend className="text-2xl font-bold text-center">
                    Получить консультацию <br />
                    или <br />
                    Заказать работу
                </Legend>

                {fields.map((item) => {
                    const error = errors[item.name];

                    return (
                        <Field key={item.name}>
                            <Label className="block">
                                {item.label}
                            </Label>

                            {item.type === "textarea" ? (
                                <div>
                                    <Textarea
                                        {...register(item.name)}
                                        className="
                                            block mt-1 p-3 rounded-md w-full
                                            focus:outline focus:outline-4 focus:outline-orange-600
                                            outline-offset-4 border border-zinc-400
                                            hover:border-zinc-500
                                            dark:border-zinc-700
                                            dark:hover:border-zinc-600
                                            h-40
                                        "
                                    />

                                    {error && (
                                        <p className="text-red-500">
                                            {error.message}
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    <Input
                                        {...register(item.name)}
                                        type={item.type}
                                        className="
                                            block mt-1 p-3 rounded-md w-full
                                            focus:outline focus:outline-4 focus:outline-orange-600
                                            outline-offset-4 border border-zinc-400
                                            hover:border-zinc-500
                                            dark:border-zinc-700
                                            dark:hover:border-zinc-600
                                        "
                                    />

                                    {error && (
                                        <p className="text-red-500">
                                            {error.message}
                                        </p>
                                    )}
                                </div>
                            )}
                        </Field>
                    );
                })}
            </Fieldset>

            <div className="flex flex-col gap-4 w-full p-4">
                {/* {serverMessage && (
                    <p className={isSuccess ? "text-green-600" : "text-red-500"}>
                        {serverMessage}
                    </p>
                )} */}

                <SendEmail
                    isSubmitting={isSubmitting || isSending}
                    isSuccess={isSuccess}
                    isOpen={isCaptchaOpen}
                    onClose={closeCaptcha}
                    onCaptchaSuccess={handleCaptchaSuccess}
                />
            </div>
        </form>
    );
}
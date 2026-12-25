"use client";

import { useRef, useState } from "react";
import { Field, Fieldset, Input, Label, Legend, Textarea } from "@headlessui/react";
import { useForm, type SubmitHandler, type Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import SendEmail from "@/components/home/send-email-button";
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact";
import { submitContactForm } from "@/app/actions/send-email-form";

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

export type Status = "idle" | "captcha" |"submitting" | "success" | "error";

export default function ContactForm() {
    const [status, setStatus] = useState<Status>("idle");
    const [isCaptchaOpen, setIsCaptchaOpen] = useState(false);
    const pendingData = useRef<ContactFormValues | null>(null);

    const {
        register,
        handleSubmit,
        getValues,
        reset,
        formState: {
            errors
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

    const onSubmit: SubmitHandler<ContactFormValues> = (data) => {
        pendingData.current = data;

        setStatus("captcha");
        setIsCaptchaOpen(true);
    };

    const handleCaptchaSuccess = async (token: string) => {
        if (!pendingData.current) return;

        setStatus("submitting");

        try {
            const result = await submitContactForm({
                ...pendingData.current,
                captchaToken: token,
            });

            if (result.success) {
                setStatus("success");
                setIsCaptchaOpen(false);

                reset();
                pendingData.current = null;

                setTimeout(() => {
                    setStatus("idle");
                }, 3000);
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error("Contact form submission failed:", error);
            setStatus("error");
        }
    };

    return (
        <div className="flex flex-col justify-center items-center">

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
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
                        isOpen={isCaptchaOpen}
                        onClose={() => {
                            setIsCaptchaOpen(false);
                            setStatus("idle");
                        }}
                        status={status}
                        onCaptchaSuccess={handleCaptchaSuccess}
                    />
                </div>
            </form>
        </div>
    );
}
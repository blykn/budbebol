'use client'


import {
    Field, Fieldset, Input, Label, Legend, Textarea
} from '@headlessui/react'
import { Check, LoaderCircle } from 'lucide-react';
import { useState } from 'react';

import {
  useForm,
  type SubmitHandler,
  Path
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";

import { submitContactForm } from "@/app/actions/contact";

const fields = [
    {
        label: "Имя",
        name: "name",
        type: "text"
    },
    {
        label: "Почта",
        name: "email",
        type: "email"
    },
    {
        label: "Телефон",
        name: "phone",
        type: "tel"
    },
    {
        label: "Описание",
        name: "description",
        type: "textarea"
    },
] satisfies {
    label: string;
    name: Path<ContactFormValues>;
    type: "text" | "email" | "tel" | "textarea";
}[];

export default function ContactForm2() {
    const [serverMessage, setServerMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false)

    const {
        register,
        handleSubmit,
        setError,
        reset,
        getFieldState,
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

    const onSubmit: SubmitHandler<ContactFormValues> = async (values) => {
        setServerMessage("");
        setIsSuccess(false);

        try {
            const formData = new FormData();

            Object.entries(values).forEach(([key, value]) => {
                formData.append(key, value as string);
            });

            formData.append("access_key", "b00863de-2d46-4e18-9c02-00d539d77367");

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await response.json();

            if (data.success) {
                setServerMessage("Сообщение успешно отправлено!");
                setIsSuccess(true);

                reset();

                setTimeout(() => {
                    setIsSuccess(false);
                }, 3000);
            } else {
                setServerMessage("Ошибка отправки сообщения.");
            }
        } catch (error) {
            console.error(error);
            setServerMessage("Не удалось отправить сообщение. Попробуйте позже.");
        }
    };



    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Fieldset className="space-y-8 p-4">
                <Legend className="text-2xl font-bold text-center">
                    Получить консультацию <br /> или <br /> Заказать работу
                </Legend>
                {
                    fields.map(item=>{
                        const error = getFieldState(item.name).error;

                        return (
                            <Field key={item.name}>
                                <Label className="block">{item.label}</Label>
                                {
                                    item.type === "textarea"
                                    ? (
                                        <div>
                                            <Textarea
                                                {...register(item.name)}
                                                className="
                                                    block

                                                    mt-1 p-3 rounded-md w-full

                                                    focus:outline focus:outline-4 focus:outline-orange-600
                                                    outline-offset-4

                                                    border

                                                    border-zinc-400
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
                                    ):(
                                        <div>
                                            <Input
                                                {...register(item.name)}
                                                type={item.type}
                                                className="
                                                    block

                                                    mt-1 p-3 rounded-md w-full

                                                    focus:outline focus:outline-4 focus:outline-orange-600
                                                    outline-offset-4

                                                    border

                                                    border-zinc-400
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
                                    )
                                }
                            </Field>
                        )
                    })
                }
            </Fieldset>
            <div className="flex gap-4 w-full p-4">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="
                        flex items-center justify-center gap-2
                        bg-orange-600 p-3
                        hover:bg-orange-600/0
                        border border-orange-600
                        hover:text-orange-600
                        rounded-md transition text-white w-full
                        disabled:opacity-70
                    "
                >
                    {
                        isSubmitting ? (
                            <>
                                <LoaderCircle className="animate-spin" size={20} />
                                Отправка...
                            </>
                        ) : isSuccess ? (
                            <>
                                <Check size={20} />
                                Отправлено
                            </>
                        ) : (
                            "Отправить"
                        )
                    }
                </button>

                {/* <button
                    type="submit"
                    disabled={isLoading}
                    className="
                        flex items-center justify-center gap-2
                        bg-orange-600 p-3
                        hover:bg-orange-600/0
                        border border-orange-600
                        hover:text-orange-600
                        rounded-md transition text-white w-full
                        disabled:opacity-70
                    "
                >
                    {
                        isLoading ? (
                            <>
                                <LoaderCircle className="animate-spin" size={20} />
                                Отправка...
                            </>
                        ) : isSuccess ? (
                            <>
                                <Check size={20} />
                                Отправлено
                            </>
                        ) : (
                            "Отправить"
                        )
                    }
                </button> */}
            </div>
        </form>
    );
}
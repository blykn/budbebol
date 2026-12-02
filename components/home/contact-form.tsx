'use client'

import {
    Field, Fieldset, Input, Label, Legend, Textarea
} from '@headlessui/react'
import { useState } from 'react';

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
]

export default function ContactForm() {
    const [result, setResult] = useState("");

    const onSubmit = async (event:any) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        formData.append("access_key", "b00863de-2d46-4e18-9c02-00d539d77367");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();
        setResult(data.success ? "Success!" : "Error");
    };


    return (
        <form onSubmit={onSubmit}>
            <Fieldset className="space-y-8 p-4">
                <Legend className="text-2xl font-bold text-center">
                    Получить консультацию <br /> или <br /> Заказать работу
                </Legend>
                {
                    fields.map(item=>(
                        <Field key={item.name}>
                            <Label className="block">{item.label}</Label>
                            {
                                item.type === "textarea"
                                ? (
                                    <Textarea
                                        name={item.name}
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
                                ):(
                                    <Input
                                        name={item.name}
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
                                )
                            }
                        </Field>
                    ))
                }
            </Fieldset>
            <div className="flex gap-4 w-full p-4">
                <button
                    type="submit"
                    className="
                        bg-orange-600 p-3 hover:bg-orange-600/0 border border-orange-600 hover:text-orange-600
                        rounded-md transition text-white w-full
                    "
                >
                    Отправить
                </button>
                <p>{result}</p>
            </div>
        </form>
    );
}
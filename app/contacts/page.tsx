import SvgIcons from '@/components/home/svg'
import {
    Field, Fieldset, Input, Label, Legend, Textarea
} from '@headlessui/react'
import { div } from 'three/tsl'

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

export default function Contacts(){
    return(
        <div className='flex min-h-screen items-center justify-center'>
            <div className="max-w-7xl mx-auto w-full">
                <div className="flex flex-col md:flex-row w-full p-4 gap-3">
                    <div
                        className="
                            w-full p-4 space-y-10

                            rounded-2xl

                            border-5
                            border-zinc-400/30
                            dark:border-zinc-700/30

                            bg-zinc-400/20
                            dark:bg-zinc-800/50
                            h-fit
                        "
                    >
                        <div className="text-3xl font-bold">
                            Контакты
                            <div className="text-lg font-light">
                                budbebol@gmail.com
                            </div>
                            <div className="text-lg font-light">
                                Казахстан, Алма-Ата
                            </div>
                        </div>

                        <div className="text-3xl font-bold">
                            Наши соцсети
                            <SvgIcons />
                        </div>
                    </div>
                    <div
                        className="
                            w-full
                            rounded-2xl

                            border-5
                            border-zinc-400/30
                            dark:border-zinc-700/30

                            bg-zinc-400/20
                            dark:bg-zinc-800/50
                        "
                    >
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
                                                    name="notes"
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
                                className="
                                    bg-orange-600 p-3 hover:bg-orange-600/0 border border-orange-600 hover:text-orange-600
                                    rounded-md transition text-white w-full
                                "
                            >
                                Отправить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    )
}
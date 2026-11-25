'use client'
import Dot from "../dot"
import { useState, useEffect } from "react"
import {
    Dialog, DialogPanel, DialogTitle, DialogBackdrop,
    Field, Fieldset, Input, Label, Legend, Select, Textarea
} from '@headlessui/react'

export default function Greeting(){
    let [isOpen, setIsOpen] = useState(false)

    const [offsetX, setOffsetX] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setOffsetX(Math.floor(Math.random() * 41) - 20);
        }, 200);

        return () => clearInterval(interval);
    }, []);


    return(
        <div className="flex flex-col items-center justify-center gap-3 min-h-dvh w-full max-w-7xl relative">
            <h2 className="bg-orange-600/5 border border-orange-600/10 rounded-md p-3 text-orange-600 text-xs w-fit">
                Almaty | 727
            </h2>
            {/* <MainText /> */}
            <Text />
            <div
                className="
                    flex flex-col md:flex-row
                    items-center
                "
            >
                <h2>
                    Создавайте.
                </h2>
                <h2>
                    Сотрудничайте.
                </h2>
                <h2>
                    Монетизируйте
                </h2>
            </div>
            <div
                className="
                    flex flex-col md:flex-row gap-3
                "
            >
                <button
                    className="
                        p-3 hover:bg-orange-600/0 border border-orange-600 hover:text-orange-600
                        rounded-md transition text-white
                        hover:bg-none hover:bg-orange-600/0
                        bg-linear-to-r from-orange-600 to-orange-700
                    "
                >
                    Смотреть наши работы
                </button>
                {/* <button
                    onClick={() => setIsOpen(true)}
                    className="
                        border border-border hover:border-orange-600 hover:text-orange-600
                        rounded-md hover:transition p-3 flex items-center gap-1
                    "
                >
                    <Dot size={10} className="text-orange-600"/>
                    Получить консультацию
                </button> */}
                <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}/>
            </div>
        </div>
    )
}

type ModalProps = {
    isOpen: boolean
    onClose: () => void
}

function Modal({isOpen, onClose}: ModalProps){
    return(
        <Dialog open={isOpen} onClose={onClose} className="relative z-50 transition duration-300">
            {/* The backdrop, rendered as a fixed sibling to the panel container */}
            <DialogBackdrop className="fixed inset-0 bg-black/70 backdrop-blur" />

            {/* Full-screen container to center the panel */}
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                {/* The actual dialog panel  */}
                <DialogPanel className="max-w-3xl space-y-4 bg-zinc-300/80 dark:bg-zinc-900 p-4 rounded-lg w-full">
                    <Fieldset className="space-y-8">
                        <Legend className="text-lg font-bold">Получить консультацию</Legend>
                        <Field>
                            <Label className="block">Имя</Label>
                            <Input
                                name="address"
                                className="
                                    mt-1 block border border-zinc-800 p-3 rounded-md w-full
                                    hover:border-zinc-700 focus:border-4 focus:border-zinc-700 outline-none
                                "
                            />
                        </Field>
                        <Field>
                            <Label className="block">Почта</Label>
                            <Input
                                name="notes"
                                className="
                                    mt-1 block border border-zinc-800 p-3 rounded-md w-full
                                    hover:border-zinc-700 focus:border-4 focus:border-zinc-700 outline-none
                                "
                            />
                        </Field>
                        <Field>
                            <Label className="block">Телефон</Label>
                            <Input
                                name="notes"
                                className="
                                    mt-1 block border border-zinc-800 p-3 rounded-md w-full
                                    hover:border-zinc-700 focus:border-4 focus:border-zinc-700 outline-none
                                "
                            />
                        </Field>
                        <Field>
                            <Label className="block">Тема</Label>
                            <Input
                                name="address"
                                className="
                                    mt-1 block border border-zinc-800 p-3 rounded-md w-full
                                    hover:border-zinc-700 focus:border-4 focus:border-zinc-700 outline-none
                                "
                            />
                        </Field>
                        <Field>
                            <Label className="block">Описание</Label>
                            <Textarea
                                name="notes"
                                className="
                                    mt-1 block border border-zinc-800 p-3 rounded-md w-full
                                    hover:border-zinc-700 focus:border-4 focus:border-zinc-700 outline-none
                                    h-40
                                "
                            />
                        </Field>
                    </Fieldset>
                    <div className="flex gap-4 w-full">
                        <button
                            onClick={onClose}
                            className="
                                bg-orange-600 p-3 hover:bg-orange-600/0 border border-orange-600 hover:text-orange-600
                                rounded-md transition text-white w-full
                            "
                        >
                            Отправить
                        </button>
                        <button
                            onClick={onClose}
                            className="
                                border border-border hover:border-rose-600 hover:text-rose-600
                                rounded-md hover:transition p-3 items-center w-full
                            "
                        >
                            Закрыть
                        </button>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    )
}

function MainText(){
    return(
        <h1
            className="
                font-bold text-4xl md:text-8xl text-center dark:text-zinc-200 text-zinc-800
                glitch
            "
        >
            ТВОРЧЕСКое <br /> объединение <br />
            <span className="text-orange-600 font-bold">bud bebol</span>
        </h1>
    )
}

function Text(){
    return(
        <div className="text-center text-4xl md:text-7xl dark:text-zinc-200 text-zinc-800">
            ТВОРЧЕСКое <br /> объединение <br />
            <div className="text-orange-600">bud bebol</div>
        </div>
        // <>
        //     <span className="text-center text-4xl md:text-7xl dark:text-zinc-300 text-zinc-800">ТВОРЧЕСКое <br /> объединение <br /></span>
        //     <div className="glitch text-center text-4xl md:text-7xl dark:text-zinc-200 text-zinc-800">
                
        //         <span aria-hidden="true">
        //             {/* ТВОРЧЕСКое <br /> объединение <br /> */}
        //             <div className="text-orange-600">bud bebol</div>
        //         </span>

        //         {/* ТВОРЧЕСКое <br /> объединение <br /> */}
        //         <div className="text-orange-600">bud bebol</div>

        //         <span aria-hidden="true">
        //             {/* ТВОРЧЕСКое <br /> объединение <br /> */}
        //             <div className="text-orange-600">bud bebol</div>
        //         </span>
        //     </div>
        // </>
    )
}
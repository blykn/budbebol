'use client'
import Dot from "../dot"
import { useState } from "react"
import { Description, Dialog, DialogPanel, DialogTitle, DialogBackdrop, Transition} from '@headlessui/react'

export default function Consultation(){
    let [isOpen, setIsOpen] = useState(false)


    return(
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="
                    hidden md:flex
                    opacity-70 hover:opacity-100 cursor-pointer
                    gap-1 items-center 
                    border border-zinc-400 dark:border-zinc-800
                    p-2 rounded-lg
                "
            >
                <Dot size={10} className="text-orange-600"/>
                Получить консультацию
            </button>

            <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50 transition duration-300">
                {/* The backdrop, rendered as a fixed sibling to the panel container */}
                <DialogBackdrop className="fixed inset-0 bg-black/70 backdrop-blur" />

                {/* Full-screen container to center the panel */}
                <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                    {/* The actual dialog panel  */}
                    <DialogPanel className="max-w-lg space-y-4 bg-zinc-300/80 dark:bg-zinc-900 p-12 rounded-lg">
                        <DialogTitle className="font-bold">Получить консультацию</DialogTitle>
                        <input type="text" name="" id="" className="border border-zinc-400 dark:border-zinc-800 p-3 rounded-md"/>
                        <input type="text" name="" id="" className="border border-zinc-400 dark:border-zinc-800 p-3 rounded-md"/>
                        <input type="text" name="" id="" className="border border-zinc-400 dark:border-zinc-800 p-3 rounded-md"/>
                        <input type="text" name="" id="" className="border border-zinc-400 dark:border-zinc-800 p-3 rounded-md"/>
                        <input type="text" name="" id="" className="border border-zinc-400 dark:border-zinc-800 p-3 rounded-md"/>
                        <div className="flex gap-4">
                            <button onClick={() => setIsOpen(false)}>Отправить</button>
                            <button onClick={() => setIsOpen(false)}>Закрыть</button>
                        </div>
                    </DialogPanel>
                </div>
            </Dialog>
        </>
    )
}
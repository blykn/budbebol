'use client'
import Dot from "../dot"
import { Fragment } from "react/jsx-runtime"
import { EighthNotes, Video, Palette } from "lucide-react";

const services = [
    {
        id: 1,
        icon: EighthNotes,
        title: 'Music Production',
        description: 'Создание музыкальных композиций, Запись вокала и инструментов, Сведение и мастеринг'
    },
    {
        id: 2,
        icon: Video,
        title: 'Video Production',
        description: 'Разработка концепции, Съёмка и монтаж'
    },
    {
        id: 3,
        icon: Palette,
        title: 'Creative Collaboration',
        description: 'Совместная работа над:, творческими идеями, музыкальными релизами, визуальными концепциями, мультимедиа проектами.'
    }
]

export default function Services(){
    return(
        <div className="w-full">
            <h2 className="text-center font-bold text-4xl md:text-7xl">
                Что мы делаем
            </h2>
            <div className="max-w-7xl p-4 space-y-4 mx-auto flex flex-col md:flex-row gap-3">
                {
                    services.map(section=>{
                        const Icon = section.icon

                        return(
                            <div
                                key={section.id}
                                className="
                                    p-4 w-full space-y-4 h-fit
                                    mr-auto dark:bg-zinc-800/50 bg-zinc-400/20
                                    rounded-2xl
                                    
                                    border-5
                                    border-zinc-400/30
                                    dark:border-zinc-700/30
                                    
                                "
                            >
                                <h3 className="flex items-center text-2xl dark:text-zinc-200 text-zinc-800 gap-4">
                                    {/*  */}
                                    <Icon size={32}/>
                                    {section.title}
                                </h3>
                                <div>
                                    {section.description.split(',').map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-2"
                                        >
                                            <Dot size={9}/>
                                            {item.trim()}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
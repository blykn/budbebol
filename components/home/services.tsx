'use client'
import Dot from "../dot"
import { Fragment } from "react/jsx-runtime"
const services = [
    {
        id: 1,
        title: 'Music Production',
        description: 'Создание музыкальных композиций, аранжировки, запись вокала и инструментов, сведение и мастеринг.'
    },
    {
        id: 2,
        title: 'Video Production',
        description: 'Создание видеоконтента: от разработки концепции и съёмки до монтажа и финального оформления.'
    },
    {
        id: 3,
        title: 'Creative Collaboration',
        description: 'Совместная работа над творческими идеями, музыкальными релизами, визуальными концепциями и мультимедийными проектами.'
    }
]

export default function Services(){
    return(
        <div>
            <h2 className="text-center font-bold text-4xl md:text-7xl">
                Что мы делаем
            </h2>
            <div className="max-w-7xl p-4 space-y-4">
                {
                    services.map(section=>(
                        <div key={section.id}>
                            <h3 className="flex items-center text-2xl dark:text-zinc-200 text-zinc-800">
                                <Dot size={16}/>
                                {section.title}
                            </h3>
                            {section.description}
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
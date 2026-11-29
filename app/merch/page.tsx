'use client'

import Link from "next/link"
import { useEffect } from "react"
import Image from "next/image"
import BuyButton from "@/components/merch/buy-button"

export default function Merch() {
    const products =  [
        {
            id: 0,
            name: "Футболка",
            price: "10 000тг.",
            description: "description",
            img: [
                '/t.jpeg'
            ]
        },
        {
            id: 1,
            name: "Балаклава",
            price: "10 000тг.",
            description: "description",
            img: [
                '/bala.jpg',
                
            ]
        },

    ]


    useEffect(() => {
        document.querySelectorAll('a[href^="#"]').forEach(link => { //fix всегда работающего якоря
            link.addEventListener('click', (e) => {
                const target = document.querySelector(link.getAttribute('href')!);

                if (target) {
                    e.preventDefault();

                    target.scrollIntoView({
                        behavior: 'smooth'
                    });

                    history.replaceState(null, '', window.location.pathname);
                }
            });
        });

        history.scrollRestoration = 'manual'; //возврат к началу страницы
        window.scrollTo(0, 0); //возврат к началу страницы
    }, []);

    return (
        <div className="
            grid
            grid-cols-2
            sm:grid-cols-3
            md:grid-cols-4
            lg:grid-cols-6
            gap-4
            max-w-7xl
            mx-auto p-4
        ">
            {products.map((item) => (
                <div key={item.id} className="flex flex-col h-fit bg-zinc-400/30 dark:bg-zinc-800 p-3 rounded-2xl">
                    <Image
                        src={'/t.jpeg'}
                        alt=""
                        loading="eager"
                        width={1920}
                        height={1080}
                        className="rounded-lg"
                    />
                    <div className="flex flex-col">
                        <h2>{item.name}</h2>
                        <h3>{item.price}</h3>
                    </div>
                    <BuyButton id={item.name}/>
                </div>
            ))}
        </div>
    )
}

function CardProduct() {
    
    return (
        <div>
            
        </div>
    );
}
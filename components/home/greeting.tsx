'use client'
import { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap";

export default function Greeting(){
    const containerRef = useRef(null);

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


        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".animate-item",
                {
                    opacity: 0,
                    scale: 0.9,
                    filter: "blur(12px)",
                },
                {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                }
            );
        }, containerRef);
        return () => ctx.revert();

    }, []);


    return(
        <div
            ref={containerRef}
            className="
                
                flex flex-col items-center justify-center gap-3 min-h-dvh w-full max-w-7xl relative
            "
        >
            <h2 className="bg-orange-600/5 border border-orange-600/10 rounded-md p-3 text-orange-600 text-xs w-fit animate-item">
                ALMATY | 727
            </h2>
            <Text />
            <div
                className="
                    flex flex-col md:flex-row
                    items-center
                    animate-item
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
                    animate-item
                "
            >
                <Link
                    href="#selected_works"
                    className="
                        p-3
                        bg-orange-600
                        hover:bg-orange-600/0
                        hover:bg-none hover:bg-orange-600/0

                        border border-orange-600

                        text-white hover:text-orange-600

                        rounded-md transition 
                        
                        duration-300
                    "
                >
                    Смотреть наши работы
                </Link>
            </div>
        </div>
    )
}

function Text(){
    return(
        <div
            className="
                text-center text-4xl md:text-7xl dark:text-zinc-200 text-zinc-800
                font-bold
                animate-item
            "
        >
            ТВОРЧЕСКОЕ <br /> ОБЪЕДИНЕНИЕ <br />
            <div className="text-orange-600 text-2xl md:text-5xl">BUDBEBOL</div>
        </div>
    )
}
// 43.2378, 76.9455
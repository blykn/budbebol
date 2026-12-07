'use client'
import { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap";
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP);
}


export default function Greeting(){
    const containerRef = useRef<HTMLElement | any>(null);

    useGSAP(
        () => {
            const boxes = gsap.utils.toArray<HTMLElement>('.animate-item');
            gsap.fromTo(
                boxes,
                {
                    opacity: 0,
                    scale: 0.9,
                    filter: 'blur(10px)',
                },
                {
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    duration: 1,
                    stagger: 0.3,
                    ease: 'circ.out',
                }
            );
        },
        { scope: containerRef }
    );

    // useEffect(() => {
    //     if (!containerRef.current) return;

    //     const ctx = gsap.context(() => {
    //         gsap.fromTo(
    //             ".animate-item",
    //             {
    //                 opacity: 0,
    //                 scale: 0.9,
    //                 // filter: "blur(12px)",
    //             },
    //             {
    //                 opacity: 1,
    //                 scale: 1,
    //                 // filter: "blur(0px)",
    //                 duration: 0.8,
    //                 stagger: 0.2,
    //                 ease: "power3.out",
    //             }
    //         );
    //     }, containerRef);

    //     return () => ctx.revert();
    // }, []);

    // useEffect(() => {
    //     const previousRestoration = history.scrollRestoration;

    //     history.scrollRestoration = 'manual';

    //     const handleAnchorClick = (e:any) => {
    //         const link = e.target.closest('a[href^="#"]');

    //         if (!link) return;

    //         const href = link.getAttribute('href');

    //         if (!href || href === '#') return;

    //         const target = document.querySelector(href);

    //         if (!target) return;

    //         e.preventDefault();

    //         target.scrollIntoView({
    //             behavior: 'smooth',
    //             block: 'start'
    //         });

    //         history.replaceState(
    //             null,
    //             '',
    //             window.location.pathname
    //         );
    //     };

    //     document.addEventListener('click', handleAnchorClick);

    //     window.scrollTo(0, 0);

    //     return () => {
    //         document.removeEventListener('click', handleAnchorClick);
    //         history.scrollRestoration = previousRestoration;
    //     };
    // }, []);


    return(
        <div
            ref={containerRef}
            className="
                flex flex-col items-center justify-center gap-3 min-h-screen w-full max-w-7xl relative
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
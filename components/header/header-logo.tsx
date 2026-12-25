"use client"

import Link from "next/link"
import gsap from "gsap"
import { useLayoutEffect, useRef } from "react"

export default function HeaderLogo(){
    const logoRef = useRef<SVGSVGElement>(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const elements = ["#d1", "#d2", "#d3", "#b", "#e"]

            gsap.set(elements, {
                opacity: 0,
                scale: 0.7,
                transformOrigin: "center center",
            })

            const tl = gsap.timeline()

            tl.to(elements, {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                stagger: 0.15,
                ease: "power4.out",
            })
        }, logoRef)

        return () => ctx.revert()
    }, [])

    return(
        <Link
            href="/"
            className="
                text-lg font-bold tracking-widest uppercase text-zinc-700 dark:text-zinc-400
            "
        >
            <svg
                ref={logoRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 58.12 26.81"
                className="w-12"
                fill="currentColor"
            >
                <path
                    id="b"
                    d="M28.55 7.97c0-4.38-3.56-7.94-7.94-7.94h-9.44c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h9.44c1.62 0 2.94 1.32 2.94 2.94s-1.32 2.94-2.94 2.94h-9.44c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h9.44c1.62 0 2.94 1.32 2.94 2.94s-1.32 2.94-2.94 2.94h-9.44c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h9.44c4.38 0 7.94-3.56 7.94-7.94 0-2.1-.83-4.01-2.17-5.44a7.9 7.9 0 0 0 2.17-5.44"
                ></path>
                <rect
                    id="d3"
                    width="7.04"
                    height="5"
                    y="21.78"
                    rx="1"
                    ry="1"
                    transform="rotate(180 3.52 24.275)"
                ></rect>
                <rect
                    id="d2"
                    width="7.04"
                    height="5"
                    y="10.9"
                    rx="1"
                    ry="1"
                    transform="rotate(180 3.52 13.405)"
                ></rect>
                <rect
                    id="d1"
                    width="7.04"
                    height="5"
                    y="0.03"
                    rx="1"
                    ry="1"
                    transform="rotate(180 3.52 2.53)"
                ></rect>
                <path
                    id="e"
                    d="M29.74 18.81c0 4.38 3.56 7.94 7.94 7.94s19.44.06 19.44.06c.55 0 1-.45 1-1v-3c0-.55-.45-1-1-1l-19.44-.06c-1.62 0-2.94-1.32-2.94-2.94s1.32-2.94 2.94-2.94l19.44.06c.55 0 1-.45 1-1v-3c0-.55-.45-1-1-1l-19.44-.06c-1.62 0-2.94-1.32-2.94-2.94s1.32-2.94 2.94-2.94 19.44.06 19.44.06c.55 0 1-.45 1-1V1.06c0-.55-.45-1-1-1L37.68 0c-4.38 0-7.94 3.56-7.94 7.94 0 2.1.83 4.01 2.17 5.44a7.9 7.9 0 0 0-2.17 5.44Z"
                ></path>
            </svg>
        </Link>
    )
}
import Link from "next/link"
import { Headphones } from "lucide-react"
import { siSpotify, siApplemusic, siYoutubemusic } from "simple-icons"
import { ArrowUpRight } from "lucide-react"

export default function Footer(){
    return(
        <section className="w-full relative">
                <div
                    className="
                        flex flex-col md:flex-row
                        max-w-7xl w-full mx-auto px-4
                        justify-around gap-3
                    "
                >
                    <div
                        className="
                            flex items-center justify-center text-sm md:text-sm w-full p-5

                            dark:bg-zinc-900
                            bg-zinc-100
                            border-t-2
                            border-zinc-400/30
                            dark:border-zinc-700
                        "
                    >
                        <Link
                            href={'/politics'}
                        >
                            Политика конфиденциальности
                        </Link>
                    </div>
                </div>
        </section>

    )
}

// https://open.spotify.com/artist/2jNGmO9NCjidn9KI6yysdU
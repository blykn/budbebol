import { siInstagram, siYoutube, siTelegram, siBeatstars } from "simple-icons"
import { ArrowUpRight } from "lucide-react"

export default function SvgIcons(){
    return(
        <div className="flex flex-col w-full gap-3 ">
            <div className="flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between text-2xl w-full hover:text-[#FF0069] rounded-lg cursor-pointer p-3">
                    <a
                        href="https://www.instagram.com/budbebol/"
                        target="_blank"
                        className="flex items-center gap-2"
                    >
                        <svg viewBox="0 0 24 24" className="flex-1 h-9 ">
                            <path d={siInstagram.path} fill="currentColor"/>
                        </svg>
                        Instagram
                        <ArrowUpRight />
                    </a>
                </div>

                <div className="flex items-center justify-between text-2xl w-full hover:text-[#EB0000] rounded-lg cursor-pointer p-3">
                    <a
                        href="https://www.beatstars.com/bexenzewrld"
                        target="_blank"
                        className="flex items-center gap-2"
                    >
                        <svg viewBox="0 0 24 24" className="flex-1 h-9 ">
                            <path d={siBeatstars.path} fill="currentColor"/>
                        </svg>
                        BeatStars
                        <ArrowUpRight />
                    </a>
                </div>
            </div>

            <div className="flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between text-2xl w-full hover:text-[#FF0000] rounded-lg cursor-pointer p-3">
                    <a
                        href="https://www.youtube.com/@budbebol"
                        target="_blank"
                        className="flex items-center gap-2"
                    >
                        <svg viewBox="0 0 24 24" className="flex-1 h-9 ">
                            <path d={siYoutube.path} fill="currentColor"/>
                        </svg>
                        YouTube
                        <ArrowUpRight />
                    </a>
                </div>

                <div className="flex items-center justify-between text-2xl w-full hover:text-[#26A5E4] rounded-lg cursor-pointer p-3">
                    <a
                        href="https://t.me/budbebol"
                        target="_blank"
                        className="flex items-center gap-2"
                    >
                        <svg viewBox="0 0 24 24" className="flex-1 h-9 ">
                            <path d={siTelegram.path} fill="currentColor"/>
                        </svg>
                        Telegram
                        <ArrowUpRight />
                    </a>
                </div>
            </div>
        </div>
    )
}
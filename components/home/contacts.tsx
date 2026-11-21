import { siInstagram, siYoutube, siTelegram, siBeatstars } from "simple-icons"

export default function Contacts(){
    return(
        <div>
            <h2 className="text-center font-bold text-4xl md:text-7xl">
                Контакты
            </h2>
            <div className="flex gap-1">
                <svg viewBox="0 0 24 24" className="w-24 h-24 hover:text-[#FF0069] cursor-pointer">
                    <path d={siInstagram.path} fill="currentColor" />
                </svg>

                <svg viewBox="0 0 24 24" className="w-24 h-24 hover:text-[#EB0000] cursor-pointer">
                    <path d={siBeatstars.path} fill="currentColor" />
                </svg>

                <svg viewBox="0 0 24 24" className="w-24 h-24 hover:text-[#FF0000] cursor-pointer">
                    <path d={siYoutube.path} fill="currentColor" />
                </svg>

                <svg viewBox="0 0 24 24" className="w-24 h-24 hover:text-[#26A5E4] cursor-pointer">
                    <path d={siTelegram.path} fill="currentColor" />
                </svg>
            </div>
        </div>
    )
}
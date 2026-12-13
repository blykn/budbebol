import SvgIcons from "./svg"
import ContactForm from "./contact-form"

export default function Contacts(){
    return(
        <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-center font-bold text-4xl md:text-7xl">
                Связь с нами
            </h2>
            <div className="flex flex-col md:flex-row w-full p-4 gap-3">
                <div
                    className="
                        w-full p-4 space-y-10

                        rounded-2xl

                        border-5
                        border-zinc-400/30
                        dark:border-zinc-700/30

                        bg-zinc-400/20
                        dark:bg-zinc-800/50
                        h-fit
                    "
                >
                    <div className="text-3xl font-bold">
                        Контакты
                        <div className="text-lg font-light">
                            bexenzewrld@gmail.com
                        </div>
                        <div className="text-lg font-light">
                            Казахстан, Алма-Ата
                        </div>
                    </div>

                    <div className="text-3xl font-bold">
                        Наши соцсети
                        <SvgIcons />
                    </div>
                </div>
                <div
                    className="
                        w-full
                        rounded-2xl

                        border-5
                        border-zinc-400/30
                        dark:border-zinc-700/30

                        bg-zinc-400/20
                        dark:bg-zinc-800/50
                    "
                >
                    <ContactForm />
                </div>
            </div>
        </div>
    )
}
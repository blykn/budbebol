import Link from "next/link"
import { Headphones } from "lucide-react"
import { siSpotify, siApplemusic, siYoutubemusic } from "simple-icons"
import { ArrowUpRight } from "lucide-react"

const sw = [
    {
        id: 1,
        number: "01",
        type: 'video',
        title: "Bexenze - 24/7",
        date: '26 сент. 2026',
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi fugit reiciendis adipisci consequatur facilis",
        link: "https://www.youtube.com/embed/EpCsB4EETbg?si=_KyZOy7rkXDVgRB0",
    },
    {
        id: 2,
        number: "02",
        type: "music",
        title: "Bexenze - Qara da tüs",
        date: '13 июня 2024',
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi fugit reiciendis adipisci consequatur facilis",
        link: "https://www.youtube.com/embed/II7vmVxFn5E?si=S5LfnUFKvnDo3ZAF"
    },
    {
        id: 3,
        number: "03",
        type: "music",
        title: "Bexenze - Zor",
        date: '27 окт. 2024',
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi fugit reiciendis adipisci consequatur facilis",
        link: "https://www.youtube.com/embed/BNgTeFzd1lA?si=8-TJTRt-0u27nhVQ"
    },
    {
        id: 4,
        number: "04",
        type: 'video',
        title: "Bexenze - Ves",
        date: '27 окт. 2024',
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi fugit reiciendis adipisci consequatur facilis",
        link: "https://www.youtube.com/embed/DcsjvfHinLM?si=YkrJ0ftYnTu5djk3",
    },
    {
        id: 5,
        number: "05",
        type: "music",
        title: "Bexenze - Sen",
        date: '26 мая 2025',
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi fugit reiciendis adipisci consequatur facilis",
        link: "https://www.youtube.com/embed/viWfWPTMHuI?si=mIie4xTigs2Inhx7"
    }
]

export default function SelectedWork(){
    return(
        <section className="w-full scroll-mt-24" id="selected_works">
            <h2 className="text-center font-bold text-4xl md:text-7xl">
                Портфолио
            </h2>

            <div className="p-4 space-y-3">
                {
                    sw.map(item=>(
                        <div
                            key={item.id}
                            className={`
                                flex flex-col
                                
                                max-w-7xl mx-auto gap-3 p-4

                                rounded-2xl

                                border-2
                                border-zinc-400/30
                                dark:border-zinc-700/30

                                bg-zinc-300/20
                                dark:bg-zinc-800/50
                                
                                ${
                                    item.id % 2 !== 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }
                            `}
                        >
                            <iframe
                                loading="lazy"
                                src={item.link}
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                                className="
                                    w-full aspect-video rounded-lg mx-auto overflow-hidden
                                    flex-1 min-w-0
                                " 
                            />
                            <div
                                className="
                                    flex flex-col gap-2 w-full
                                    flex-1 min-w-0
                                "
                            >
                                <div className="flex flex-row gap-2 md:flex-col text-2xl">
                                    <h3 className="md:text-7xl text-orange-600 font-bold">{item.number}</h3>
                                    <h3 className="md:text-4xl dark:text-zinc-200 text-zinc-800">{item.title}</h3>
                                </div>
                                <p className="border border-zinc-400 dark:border-zinc-700 rounded-md w-fit p-1 text-xs">{item.date}</p>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))
                }
            </div>

            
            <div className="flex flex-col items-center gap-3 mt-20">
                <h2 className="font-bold text-4xl md:text-7xl">Слушать на площадках</h2>
                <div
                    className="
                        flex flex-col md:flex-row
                        max-w-7xl w-full mx-auto p-4
                        justify-around gap-3
                    "
                >
                    <div
                        className="
                            flex items-center justify-center text-xl md:text-4xl w-full hover:text-[#1ED760] rounded-lg cursor-pointer  p-5

                            dark:bg-zinc-800/50
                            bg-zinc-300/20
                            border-2
                            border-zinc-400/30
                            dark:border-zinc-700/30
                        "
                    >
                        <a
                            href="https://open.spotify.com/artist/2jNGmO9NCjidn9KI6yysdU"
                            target="_blank"
                            className="
                                flex items-center gap-2

                                
                            "
                        >
                            <svg viewBox="0 0 24 24" className="flex-1 h-9 ">
                                <path d={siSpotify.path} fill="currentColor"/>
                            </svg>
                            Spotify
                            <ArrowUpRight />
                        </a>
                    </div>

                    <div
                        className="
                            flex items-center justify-center text-xl md:text-4xl w-full hover:text-[#FA243C] rounded-lg cursor-pointer p-5

                            dark:bg-zinc-800/50
                            bg-zinc-300/20
                            border-2
                            border-zinc-400/30
                            dark:border-zinc-700/30
                        "
                    >
                        <a
                            href="https://music.apple.com/ru/artist/bexenze/1726659127"
                            target="_blank"
                            className="flex items-center gap-2"
                        >
                            <svg viewBox="0 0 24 24" className="flex-1 h-9 ">
                                <path d={siApplemusic.path} fill="currentColor"/>
                            </svg>
                            
                            Apple Music
                            <ArrowUpRight />
                        </a>
                    </div>

                    <div
                        className="
                            flex items-center justify-center text-xl md:text-4xl w-full hover:text-[#FF0000] rounded-lg cursor-pointer p-5

                            dark:bg-zinc-800/50
                            bg-zinc-300/20
                            border-2
                            border-zinc-400/30
                            dark:border-zinc-700/30
                        "
                    >
                        <a
                            href="https://music.youtube.com/@budbebol"
                            target="_blank"
                            className="flex items-center gap-2"
                        >
                            <svg viewBox="0 0 24 24" className="flex-1 h-9 ">
                                <path d={siYoutubemusic.path} fill="currentColor"/>
                            </svg>
                            
                            YouTube Music
                            <ArrowUpRight />
                        </a>
                    </div>
                </div>
            </div>

            {/* <a
                href=""
                className="
                    flex items-center gap-1
                    block w-fit
                    mx-auto p-3

                    bg-orange-600
                    hover:bg-orange-600/0
                    hover:bg-none hover:bg-orange-600/0

                    border border-orange-600

                    text-white hover:text-orange-600

                    rounded-lg transition
                    
                    duration-300
                "
            >
                <Headphones />
                Слушать на любой площадке
            </a> */}

            {/* <Link
                href={'/portfolio'}
                className="block w-fit mx-auto bg-orange-600/90 text-white p-3 rounded-lg"
            >
                Смотреть все работы
            </Link> */}
        </section>
    )
}

// https://open.spotify.com/artist/2jNGmO9NCjidn9KI6yysdU
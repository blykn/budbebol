const sw = [
    {
        id: 1,
        number: "01",
        type: 'video',
        title: "bexenze - 24/7",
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
    }
]

export default function SelectedWork(){
    return(
        <div className="w-full">
            <h2 className="text-center font-bold text-4xl md:text-7xl">
                Избранные <br /> работы
            </h2>

            <div className="p-4 space-y-3">
                {
                    sw.map(item=>(
                        <div
                            key={item.id}
                            className={
                                `flex flex-col max-w-7xl mx-auto gap-3 p-4

                                rounded-2xl

                                border-5
                                border-zinc-400/30
                                dark:border-zinc-700/30

                                bg-zinc-400/20
                                dark:bg-zinc-800/50
                                
                                ${
                                    item.id % 2 !== 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`
                            }
                        >
                            <iframe
                                src={item.link}
                                title="YouTube video player"
                                className="w-full aspect-video rounded-lg mx-auto overflow-hidden" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex flex-row gap-2 md:flex-col text-2xl">
                                    <h3 className="md:text-7xl text-orange-600">{item.number}</h3>
                                    <h3 className="md:text-4xl dark:text-zinc-200 text-zinc-800">{item.title}</h3>
                                </div>
                                <p className="border border-zinc-400 dark:border-zinc-700 rounded-md w-fit p-1 text-xs">{item.date}</p>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
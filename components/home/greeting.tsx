export default function Greeting(){

    return(
        <div className="flex flex-col items-center justify-center gap-3 min-h-dvh">
            <h2 className="bg-orange-600/5 border border-orange-600/10 rounded-md p-3 text-orange-600 text-xs">
                Almaty | 727
            </h2>
            <h1 className="font-bold text-4xl md:text-8xl text-center">
                ТВОРЧЕСКое <br /> объединение <br />
                <span className="text-orange-600">bud bebol</span>
            </h1>
            <div
                className="
                    flex flex-col md:flex-row
                    items-center
                "
            >
                <h2>
                    Создавайте.
                </h2>
                <h2>
                    Сотрудничайте.
                </h2>
                <h2>
                    Монетизируйте.
                </h2>
            </div>
            <div
                className="
                    flex flex-col md:flex-row gap-3
                "
            >
                <button
                    className="
                        bg-orange-600 p-3 hover:bg-orange-600/0 border border-orange-600 hover:text-orange-600
                        rounded-md transition text-white
                    "
                >
                    Смотреть наши работы
                </button>
                <button
                    className="
                        border border-border hover:border-orange-600 hover:text-orange-600
                        rounded-md hover:transition p-3
                    "
                >
                    Заказать работу
                </button>
            </div>
        </div>
    )
}
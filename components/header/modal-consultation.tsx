import Dot from "../dot"

export default function Consultation(){
    return(
        <button
            className="
                hidden md:flex
                opacity-70 hover:opacity-100 cursor-pointer
                gap-1 items-center 
                border border-zinc-400 dark:border-zinc-800
                p-2 rounded-lg
            "
        >
            <Dot size={10} className="text-orange-600"/>
            Получить консультацию
        </button>
    )
}
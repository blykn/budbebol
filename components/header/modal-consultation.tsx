import Dot from "../dot"

export default function Consultation(){
    return(
        <button
            className="
                hidden md:flex
                opacity-70 transition hover:opacity-100 cursor-pointer
                gap-1 items-center 
                bg-zinc-950 border border-zinc-900 p-2 rounded-lg
            "
        >
            <Dot size={10} className="text-orange-600"/>
            Получить консультацию
        </button>
    )
}
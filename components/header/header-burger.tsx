import { Menu } from "lucide-react"

export default function HeaderBurger(){
    return(
        <button
            className="
                flex md:hidden
                opacity-70 transition hover:opacity-100 cursor-pointer
                bg-zinc-950 border border-zinc-900 p-3 rounded-lg
            "
        >
            <Menu size={24}/>
        </button>
    )
}
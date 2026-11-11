import { Moon, SunMedium } from "lucide-react"

export default function ThemeSwitch(){
    return(
        <button
            className="
                opacity-70 transition hover:opacity-100 cursor-pointer
                bg-zinc-950 border border-zinc-900  rounded-lg p-3 md:p-2
            "
        >
            <Moon className="size-6 md:size-4"/>
            {/* <SunMedium size={24}/> */}
        </button>
    )
}
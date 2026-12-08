'use client'

import { Moon, SunMedium } from "lucide-react"
import { useTheme } from 'next-themes'

export default function ThemeSwitch() {
    const { resolvedTheme, setTheme } = useTheme()

    return (
        <button
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            aria-label="Переключить тему"
            className="
                transition-[color] hover:text-orange-600/80
                cursor-pointer
                border border-zinc-400 dark:border-zinc-800
                rounded-lg p-3 md:p-2
            "
        >
            <span className="hidden dark:block">
                <SunMedium className="size-6 md:size-4" />
            </span>

            <span className="block dark:hidden">
                <Moon className="size-6 md:size-4" />
            </span>
        </button>
    )
}

// 'use client'
// import { Moon, SunMedium } from "lucide-react"
// import { useEffect, useState } from 'react'
// import { useTheme } from 'next-themes'

// export default function ThemeSwitch(){
//     const { resolvedTheme, setTheme } = useTheme()
//     const [mounted, setMounted] = useState(false)

//     useEffect(() => {
//         setMounted(true)
//     }, [])

//     if (!mounted) {
//         return null
//     }

//     return(
//         <button
//             onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
//             className="
//                 transition-[color] hover:text-orange-600/80
//                 cursor-pointer
//                 border border-zinc-400 dark:border-zinc-800 rounded-lg p-3 md:p-2
//             "
//         >
//             {
//                 resolvedTheme === 'dark'
//                 ? <SunMedium className="size-6 md:size-4"/>
//                 : <Moon className="size-6 md:size-4"/>
//             }
//         </button>
//     )
// }
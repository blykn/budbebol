import Link from "next/link"
import {navigation} from "@/lib/navigation"
import ThemeSwitch from "./theme-switch";
import { Play } from "lucide-react";
import CartButton from "./cart-button";

export default function HeaderNav(){
    return(
        <nav
          className="
            flex
            items-center uppercase
            tracking-wide text-xs gap-3
          "
        >
          {/* { //navigations.ts
            navigation.map(item=>{
              const Icon = item.icon;

              return(
                <Link
                  key={item.href}
                  href={item.href}
                  className="
                    flex items-center
                    hover:transition hover:text-orange-600/80
                    gap-1 p-3 md:p-2 border border-zinc-400 dark:border-zinc-800 rounded-lg
                  "
                >
                  <Icon size={16} className="size-6 md:size-4"/>
                  {item.name}
                </Link>
              )
            })
          } */}
          
          <a
            href="https://www.beatstars.com/bexenzewrld"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex items-center gap-1
              p-3 md:p-1

              rounded-lg border
              border-rose-500
              dark:border-rose-500
              text-rose-500

              hover:border-rose-500/70
              hover:text-rose-500/70
              transition-colors
              bg-rose-600/15
              shadow-[0_0_15px_rgba(199,0,54,0.7)]
            "
          >
            <div className="grid h-6 overflow-hidden">
              <div className="
                col-start-1 row-start-1
                flex flex-col
                transition-transform duration-300 ease-in-out
                group-hover:-translate-y-6
              ">
                <div className="flex h-6 shrink-0 items-center gap-1">
                  <Play className="size-6 md:size-4" />
                  Beats
                </div>

                <div className="flex h-6 shrink-0 items-center gap-1">
                  <Play className="size-6 md:size-4" />
                  Beats
                </div>
              </div>
            </div>
          </a>

          {/* <CartButton href={`/cart`}/> */}
          <ThemeSwitch />
        </nav>
    )
}
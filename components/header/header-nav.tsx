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
            tracking-wide text-xs gap-2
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
            className="
              p-3 md:p-2

              flex items-center gap-1
              hover:transition hover:text-orange-600/80

              rounded-lg
              border
              border-zinc-400
              dark:border-zinc-800
            "
          >
            <Play size={16} className="size-6 md:size-4"/>
            Beats
          </a>

          {/* <CartButton href={`/cart`}/> */}
          <ThemeSwitch />
        </nav>
    )
}
import Link from "next/link"
import { Images, AtSign, House, Info, ShoppingBag, BriefcaseBusiness} from 'lucide-react';
import {paths} from "@/lib/paths"


export default function HeaderNav(){
    return(
        <nav
          className="
            hidden md:flex
            items-center uppercase
            tracking-wide text-xs
          "
        >
          <Link
            href={paths.home}
            className="
              flex flex-col items-center
              hover:transition hover:text-orange-600/80
              gap-1  p-3
            "
          >
            <House size={16} />
            Главная
          </Link>

          <Link
            href={paths.portfolio}
            className="
              flex flex-col items-center
              hover:transition hover:text-orange-600/80
              gap-1  p-3
            "
          >
            <Images size={16}/>
            Портфолио
          </Link>

          <Link
            href={paths.services}
            className="
              flex flex-col items-center
              hover:transition hover:text-orange-600/80
              gap-1  p-3
            "
          >
            <BriefcaseBusiness size={16}/>
            Услуги
          </Link>

          <Link
            href={paths.merch}
            className="
              flex flex-col items-center
              hover:transition hover:text-orange-600/80
              gap-1  p-3
            "
          >
            <ShoppingBag size={16}/>
            Мерч
          </Link>

          <Link
            href={paths.contacts}
            className="
              flex flex-col items-center
              hover:transition hover:text-orange-600/80
              gap-1  p-3
            "
          >
            <AtSign size={16}/>
            Контакты
          </Link>

          <Link
            href={paths.about}
            className="
              flex flex-col items-center
              hover:transition hover:text-orange-600/80
              gap-1  p-3
            "
          >
            <Info size={16}/>
            О нас
          </Link>
        </nav>
    )
}
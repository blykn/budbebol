import Link from "next/link"
import Dot from "../dot";

export default function LangSwitch(){
    return(
        <div
          className="
            hidden md:flex
            lex items-center gap-2
          "
        >
          <div className="flex gap-3 border border-zinc-900 bg-zinc-950 rounded-lg p-1 items-center">
            <Link
              href={'/'}
              className="
                bg-orange-600/10 p-1 rounded-sm text-orange-600

              "
            >
              EN
            </Link>
            
            <Link href={'/'}
              className="
                opacity-70 transition hover:opacity-100 cursor-pointer
                p-1
              "
            >
              KZ
            </Link>

            <Link
              href={'/'}
              className="
                opacity-70 transition hover:opacity-100 cursor-pointer
                p-1
              "
            >
              RU
            </Link>

          </div>
        </div>
    )
}
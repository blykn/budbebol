'use client'
import Link from "next/link"
import { useState } from 'react'

export default function LangSwitch(){
  const langs = ['EN', 'KZ', 'RU']
  const [active, setActive] = useState('EN')
  return(
    <div
      className="
        flex gap-3 border border-zinc-400/70 dark:border-zinc-800/70
        rounded-lg p-1 items-center md:w-fit w-full justify-between"
      >
      {
        langs.map(
          lang=>(
            <Link
              key={lang}
              href={'/'}
              onClick={() => setActive(lang)}
              className={`
                ${
                  active === lang
                  ? 'bg-orange-600/10 p-1 rounded-sm text-orange-600 p-5 md:p-1'
                  : 'opacity-70 hover:opacity-100 cursor-pointer p-5 md:p-1 rounded-sm'
                } 
              `}
            >
              {lang}
            </Link>
          )
        )
      }
    </div>
  )
}
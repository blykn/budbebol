"use client";

import { useState, useEffect, Fragment } from "react";
import { createPortal } from "react-dom";
import { X, Menu } from "lucide-react";
import LangSwitch from "./lang-switch";
import {navigation} from "@/lib/navigation"
import Link from "next/link"

import { Transition, Dialog, TransitionChild, DialogPanel } from '@headlessui/react'

export default function HeaderBurger() {
  const [mounted, setMounted] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const openMobileMenu = () => setIsOpen(true);
  const closeMobileMenu = () => setIsOpen(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <button
        onClick={openMobileMenu}
        className="
          cursor-pointer rounded-lg border border-zinc-400 dark:border-zinc-800
          p-3 opacity-70
          hover:opacity-100"
      >
        <Menu size={24} />
      </button>

      <Transition show={isOpen}>
        <Dialog onClose={closeMobileMenu}
          className="
            relative z-50
            font-jetbrains font-light
          "
        
        >
          {/* <TransitionChild
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </TransitionChild> */}
          <TransitionChild
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-[100%]"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-[100%]"
          >
            <DialogPanel className="fixed bottom-0 left-0 right-0 top-0 flex h-full w-full flex-col bg-zinc-300 pb-6 dark:bg-zinc-900 overflow-y-auto ">
              <div className="p-4 font-disket">
                <div className="flex items-center">
                  <span className="text-5xl">Меню</span>
                  <button
                    className=" ml-auto  flex h-16 w-16 items-center justify-center rounded-md border border-neutral-200 text-black transition-colors dark:border-neutral-700 dark:text-white"
                    onClick={closeMobileMenu}
                    aria-label="Close mobile menu"
                  >
                    <X />
                  </button>
                </div>
                <ul className="text-4xl flex flex-col gap-5 mt-20">
                  {/* {
                    navigation.map(item=>{
                      const Icon = item.icon;

                      return(
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="
                              flex items-center
                              hover:transition hover:text-orange-600/80
                              gap-3 p-3
                            "
                          >
                            <Icon size={32} />
                            {item.name}
                          </Link>
                        </li>
                      )
                    })
                  } */}
                </ul>
              </div>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </>
  );
}
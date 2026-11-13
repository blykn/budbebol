"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Menu } from "lucide-react";
import LangSwitch from "./lang-switch";

export default function HeaderBurger() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="
          cursor-pointer rounded-lg border border-zinc-400 dark:border-zinc-800
          p-3 opacity-70 transition
          hover:opacity-100"
      >
        <Menu size={24} />
      </button>

      {mounted &&
        createPortal(
          <>
            {/* Overlay */}
            <div
              onClick={() => setIsOpen(false)}
              className={`
                fixed inset-0 z-[100] bg-black/90
                transition-opacity duration-300
                ${isOpen ? "visible opacity-100" : "invisible opacity-0"}
              `}
            />

            {/* Drawer */}
            <div className="pointer-events-none fixed inset-0 z-[101] overflow-hidden">
            <aside
            className={`
                font-disket
                pointer-events-auto absolute right-0 top-0
                h-dvh w-full p-6 text-white
                bg-black
                transition-transform duration-300
                ${isOpen ? "translate-x-0" : "translate-x-full"}
            `}
            >
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-bold">MENU</span>

                  <button onClick={() => setIsOpen(false)} aria-label="Close menu">
                    <X size={24} />
                  </button>
                </div>

                <nav className="mt-12 flex flex-col gap-8">
                  {["Главная", "Портфолио", "Услуги", "Мерч", "Контакты", "О нас"].map(
                    (item) => (
                      <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        onClick={() => setIsOpen(false)}
                        className="text-4xl transition-colors hover:text-purple-400 text-transparent [-webkit-text-stroke:1px_white]"
                      >
                        {item}
                      </a>
                    ),
                  )}
                </nav>
                <LangSwitch />
              </aside>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
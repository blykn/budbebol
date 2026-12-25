"use client";

import {
    Description,
    Dialog,
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
} from "@headlessui/react";
import { Check, LoaderCircle } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";
import { useState, useEffect } from "react";

import type { Status } from "@/types/form-status";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    status: Status;
    onCaptchaSuccess: (token: string) => Promise<void>;
};

export default function SendEmail({
    isOpen,
    onClose,
    status,
    onCaptchaSuccess,
}: Props) {

    return (
        <>
            <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className="
                    flex items-center justify-center gap-2
                    bg-orange-600 p-3
                    hover:bg-orange-600/0
                    border border-orange-600
                    hover:text-orange-600
                    rounded-md transition text-white w-full
                    disabled:opacity-70
                "
            >
                {status === "submitting" || status === "captcha" ? (  //status === "submitting" || "captcha"   <-----ОШИБКА СИНТАКСИСА
                    <>
                        <LoaderCircle className="animate-spin" size={20} />
                        Отправка...
                    </>
                ) : status === "success" ? (
                    <>
                        <Check size={20} />
                        Отправлено
                    </>
                ) : (
                    "Отправить"
                )}
            </button>

            <Dialog
                open={isOpen}
                onClose={onClose}
                className="relative z-50"
            >
                <DialogBackdrop className="fixed inset-0 bg-black/60" />

                <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                    <DialogPanel className="w-full max-w-lg space-y-5 rounded-xl bg-white p-8 shadow-xl">
                        <DialogTitle className="text-xl font-bold">
                            Проверка на робота
                        </DialogTitle>

                        <Description className="text-sm text-gray-500">
                            Пройдите проверку, чтобы отправить заявку.
                        </Description>

                        <Turnstile
                            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                            onSuccess={onCaptchaSuccess}
                        />
                    </DialogPanel>
                </div>
            </Dialog>
        </>
    );
}


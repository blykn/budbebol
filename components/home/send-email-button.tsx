"use client";

import { Check, LoaderCircle } from "lucide-react";

import { Turnstile } from "@marsidev/react-turnstile";

import { useState, useEffect } from "react";

import {
    Description,
    Dialog,
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
} from "@headlessui/react";

type Props = {
    isSubmitting: boolean;
    isSuccess: boolean;
    isOpen: boolean;
    onClose: () => void;
    onCaptchaSuccess: (token: string) => Promise<void>;
};

export default function SendEmail({
    isSubmitting,
    isSuccess,
    isOpen,
    onClose,
    onCaptchaSuccess,
}: Props) {
    const [captchaKey, setCaptchaKey] = useState(0);

    useEffect(() => {
        if (isOpen) {
            setCaptchaKey((prev) => prev + 1);
        }
    }, [isOpen]);

    const handleCaptchaSuccess = async (token: string) => {
        await onCaptchaSuccess(token);
    };

    return (
        <div>
            <button
                type="submit"
                disabled={isSubmitting}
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
                {isSubmitting ? (
                    <>
                        <LoaderCircle className="animate-spin" size={20} />
                        Отправка...
                    </>
                ) : isSuccess ? (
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

                        <div className="flex justify-center">
                            <Turnstile
                                key={captchaKey}
                                siteKey={
                                    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!
                                }
                                onSuccess={handleCaptchaSuccess}
                                onExpire={() => {
                                    console.log("CAPTCHA expired");
                                }}
                                onError={() => {
                                    console.error("CAPTCHA error");
                                }}
                            />
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="
                                w-full rounded-lg border border-zinc-300
                                px-4 py-2 text-zinc-700
                                hover:bg-zinc-100
                                disabled:opacity-50
                            "
                        >
                            Отмена
                        </button>
                    </DialogPanel>
                </div>
            </Dialog>
        </div>
    );
}
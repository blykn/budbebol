'use client'
import Link from "next/link"
import {  ShoppingCart } from "lucide-react";
import Badge from "./badge";
import { useCart } from "@/contexts/cart-provider";

type Props = {
    href: string
}

export default function CartButton({
    href
}: Props){
    const { productsAmountInBasket } = useCart();

    return(
        <Link
            href={'/cart'}
            className="
                relative
                p-3 md:p-2

                flex items-center justify-center gap-1
                hover:transition hover:text-orange-600/80

                rounded-lg
                border
                border-zinc-400
                dark:border-zinc-800
            "
        >
            <ShoppingCart size={16} className="size-6 md:size-4"/>
            <Badge amount={productsAmountInBasket}/>
        </Link>
    )
}
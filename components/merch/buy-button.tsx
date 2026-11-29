import { useEffect } from "react";
import { useCart } from "@/contexts/cart-provider";
import { Plus, Minus } from "lucide-react";

type Props = {
    id: string;
}

export default function BuyButton({id}:Props){
    const {
        currentAmount,
        addToBasket,
        removeFromBasket
    } = useCart();

    return(
        <>
            {
                currentAmount(id) === 0
                ?
                <button
                    onClick={()=>addToBasket(id)}
                    className="
                        mt-auto rounded-lg p-2 w-full
                        bg-orange-600 cursor-pointer hover
                        text-white
                    "
                >
                    Купить
                </button>
                :
                <div className="flex justify-between items-center">
                    <button
                        onClick={()=>removeFromBasket(id)}
                        className="
                            size-10 rounded-full bg-zinc-900 p-2
                        "
                    >
                        <Minus />
                    </button>
                    {currentAmount(id)}
                    <button
                        onClick={()=>addToBasket(id)}
                        className="
                            size-10 rounded-full bg-zinc-900 p-2
                        "
                    >
                        <Plus />
                    </button>
                </div>
            }
        </>
    )
}
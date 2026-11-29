'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { BasketItem } from '@/types/cartItem';
import type { Product } from "@/types/product"

type Props = {
    productsInBasket: BasketItem[]; //продукты из локалСторэдж (для корзины в хедере)
    setProductsInBasket: React.Dispatch<React.SetStateAction<BasketItem[]>>; //

    isBasketLoaded: boolean; //флаг загрузки
    productsAmountInBasket: number; //количество всех продуктов в корзине

    currentAmount: (id: string)=>number; //количество определенного товара (в карточке товара)
    addToBasket: (id: string)=>void; //увеличить количество определенного товара (в карточке товара)
    removeFromBasket: (id: string)=>void; //уменишь количество определенного товара (в карточке товара)

    removeItemFromBasket: (id: string)=>void; //удалить продукт из корзины(на странице корзины)
    calculateBasketTotal: ( //суммарная стоимость всех продуктов в корзине
        productsInBasket: BasketItem[],
        productsDB: Product[]
    )=>number;
}

const CartContext = createContext<Props | null>(null);

export default function CartProvider({
    children,
}: {
    children: React.ReactNode;
}){
    const [productsInBasket, setProductsInBasket] = useState<BasketItem[]>([]);
    const [isBasketLoaded, setIsBasketLoaded] = useState(false);

    useEffect(() => { //получить из локалСтор
        const saved = localStorage.getItem('basket');
        if (saved) {
            setProductsInBasket(JSON.parse(saved));
        }
        setIsBasketLoaded(true);
    }, []);

    useEffect(() => { //записать в локалСтор
        if (!isBasketLoaded) return;
        localStorage.setItem(
            'basket',
            JSON.stringify(productsInBasket)
        );
    }, [productsInBasket, isBasketLoaded]);

    const productsAmountInBasket = productsInBasket.reduce( //количество всех продуктов в корзине
        (total, item) => total + item.amount, 0
    );

    const currentAmount = (id: string)=>{ //количество определенного товара (в карточке товара)
        return productsInBasket.find(item => item.productId === id)?.amount ?? 0;
    }

    const addToBasket = (id: string)=>{ //увеличить количество определенного товара (в карточке товара)
        setProductsInBasket(prev=>{
            const existingItem = prev.find(item => item.productId === id);
            if (existingItem) {
                return prev.map(item =>
                    item.productId === id
                    ? { ...item, amount: item.amount + 1 }
                    : item
                );
            }

            return [
                ...prev,
                {
                    productId: id,
                    amount: 1,
                },
            ];
        })
    }
    const removeFromBasket = (id: string) => { //уменишь количество определенного товара (в карточке товара)
        setProductsInBasket(prev => {
        return prev
            .map(item => item.productId === id
                ? { ...item, amount: item.amount - 1 }
                : item
            )
            .filter(item => item.amount > 0);
        });
    };

    const removeItemFromBasket = (id:string)=>{ //удалить продукт из корзины(на странице корзины)
        setProductsInBasket(prev=>(
            prev.filter(item=>item.productId !== id)
        ))
    }
    const calculateBasketTotal = ( //суммарная стоимость всех продуктов в корзине
        productsInBasket: BasketItem[],
        products: Product[]
    )=>{
        return Math.trunc(
            productsInBasket.reduce((sum, itemInBasket)=>{
                const product = products.find((i)=>i.id === itemInBasket.productId)
                if(!product){
                    return sum
                }else{
                    sum = sum + product.price * itemInBasket.amount
                    return sum
                }
            }, 0) * 100
        ) / 100
    }
    
    return(
        <CartContext.Provider
            value={{
                productsInBasket,
                setProductsInBasket,
                isBasketLoaded,
                productsAmountInBasket,
                addToBasket,
                removeFromBasket,
                currentAmount,
                removeItemFromBasket,
                calculateBasketTotal
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useBasket must be used inside BasketProvider');
    }

    return context;
}
type BageProps = {
    amount: React.ReactNode;
}

export default function Badge({amount}: BageProps){
    return(
        <>
            {
                amount === 0
                ?
                <></>
                :
                <div
                    className="
                    absolute -bottom-1/2 -right-1/2 -translate-x-1/2 -translate-y-1/2
                    flex justify-center items-center
                    bg-rose-600 rounded-full size-5 rounded-full
                    text-white font-bold
                    "
                >
                    {
                        amount
                    }
                </div>
            }
        </>
    )
}
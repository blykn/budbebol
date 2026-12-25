"use server";

export async function verifyCaptcha(token: string): Promise<boolean> {
    try{
        const response = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    secret: process.env.TURNSTILE_SECRET_KEY,
                    response: token,
                }),
            }
        );
        if (!response.ok) {
            return false;
        }

        const result = await response.json();
        return result.success
    }catch(error){
        console.error("Error in verifyCaptcha:", error);
        return false;
    }
}
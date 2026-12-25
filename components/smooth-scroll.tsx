"use client";

import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollSync() {
    useLenis(ScrollTrigger.update);

    return null;
}

export default function SmoothScroll({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ReactLenis
            root
            options={{
                lerp: 0.1,
                smoothWheel: true,
                autoRaf: true,
            }}
        >
            <ScrollSync />
            {children}
        </ReactLenis>
    );
}
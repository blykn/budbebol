"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";


export default function Portfolio(){
    return(
        <div className="flex flex-1 items-center justify-center p-4 min-h-screen">
            portfolio
            <audio controls preload="none">
                <source src="/Dj Polina - Sunstroke.mp3" type="audio/mpeg" />
            </audio>
        </div>
    )
}

function LineSVG(){
    const pathRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        const path = pathRef.current;
        if (!path) return;

        const length = path.getTotalLength();

        gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
        });

        gsap.to(path, {
            strokeDashoffset: 0,
            duration: 3,
            ease: "power2.inOut",
        });
    }, []);

    return(
        <div>
            <svg
                className="w-full max-w-7xl"
                width="1501.9791"
                height="531.85071"
                viewBox="0 0 397.39864 140.71883"
                version="1.1"
                id="svg1"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    ref={pathRef}
                    style={{
                        fill: "none",
                        fillRule: "evenodd",
                        stroke: "#fffefe",
                        strokeWidth: 7,
                        strokeDasharray: "none",
                        strokeOpacity: 1
                    }}
                    d="m 47.616848,174.32608 c 1.076087,-17.48641 2.152173,-34.97282 18.69701,-38.4701 16.544837,-3.49728 48.558422,6.99456 75.595112,-17.35191 27.03669,-24.346466 49.09647,-83.531245 77.47827,-81.110048 28.38179,2.421198 63.08559,66.448378 101.01765,93.216038 37.93206,26.76766 79.09239,16.27581 120.25272,5.78396"
                    id="path20"
                    transform="translate(-44.123459,-33.822232)"
                />
            </svg>
        </div>
    )
}
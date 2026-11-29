"use client";
import { siSpotify, siYoutubemusic, siApplemusic } from "simple-icons"
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import { useEffect, useRef } from "react";
import gsap from "gsap";

const platforms = [
    {
        name: "Spotify",
        link: "https://open.spotify.com/artist/2jNGmO9NCjidn9KI6yysdU",
        icon: siSpotify,
        color: "#1ED760"
    },
    {
        name: "Apple Music",
        link: "https://music.apple.com/ru/artist/bexenze/1726659127",
        icon: siApplemusic,
        color: "#FA243C"
    },
    {
        name: "YouTube Music",
        link: "https://music.youtube.com/@budbebol",
        icon: siYoutubemusic,
        color: "#FF0000"
    },
]

const portfolio = [
    {
        id: 1,
        number: "01",
        type: 'video',
        title: "Bexenze - Ves",
        date: '27 окт. 2024',
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi fugit reiciendis adipisci consequatur facilis",
        link: "https://www.youtube.com/embed/DcsjvfHinLM?si=YkrJ0ftYnTu5djk3",
    },
    {
        id: 2,
        number: "02",
        type: "music",
        title: "Bexenze - Sen",
        date: '26 мая 2025',
        description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quasi fugit reiciendis adipisci consequatur facilis",
        link: "https://www.youtube.com/embed/viWfWPTMHuI?si=mIie4xTigs2Inhx7"
    }
]


export default function Portfolio(){
    return(
        <div className="flex flex-1 items-center justify-center p-4 min-h-screen flex-col">
            {/* <TabGroup>
                <TabList className="flex">
                    <Tab className="bg-rose-600">Музыка</Tab>
                    <Tab>Видео</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel>Content 1</TabPanel>
                    <TabPanel>Content 2</TabPanel>
                </TabPanels>
            </TabGroup> */}


            <div className="p-4 space-y-3 min-h-screen">
                {
                    portfolio.map(item=>(
                        <div
                            key={item.id}
                            className={
                                `flex flex-col max-w-7xl mx-auto gap-3 p-4

                                rounded-2xl

                                border-5
                                border-zinc-400/30
                                dark:border-zinc-700/30

                                bg-zinc-400/20
                                dark:bg-zinc-800/50
                                
                                ${
                                    item.id % 2 !== 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`
                            }
                        >
                            <iframe
                                src={item.link}
                                title="YouTube video player"
                                className="w-full aspect-video rounded-lg mx-auto overflow-hidden" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                            <div className="flex flex-col gap-2 w-full">
                                <div className="flex flex-row gap-2 md:flex-col text-2xl">
                                    <h3 className="md:text-7xl text-orange-600">{item.number}</h3>
                                    <h3 className="md:text-4xl dark:text-zinc-200 text-zinc-800">{item.title}</h3>
                                </div>
                                <p className="border border-zinc-400 dark:border-zinc-700 rounded-md w-fit p-1 text-xs">{item.date}</p>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))
                }
            </div>

            {/* {platforms.map((platform) => (
                <a
                    key={platform.name}
                    href={platform.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:opacity-70 transition"
                >
                    <svg viewBox="0 0 24 24" className="w-9 h-9">
                        <path
                            d={platform.icon.path}
                            fill={platform.color}
                        />
                    </svg>
                    {platform.name}
                </a>
            ))} */}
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
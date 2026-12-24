"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, PointerEvent } from "react";
import { FaXmark } from "react-icons/fa6";
import LoopVideo from "~/components/LoopVideo";
import { hackathons, robots, type Hackathon, type Project } from "~/lib/projects";

type Item = Project | Hackathon;
type Open = (item: Item, e: MouseEvent<HTMLButtonElement>) => void;

const BRACKETS = [
    "left-4 top-4 border-l-2 border-t-2 -translate-x-3 -translate-y-3",
    "right-4 top-4 border-r-2 border-t-2 translate-x-3 -translate-y-3",
    "bottom-4 left-4 border-b-2 border-l-2 -translate-x-3 translate-y-3",
    "bottom-4 right-4 border-b-2 border-r-2 translate-x-3 translate-y-3",
];

const SHAPES = { tall: "aspect-[4/5] lg:aspect-auto lg:h-full", classic: "aspect-[4/3]", wide: "aspect-video" };

interface CardProps {
    item: Item;
    index: number;
    onOpen: Open;
    sizes: string;
    /** Keep the title under the media at every size, for cards too small to carry it on top. */
    captionBelow?: boolean;
    className?: string;
}

function Card({ item, index, onOpen, sizes, captionBelow = false, className = "" }: CardProps) {
    const tilt = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        e.currentTarget.style.transform = `perspective(1200px) rotateX(${y * -9}deg) rotateY(${x * 9}deg) scale(1.02)`;
    };

    return (
        <div className={`enter ${className}`} style={{ animationDelay: `${0.5 + index * 0.14}s` }}>
            <div className="floaty h-full" style={{ animationDelay: `${index * -2.3}s`, animationDuration: `${8 + index * 1.1}s` }}>
                <div
                    onPointerMove={tilt}
                    onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
                    className="card group relative h-full overflow-hidden rounded-2xl bg-white/10 transition-[transform,box-shadow] duration-500 ease-out hover:shadow-[0_30px_90px_-20px_rgb(var(--glow)/0.6)] motion-reduce:!transform-none"
                    style={{ "--glow": item.glow } as CSSProperties}
                >
                    <div className={`relative ${SHAPES[item.shape ?? "wide"]}`}>
                        {item.loop ? (
                            <LoopVideo
                                media={item.loop}
                                label={item.mediaLabel}
                                className="h-full w-full"
                                videoClassName={item.shape === "tall" ? "object-top" : ""}
                                buttonClassName={captionBelow ? "bottom-5 right-5" : item.shape === "classic" ? "left-6 top-6" : "right-6 top-6"}
                            />
                        ) : (
                            <Image src={item.image!} alt={item.mediaLabel} fill sizes={sizes} className="object-cover" />
                        )}
                    </div>
                    <div
                        className={`pointer-events-none flex items-center justify-between gap-4 p-5 ${captionBelow ? "" : "sm:absolute sm:inset-x-0 sm:bottom-0 sm:items-end sm:bg-gradient-to-t sm:from-black/90 sm:via-black/40 sm:to-transparent sm:p-8 sm:pt-20"}`}
                    >
                        <div>
                            <h3 className={`display text-2xl ${captionBelow ? "" : "sm:text-3xl"}`}>{item.title}</h3>
                            {"host" in item && (
                                <>
                                    <p className="mt-2 font-medium">{item.host}</p>
                                    <p className="text-sunset">{item.result}</p>
                                </>
                            )}
                        </div>
                        <span className="rounded-full border border-white/40 bg-black/30 px-4 py-2 text-sm font-medium transition-colors group-hover:bg-white group-hover:text-black">
                            Explore
                        </span>
                    </div>
                    {BRACKETS.map((b) => (
                        <span key={b} aria-hidden className={`bracket ${b}`} />
                    ))}
                    <button
                        type="button"
                        onClick={(e) => onOpen(item, e)}
                        aria-label={`Explore ${item.title}`}
                        aria-haspopup="dialog"
                        className="absolute inset-0 z-10 rounded-2xl focus-visible:-outline-offset-4"
                    />
                </div>
            </div>
        </div>
    );
}

/** YouTube player that stays hidden behind the card's own footage until it is really playing. */
function YouTube({ item }: { item: Item }) {
    const frame = useRef<HTMLIFrameElement>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const onMessage = (e: MessageEvent) => {
            if (e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
            // Player state 1 is "playing".
            if (/"playerState":1\b/.test(e.data) || /"onStateChange","info":1\b/.test(e.data)) setReady(true);
        };
        window.addEventListener("message", onMessage);
        // If autoplay is blocked, hand over the player anyway so it can be started by hand.
        const fallback = window.setTimeout(() => setReady(true), 5000);
        return () => {
            window.removeEventListener("message", onMessage);
            window.clearTimeout(fallback);
        };
    }, []);

    const poster = item.loop ? `/assets/${item.loop}.jpg` : item.image!;
    return (
        <div className="relative aspect-video w-full overflow-hidden">
            {item.loop ? (
                <video src={`/assets/${item.loop}.mp4`} poster={poster} autoPlay muted loop playsInline aria-hidden className={`h-full w-full object-cover ${item.shape === "classic" ? "object-top" : ""}`} />
            ) : (
                <Image src={poster} alt="" fill sizes="56rem" className="object-cover" />
            )}
            <iframe
                ref={frame}
                onLoad={() =>
                    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1 }), "https://www.youtube-nocookie.com")
                }
                className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "" : "pointer-events-none opacity-0"}`}
                src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&mute=1&rel=0&playsinline=1&enablejsapi=1`}
                title={`${item.title} video`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
            />
        </div>
    );
}

function Media({ item }: { item: Item }) {
    if (item.youtubeId) return <YouTube item={item} />;
    if (item.videoFile)
        return (
            <video
                src={item.videoFile}
                aria-label={item.mediaLabel}
                autoPlay
                muted
                controls
                playsInline
                className="mx-auto max-h-[60svh] w-full bg-black object-contain"
            />
        );
    return <Image src={item.image!} alt={item.mediaLabel} width={1600} height={900} sizes="56rem" className="h-auto w-full" />;
}

export default function ProjectGallery() {
    const dialog = useRef<HTMLDialogElement>(null);
    const [item, setItem] = useState<Item | null>(null);

    // The dialog opens as a circle growing out of the spot that was clicked.
    const open: Open = useCallback((next, e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const fromKeyboard = e.detail === 0;
        const x = fromKeyboard ? r.left + r.width / 2 : e.clientX;
        const y = fromKeyboard ? r.top + r.height / 2 : e.clientY;
        dialog.current?.style.setProperty("--x", `${x}px`);
        dialog.current?.style.setProperty("--y", `${y}px`);
        setItem(next);
    }, []);

    useEffect(() => {
        if (!item) return;
        dialog.current?.showModal();
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = "";
        };
    }, [item]);

    const close = useCallback(() => {
        const el = dialog.current;
        if (!el || el.classList.contains("closing")) return;
        const finish = () => {
            el.classList.remove("closing");
            el.close();
            setItem(null);
        };
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
        el.classList.add("closing");
        window.setTimeout(finish, 300);
    }, []);

    const card = (p: Item, i: number, sizes: string, props?: Partial<CardProps>) => (
        <Card key={p.id} item={p} index={i} onOpen={open} sizes={sizes} {...props} />
    );
    const [hexapod, darrow, chess, water, iot] = robots as [Project, Project, Project, Project, Project];

    return (
        <>
            <section aria-label="Robots" className="gutter grid gap-8 pb-28 lg:grid-cols-12 lg:gap-10">
                <div className="space-y-8 lg:col-span-7 lg:space-y-10">
                    {card(hexapod, 0, "(min-width: 1024px) 58vw, 100vw")}
                    {card(iot, 2, "(min-width: 1024px) 58vw, 100vw")}
                    {card(water, 4, "(min-width: 1024px) 58vw, 100vw")}
                </div>
                <div className="flex flex-col gap-8 lg:col-span-5 lg:gap-10">
                    {card(darrow, 1, "(min-width: 1024px) 42vw, 100vw", { className: "flex-1" })}
                    {card(chess, 3, "(min-width: 1024px) 42vw, 100vw")}
                </div>
            </section>

            <section id="hackathons" className="gutter pb-32">
                <h2 className="display text-5xl lg:text-7xl">3x hackathon winner</h2>
                <div className="mt-12 grid gap-8 lg:grid-cols-3">
                    {hackathons.map((h, i) => card(h, i, "(min-width: 1024px) 33vw, 100vw", { captionBelow: true }))}
                </div>
            </section>

            <dialog
                ref={dialog}
                aria-labelledby="portal-title"
                onCancel={(e) => {
                    e.preventDefault();
                    close();
                }}
                onClick={(e) => e.target === e.currentTarget && close()}
                className="portal m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent text-white"
            >
                {item && (
                    <div
                        className="mx-auto my-6 w-[min(56rem,calc(100%-2rem))] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_0_140px_-30px_rgb(var(--glow)/0.7)] sm:my-12"
                        style={{ "--glow": item.glow } as CSSProperties}
                    >
                        <Media item={item} />
                        <div className="relative p-6 sm:p-10">
                            <button
                                type="button"
                                onClick={close}
                                aria-label="Close"
                                className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-lg transition-colors hover:bg-white hover:text-black sm:right-8 sm:top-8"
                            >
                                <FaXmark aria-hidden />
                            </button>
                            <h2 id="portal-title" className="display pr-14 text-3xl sm:text-4xl">
                                {item.title}
                            </h2>
                            {"host" in item && (
                                <p className="mt-2 font-medium">
                                    {item.host}, <span className="text-sunset">{item.result}</span>
                                </p>
                            )}
                            <p className="mt-2 text-haze">{item.context}</p>
                            <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
                                {item.description.map((d) => (
                                    <p key={d}>{d}</p>
                                ))}
                            </div>
                            {item.links.length > 0 && (
                                <ul className="mt-8 flex flex-wrap gap-3">
                                    {item.links.map(({ label, href }) => (
                                        <li key={href}>
                                            <a className="btn" href={href}>
                                                {label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                )}
            </dialog>
        </>
    );
}

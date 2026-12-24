"use client";

import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa6";

interface LoopVideoProps {
    media: string;
    label: string;
    className?: string;
    buttonClassName?: string;
    videoClassName?: string;
}

/** Silent loop that plays while on screen, unless the visitor paused it or prefers reduced motion. */
export default function LoopVideo({ media, label, className = "", buttonClassName = "right-3 top-3", videoClassName = "" }: LoopVideoProps) {
    const ref = useRef<HTMLVideoElement>(null);
    const wantsPlay = useRef(true);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        wantsPlay.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting && wantsPlay.current) {
                    // Browsers may refuse autoplay (e.g. low power mode); the play button still works.
                    video.play().catch(() => undefined);
                } else {
                    video.pause();
                }
            },
            { threshold: 0.2 },
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    const toggle = () => {
        const video = ref.current;
        if (!video) return;
        wantsPlay.current = video.paused;
        if (video.paused) video.play().catch(() => undefined);
        else video.pause();
    };

    return (
        <div className={`relative overflow-hidden ${className}`}>
            <video
                ref={ref}
                src={`/assets/${media}.mp4`}
                poster={`/assets/${media}.jpg`}
                aria-label={label}
                muted
                loop
                playsInline
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                className={`absolute inset-0 h-full w-full object-cover ${videoClassName}`}
            />
            <button
                type="button"
                onClick={toggle}
                aria-label={`${playing ? "Pause" : "Play"} video: ${label}`}
                className={`absolute z-20 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-sm text-white transition-colors hover:bg-black ${buttonClassName}`}
            >
                {playing ? <FaPause aria-hidden /> : <FaPlay aria-hidden className="translate-x-px" />}
            </button>
        </div>
    );
}

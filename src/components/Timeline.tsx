"use client";

import { useEffect, useRef } from "react";

/** Vertical line that draws itself with the scroll, filling each chapter's joint as it gets there. */
export default function Timeline({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLOListElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let frame = 0;
        const update = () => {
            frame = 0;
            const reached = window.innerHeight * 0.6;
            const box = el.getBoundingClientRect();
            el.style.setProperty("--drawn", String(Math.min(Math.max((reached - box.top) / box.height, 0), 1)));
            el.querySelectorAll("[data-joint]").forEach((j) =>
                j.toggleAttribute("data-reached", j.getBoundingClientRect().top < reached),
            );
        };
        const queue = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("resize", queue);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", queue);
            window.removeEventListener("resize", queue);
        };
    }, []);

    return (
        <ol ref={ref} className="relative ml-2 border-l-2 border-white/20">
            <li aria-hidden className="absolute -left-0.5 top-0 h-full w-0.5 origin-top bg-sunset" style={{ transform: "scaleY(var(--drawn, 0))" }} />
            {children}
        </ol>
    );
}

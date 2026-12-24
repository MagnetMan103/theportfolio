"use client";

import { useEffect, useRef } from "react";

/** Eases content in the first time it scrolls into view. Content already on screen is left alone. */
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add("reveal-pre");
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                el.classList.add("reveal-in");
                el.classList.remove("reveal-pre");
                observer.disconnect();
            },
            { rootMargin: "0px 0px -12% 0px" },
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            el.classList.remove("reveal-pre");
        };
    }, []);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}

"use client";

import { useRef, useState, useCallback } from "react";
import type { CSSProperties, MouseEvent } from "react";
import type { FlowProject } from "~/lib/flowProjects";

interface FlowBoxProps {
    project: FlowProject;
    index: number;
    baseDelay: number;
    onOpen: (project: FlowProject, origin: { x: number; y: number }) => void;
}

export default function FlowBox({ project, index, baseDelay, onOpen }: FlowBoxProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [hover, setHover] = useState(false);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
        const el = cardRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: px * 14, y: py * -14 });
    }, []);

    const handleLeave = useCallback(() => {
        setHover(false);
        setTilt({ x: 0, y: 0 });
    }, []);

    const handleOpen = useCallback(
        (e: MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            onOpen(project, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
        },
        [onOpen, project],
    );

    const wrapperStyle = {
        "--t": project.position.top,
        "--l": project.position.left,
        "--w": project.position.width,
        animationDelay: `${baseDelay + index * 0.25}s`,
    } as CSSProperties;

    const floatyStyle = {
        "--rot": project.position.rotate,
        animationDelay: `${index * 0.7}s`,
        animationDuration: `${7 + index * 1.3}s`,
    } as CSSProperties;

    return (
        <div
            className="flow-box fade-in-up mx-auto mb-14 w-full max-w-md last:mb-0 lg:mx-0 lg:mb-0"
            style={wrapperStyle}
        >
            <div className="floaty" style={floatyStyle}>
                <div
                    ref={cardRef}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setHover(true)}
                    onMouseLeave={handleLeave}
                    className="group relative aspect-video w-full overflow-hidden rounded-[2rem] bg-neutral-900"
                    style={{
                        transform: `perspective(1200px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${hover ? 1.05 : 1})`,
                        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease",
                        boxShadow: hover
                            ? `0 30px 70px -20px ${project.glow}, 0 0 0 1px rgba(255,255,255,0.12)`
                            : `0 15px 40px -20px rgba(0,0,0,0.5)`,
                    }}
                >
                    <iframe
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${project.youtubeId}&controls=0&modestbranding=1&rel=0&showinfo=0`}
                        title={project.title}
                        allow="autoplay; encrypted-media"
                        loading="lazy"
                    />

                    <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-70`} />
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    <div className="relative flex h-full flex-col justify-end p-6 pr-28">
                        <h3 className="text-2xl font-bold text-white drop-shadow-sm md:text-3xl">
                            {project.title}
                        </h3>
                    </div>

                    <button
                        onClick={handleOpen}
                        className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/25"
                    >
                        Explore
                        <span aria-hidden>&rarr;</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

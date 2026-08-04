"use client";

import { useEffect } from "react";
import type { CSSProperties } from "react";
import type { FlowProject } from "~/lib/flowProjects";

interface ProjectPortalProps {
    project: FlowProject | null;
    origin: { x: number; y: number };
    closing: boolean;
    onClose: () => void;
}

export default function ProjectPortal({ project, origin, closing, onClose }: ProjectPortalProps) {
    useEffect(() => {
        if (!project) return;
        document.body.style.overflow = "hidden";
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKey);
        };
    }, [project, onClose]);

    if (!project) return null;

    const overlayStyle = {
        "--x": `${origin.x}px`,
        "--y": `${origin.y}px`,
    } as CSSProperties;

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-8 ${
                closing ? "portal-out" : "portal-in"
            }`}
            style={overlayStyle}
            onClick={onClose}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className={`relative my-auto w-full max-w-3xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-neutral-900 bg-gradient-to-br shadow-2xl ${project.accent}`}
            >
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                    &#10005;
                </button>

                <div className="relative aspect-video w-full bg-black">
                    <iframe
                        className="absolute inset-0 h-full w-full"
                        src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&mute=1&rel=0&modestbranding=1`}
                        title={project.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    />
                </div>

                <div className="max-h-[45vh] overflow-y-auto p-6 text-white md:p-10">
                    <h2 className="text-3xl font-bold md:text-4xl">{project.title}</h2>

                    {(project.posterLink ?? project.reportLink) && (
                        <div className="mt-4 flex flex-wrap gap-3">
                            {project.posterLink && (
                                <a
                                    href={project.posterLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/25"
                                >
                                    View Poster
                                </a>
                            )}
                            {project.reportLink && (
                                <a
                                    href={project.reportLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/25"
                                >
                                    Engineering Report
                                </a>
                            )}
                        </div>
                    )}

                    <div className="mt-6 space-y-4 text-white/85">
                        {project.description.map((paragraph) => (
                            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

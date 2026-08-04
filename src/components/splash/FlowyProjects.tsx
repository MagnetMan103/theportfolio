"use client";

import { useCallback, useState } from "react";
import { flowProjects, type FlowProject } from "~/lib/flowProjects";
import FlowBox from "~/components/splash/FlowBox";
import ProjectPortal from "~/components/splash/ProjectPortal";

// Gives the "Hi, I'm Alan Munschy" intro time to finish (and the videos time
// to start buffering off-screen) before the project boxes fade in.
const CARDS_BASE_DELAY = 1.3;

export default function FlowyProjects() {
    const [active, setActive] = useState<FlowProject | null>(null);
    const [origin, setOrigin] = useState({ x: 0, y: 0 });
    const [closing, setClosing] = useState(false);

    const handleOpen = useCallback((project: FlowProject, o: { x: number; y: number }) => {
        setOrigin(o);
        setActive(project);
        setClosing(false);
    }, []);

    const handleClose = useCallback(() => {
        setClosing(true);
        window.setTimeout(() => {
            setActive(null);
            setClosing(false);
        }, 420);
    }, []);

    return (
        <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-12 lg:min-h-[1200px] lg:py-24">
            <div className="fade-in-up mb-16 text-center lg:mb-0" style={{ animationDelay: "1s" }}>
                <h2 className="text-4xl font-bold text-white md:text-5xl">
                    Here are some of my recent projects
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-white/60">
                    Click Explore to learn more about a project.
                </p>
            </div>

            <div className="flex flex-col items-center lg:block">
                {flowProjects.map((project, index) => (
                    <FlowBox
                        key={project.id}
                        project={project}
                        index={index}
                        baseDelay={CARDS_BASE_DELAY}
                        onOpen={handleOpen}
                    />
                ))}
            </div>

            <ProjectPortal project={active} origin={origin} closing={closing} onClose={handleClose} />
        </section>
    );
}

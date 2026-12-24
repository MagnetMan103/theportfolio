import Image from "next/image";
import Link from "next/link";
import Footer from "~/components/footer";
import Header from "~/components/header";
import Reveal from "~/components/Reveal";
import Words from "~/components/Words";
import { ROOTLINE_URL } from "~/lib/site";

const doors = [
    { href: "/projects", label: "Projects", src: "/assets/loop-hexapod.jpg", position: "" },
    { href: "/story", label: "My Story", src: "/profile.jpg", position: "object-[50%_25%]" },
];

interface Mark {
    logos: { src: string; w: number; h: number; alt: string; size: string }[];
    text: string;
}

// `size` balances the logos by eye: compact marks run taller than wide wordmarks.
const alan: Mark[] = [
    { logos: [{ src: "cornell", w: 398, h: 398, alt: "Cornell University", size: "h-[4.5rem]" }], text: "B.S. Mechanical Engineering" },
    {
        logos: [{ src: "entrepreneurs-first", w: 400, h: 400, alt: "Entrepreneurs First", size: "h-[4.5rem]" }],
        text: "Founder in Residence",
    },
    { logos: [{ src: "cupi", w: 140, h: 101, alt: "Cornell University", size: "h-12" }], text: "Physical Intelligence Club, Design Lead" },
    { logos: [{ src: "cuad", w: 594, h: 298, alt: "Cornell University", size: "h-12" }], text: "Autonomous Drone, Mechanical Team" },
    {
        logos: [
            { src: "bigredhacks", w: 1790, h: 947, alt: "Big Red Hacks", size: "h-12" },
            { src: "rcareworld", w: 230, h: 308, alt: "EmPRISE Lab", size: "h-12" },
        ],
        text: "3x Hackathon Winner",
    },
    { logos: [{ src: "crane", w: 799, h: 322, alt: "Crane", size: "h-11" }], text: "Design Engineering Intern" },
    { logos: [{ src: "fluid-lab", w: 632, h: 242, alt: "Cornell Bio-Inspired Fluid Lab", size: "h-14" }], text: "Robotics Researcher" },
    { logos: [{ src: "valedictorian", w: 301, h: 279, alt: "Columbus", size: "h-12" }], text: "Valedictorian, Class\u00a0of\u00a02023" },
];

function Marks({ marks, className }: { marks: Mark[]; className: string }) {
    return (
        <ul className={`grid gap-x-8 gap-y-12 ${className}`}>
            {marks.map(({ logos, text }) => (
                <li key={text}>
                    <div className="flex h-[4.5rem] items-center gap-4">
                        {logos.map(({ src, w, h, alt, size }) => (
                            <Image key={src} src={`/assets/logos/${src}.png`} alt={alt} width={w} height={h} className={`w-auto ${size}`} />
                        ))}
                    </div>
                    <p className="mt-4 max-w-[12rem] leading-snug">{text}</p>
                </li>
            ))}
        </ul>
    );
}

export default function HomePage() {
    return (
        <>
            <div className="relative lg:min-h-[min(100svh,64rem)]">
                <Header />
                <main className="gutter relative z-10 pt-12 lg:flex lg:min-h-[calc(min(100svh,64rem)-5rem)] lg:w-[58%] lg:flex-col lg:justify-center lg:pb-24 lg:pt-0">
                    <h1 className="display text-[clamp(3rem,6.6vw,7rem)]">
                        <Words text="I'm Alan Munschy" />
                    </h1>
                    <p className="enter mt-7 max-w-[32rem] text-xl leading-relaxed lg:text-2xl lg:leading-relaxed" style={{ animationDelay: "0.5s" }}>
                        Co-founder and CTO of{" "}
                        <a className="link" href={ROOTLINE_URL}>
                            Rootline Robotics
                        </a>
                        , building robots to help with the back-breaking work in agriculture.
                    </p>
                    <div className="enter mt-10 grid w-fit gap-3 min-[375px]:grid-cols-2" style={{ animationDelay: "0.75s" }}>
                        {doors.map(({ href, label, src, position }) => (
                            <Link key={href} href={href} className="door group">
                                <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
                                    <Image
                                        src={src}
                                        alt=""
                                        fill
                                        sizes="6rem"
                                        className={`object-cover transition-transform duration-500 group-hover:scale-110 ${position}`}
                                    />
                                </span>
                                {label}
                            </Link>
                        ))}
                    </div>
                </main>
                <div className="hero-photo relative mt-12 aspect-[4/5] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[58%]">
                    <div className="expose absolute inset-0">
                        <Image
                            src="/assets/rootline-arm.jpg"
                            alt="Rootline's robot arm reaching into a dormant grapevine with pruning shears at sunset"
                            fill
                            priority
                            sizes="(min-width: 1024px) 58vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                    <div aria-hidden className="absolute inset-x-0 top-0 hidden h-44 bg-gradient-to-b from-black via-black/60 to-transparent lg:block" />
                </div>
            </div>

            <section aria-label="Alan's background" className="gutter py-16 lg:pb-32 lg:pt-24">
                <Reveal>
                    <Marks marks={alan} className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" />
                </Reveal>
            </section>
            <Footer />
        </>
    );
}

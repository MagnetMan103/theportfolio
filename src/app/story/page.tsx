import { type Metadata } from "next";
import Image from "next/image";
import Footer from "~/components/footer";
import Header from "~/components/header";
import LoopVideo from "~/components/LoopVideo";
import Reveal from "~/components/Reveal";
import Timeline from "~/components/Timeline";
import Words from "~/components/Words";
import { ROOTLINE_URL } from "~/lib/site";

export const metadata: Metadata = {
    title: "My Story | Alan Munschy",
    description: "How Alan Munschy went from Founder Camp in Miami to building Rootline Robotics.",
};

function Chapter({ title, children, media }: { title: string; children: React.ReactNode; media?: React.ReactNode }) {
    return (
        <li className="relative pb-20 pl-8 last:pb-0 lg:pb-32 lg:pl-16">
            <span aria-hidden data-joint className="absolute -left-[8px] top-3 h-3.5 w-3.5 rounded-full border-2 border-white bg-black lg:top-5" />
            <Reveal className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
                <div>
                    <h2 className="display text-3xl lg:text-5xl">{title}</h2>
                    <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed text-white/85">{children}</div>
                </div>
                {media}
            </Reveal>
        </li>
    );
}

interface PhotoProps {
    src: string;
    alt: string;
    w: number;
    h: number;
    caption?: string;
    badge?: { src: string; alt: string };
}

function Photo({ src, alt, w, h, caption, badge }: PhotoProps) {
    return (
        <figure>
            <div className="relative overflow-hidden rounded-2xl">
                <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto max-h-[36rem] w-full object-cover" />
                {badge && (
                    <Image
                        src={badge.src}
                        alt={badge.alt}
                        width={400}
                        height={400}
                        sizes="6rem"
                        className="absolute bottom-0 right-0 size-14 rounded-tl-2xl lg:size-24"
                    />
                )}
            </div>
            {caption && <figcaption className="mt-3 text-sm text-haze">{caption}</figcaption>}
        </figure>
    );
}

const clubSlices = [
    {
        src: "/assets/club-package-drone.jpg",
        alt: "Package drone with carbon fiber plates and red propeller guards",
        className: "aspect-[3/4] lg:aspect-auto",
        sizes: "(min-width: 1024px) 15vw, 45vw",
    },
    {
        src: "/assets/club-hexapod-leg.jpg",
        alt: "Hand holding a black hexapod leg driven by a four-bar linkage",
        className: "order-first col-span-2 aspect-square lg:order-none lg:col-span-1",
        sizes: "(min-width: 1024px) 25vw, 90vw",
    },
    {
        src: "/assets/club-darrow.jpg",
        alt: "Red and black octocopter in a grass field",
        className: "aspect-[3/4] lg:aspect-auto",
        sizes: "(min-width: 1024px) 15vw, 45vw",
    },
];

function ClubCollage() {
    return (
        <figure>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-[1fr_2.5fr_1fr] lg:gap-3">
                {clubSlices.map(({ src, alt, className, sizes }) => (
                    <div key={src} className={`relative overflow-hidden rounded-2xl ${className}`}>
                        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
                    </div>
                ))}
            </div>
            <figcaption className="mt-3 text-sm text-haze">
                Package carrying drone, 4 bar linkage hexapod leg, octocopter drone
            </figcaption>
        </figure>
    );
}

const labStills = [
    { src: "/assets/lab-apple-sensor.jpg", alt: "Black and white 3D-printed Apple Sensor box with gas sensors on top" },
    { src: "/assets/lab-debudder.jpg", alt: "Hand feeding a lavender stem into the debudder in the lab" },
    { src: "/assets/lab-water-robot.jpg", alt: "Bright green water sampling robot driving across a pond" },
];

function LabCollage() {
    return (
        <figure>
            <div className="grid grid-cols-3 gap-2 lg:gap-3">
                <LoopVideo
                    media="loop-hexapod"
                    label="Green six-legged robot carrying a plastic bottle over gravel"
                    className="col-span-3 aspect-video rounded-2xl"
                />
                {labStills.map(({ src, alt }) => (
                    <div key={src} className="relative aspect-square overflow-hidden rounded-2xl">
                        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 15vw, 30vw" className="object-cover" />
                    </div>
                ))}
            </div>
            <figcaption className="mt-3 text-sm text-haze">
                Autonomous trash collection hexapod, apple storage sensor, lavender debudder, water sampling robot
            </figcaption>
        </figure>
    );
}

export default function StoryPage() {
    return (
        <>
            <Header />
            <main className="gutter pb-28">
                <div className="grid items-start gap-10 pb-16 pt-14 lg:grid-cols-12 lg:pb-16 lg:pt-16">
                    <div className="lg:col-span-8">
                        <h1 className="display text-[clamp(2.75rem,6.4vw,6.5rem)]">
                            <Words text="From Miami to the vineyard" />
                        </h1>
                    </div>
                    <div className="enter lg:col-span-4" style={{ animationDelay: "0.5s" }}>
                        <Image
                            src="/profile.jpg"
                            alt="Alan Munschy outdoors in autumn"
                            width={899}
                            height={1152}
                            priority
                            sizes="(min-width: 1024px) 33vw, 100vw"
                            className="h-auto w-full max-w-sm rounded-2xl lg:ml-auto lg:max-w-[19rem]"
                        />
                    </div>
                </div>

                <Timeline>
                    <Chapter
                        title="Founder Camp"
                        media={
                            <Photo
                                src="/assets/founder-camp.jpg"
                                alt="Founder Camp students at round tables listening to a speaker, one with a hand raised"
                                w={1440}
                                h={720}
                                caption="Founder Camp 2023"
                                badge={{ src: "/assets/logos/founder-camp.png", alt: "Founder Camp logo" }}
                            />
                        }
                    >
                        <p>
                            I&apos;m from Miami, and my start in entrepreneurship was Founder Camp, run by Eliam Medina (YC alum).
                            My team&apos;s project, Turbo DMV, started from a problem I had: it was insanely difficult to get an
                            appointment at the DMV for my driving test. We made going to the DMV easy, with a service that grabs
                            an appointment for you. We got 40 customers and won the top prize.
                        </p>
                        <p>
                            Before Founder Camp, I was planning on becoming a lawyer. Afterward, I changed majors from Philosophy
                            to Mechanical Engineering, and I&apos;m so happy I did. There&apos;s so much to do in the world of
                            engineering.
                        </p>
                    </Chapter>

                    <Chapter
                        title="Cornell Project Teams"
                        media={
                            <ClubCollage />
                        }
                    >
                        <p>
                            I started on Cornell Autonomous Drone, where I learned a lot from incredibly ambitious people and made
                            up my own drones I wanted to build.
                        </p>
                        <p>
                            In 2026, I joined Cornell Physical Intelligence as a founding member and design lead. In our first year,
                            we grew into a large team of extremely dedicated students. Now they&apos;re building the hexapod for
                            ecological surveying and arm manipulation systems.
                        </p>
                    </Chapter>

                    <Chapter
                        title="Interning at Crane (Manufacturing Site)"
                        media={
                            <Photo
                                src="/assets/cobot-cnc.jpg"
                                alt="Collaborative robot arm holding a metal part beside an open CNC machine"
                                w={676}
                                h={453}
                                caption="Cobot for 5-axis CNC machine"
                            />
                        }
                    >
                        <p>
                            I was a design intern at Crane in 2025. I learned a lot about designing for manufacturability on a large
                            scale, working on updated assembly tools for new Gyrolok valve sizes.
                        </p>
                        <p>
                            What stuck with me was their cobots. They fully automated a manufacturing cell, using the cobot to
                            operate a 5-axis CNC. I enjoyed making drones, but this experience showed me how robots can do so much
                            more, and I decided I wanted to build robots that do useful tasks.
                        </p>
                    </Chapter>

                    <Chapter
                        title="Researching Environmental Robotics"
                        media={
                            <LabCollage />
                        }
                    >
                        <p>
                            I got to work under Cornell biorobotics professor Sunghwan Jung. Our mission was to build robots for
                            environmental use. I made a hexapod robot for collecting trash, a surface water robot for sampling
                            water, a sensor box for monitoring gases in apple storage units, and a lavender debudder. My hexapod
                            poster was accepted into the APS DFD conference.
                        </p>
                        <p>
                            With Dr. Jung, I was building robots for a purpose, and I got good at prototyping quickly for our
                            development partners.
                        </p>
                    </Chapter>

                    <Chapter
                        title="Rootline Robotics"
                        media={
                            <Photo
                                src="/assets/rootline-team.jpg"
                                alt="Alan with two Rootline Robotics teammates beside their robot in the workshop"
                                w={1400}
                                h={1353}
                                caption="Rootline team at our workshop"
                            />
                        }
                    >
                        <p>
                            In September 2026, I joined Rootline Robotics as co-founder and CTO, building robots to empower growers
                            with precision handling of their crop tasks.
                        </p>
                        <p>Every year it gets harder to farm sustainably. Advances in AI are making robots capable of the careful,
                            hands-on work that crops need, and we&apos;re excited to bring them to the field.</p>
                        <p>
                            <a className="btn btn-solid mt-2" href={ROOTLINE_URL}>
                                Visit Rootline Robotics
                            </a>
                        </p>
                    </Chapter>
                </Timeline>
            </main>
            <Footer />
        </>
    );
}

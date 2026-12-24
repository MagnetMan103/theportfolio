export interface Project {
    id: string;
    title: string;
    context: string;
    description: string[];
    /** Card visual: a silent loop (basename in /public/assets) or a still image. */
    loop?: string;
    image?: string;
    mediaLabel: string;
    /** Colour of the light the card throws, taken from the robot itself. */
    glow: string;
    /** Full video shown when the card opens. */
    youtubeId?: string;
    videoFile?: string;
    /** Card shape when it is not 16:9. */
    shape?: "tall" | "classic";
    links: { label: string; href: string }[];
}

export const robots: Project[] = [
    {
        id: "hexapod",
        title: "Trash collecting hexapod",
        context: "Senior design, Cornell Bio-Inspired Robotics Lab",
        description: [
            "A six-legged robot, built for under $1,000, that collects trash on its own in delicate places like mangrove beaches.",
            "It spots plastic bottles with computer vision, walks to them, picks them up with a robotic arm and carries them back to base. The arm can shake a bottle and read the slosh to work out how much water is inside, then empty it before heading home.",
        ],
        loop: "loop-hexapod",
        mediaLabel: "Green six-legged robot carrying a plastic bottle over gravel",
        glow: "44 194 133",
        youtubeId: "H4ViK3dYK4g",
        links: [
            { label: "Engineering report", href: "/hexapod/hex-writeup.pdf" },
            { label: "Poster", href: "/poster/poster.pdf" },
        ],
    },
    {
        id: "darrow",
        title: "Octocopter Drone",
        context: "Cornell University Autonomous Drone",
        description: [
            "An endurance filming drone with a modular, 3D-printed frame that makes repairs and design changes quick.",
            "I designed the frame. It weighs 60% less than off-the-shelf drone frames, and I checked its strength with CFD and FEA in SimScale.",
        ],
        loop: "loop-darrow",
        mediaLabel: "Red and black octocopter taking off from a field",
        glow: "255 92 66",
        videoFile: "/assets/darrow-octocopter.mp4",
        shape: "tall",
        links: [],
    },
    {
        id: "chess-arm",
        title: "Chess robot arm",
        context: "Personal project, funded by Cornell's Maker Lab",
        description: [
            "An arm that plays on a full-size tournament board. A neural network finds the pieces, then the camera guides the arm until the one it wants is centered in frame.",
            "It's still in progress. The first version's servos couldn't hold the arm at full reach, so I'm redesigning it around stepper motors with 25:1 cycloidal drives.",
        ],
        loop: "loop-chess",
        shape: "classic",
        mediaLabel: "Blue robotic arm placing a pawn on a chess board",
        glow: "64 120 255",
        youtubeId: "6gLky4dw8L0",
        links: [],
    },
    {
        id: "water-robot",
        title: "River sampling robot",
        context: "Summer 2026 research",
        description: [
            "A surface drone that collects microplastics and water samples from rivers. A vortex impeller pump funnels plastic into a mesh, and can run slowly enough to be safe for aquatic life.",
            "It carries a camera, IMU and GPS. If the onboard computer fails, the motors can still be driven by radio.",
        ],
        loop: "loop-water",
        mediaLabel: "Bright green robot driving across the water",
        glow: "190 240 70",
        youtubeId: "MtwlwMRFNNg",
        links: [],
    },
    {
        id: "iot-drone",
        title: "Air quality drone",
        context: "Built with Blueprint Geneva, a local nonprofit",
        description: [
            "Ground sensors only measure one spot, so we built a drone that can survey the air around a landfill's whole perimeter. It flies waypoint missions autonomously and logs what it measures.",
            "I helped choose the parts for a multirotor sized to carry 3 pounds for 30 minutes, assembled the frame and motors, and designed the green printed enclosure that shields the gas sensors from weather and propeller wash.",
        ],
        image: "/assets/iot-drone.jpg",
        mediaLabel: "Quadcopter with a green 3D-printed sensor enclosure on top",
        glow: "120 190 255",
        youtubeId: "IWSHV31vWG4",
        links: [],
    },
];

export interface Hackathon extends Project {
    result: string;
    host: string;
}

export const hackathons: Hackathon[] = [
    {
        id: "vividly",
        title: "Vividly",
        result: "1st place overall",
        host: "EmPRISE Lab",
        context: "RCareWorld Hackathon, April 2024",
        description: [
            "An app that helps people with Alzheimer's hold on to important moments. They save photos and events, and it tells them back as the story of their life.",
        ],
        image: "/assets/vividly.jpg",
        mediaLabel: "Three screens of the Vividly app: adding a memory, viewing it, and an AI-told story",
        glow: "70 200 140",
        links: [{ label: "Code", href: "https://github.com/MagnetMan103/Vividly" }],
    },
    {
        id: "nocturne",
        title: "Nocturne",
        result: "2nd place overall",
        host: "Big Red Hacks",
        context: "September 2024",
        description: [
            "Pick a mood, type how you feel, and the app generates a song to match. I built the mobile app in React Native.",
        ],
        image: "/BigRedHacks2024/BigRedHacks2.jpeg",
        mediaLabel: "Alan and teammates on stage with their prizes at Big Red Hacks 2024",
        glow: "230 110 230",
        youtubeId: "wMVuX9QJPM8",
        links: [
            { label: "Devpost", href: "https://devpost.com/software/nocturne-uytmso" },
            { label: "Code", href: "https://github.com/MagnetMan103/Nocturne" },
        ],
    },
    {
        id: "road-rage",
        title: "Road Rage",
        result: "Design track winner",
        host: "Big Red Hacks",
        context: "September 2025",
        description: [
            "A driving game with no controller. Your webcam tracks your hands, so you steer by holding an imaginary wheel, and a thumbs up starts the race.",
        ],
        loop: "loop-roadrage",
        mediaLabel: "Alan steering a car in Road Rage by holding up his hands to a webcam",
        glow: "255 150 70",
        youtubeId: "kskNUY8UvCo",
        links: [
            { label: "Play it", href: "https://roadrager.io" },
            { label: "Code", href: "https://github.com/MagnetMan103/cvdriver" },
        ],
    },
];

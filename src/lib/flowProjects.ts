export interface FlowProjectPosition {
    top: string;
    left: string;
    width: string;
    rotate: string;
}

export interface FlowProject {
    id: string;
    title: string;
    youtubeId: string;
    accent: string;
    glow: string;
    position: FlowProjectPosition;
    description: string[];
    posterLink?: string;
    reportLink?: string;
}

export const flowProjects: FlowProject[] = [
    {
        id: "hexapod",
        title: "Hexapod Trash Collecting Robot",
        youtubeId: "H4ViK3dYK4g",
        accent: "from-emerald-400/40 via-teal-500/25 to-transparent",
        glow: "rgba(16, 185, 129, 0.55)",
        position: { top: "24%", left: "2%", width: "46%", rotate: "-3deg" },
        description: [
            "My MAE senior design project at Cornell's Bio-Inspired Robotics Lab, built over two semesters. The goal: a hexapod robot for under $1,000 that can autonomously complete missions to collect trash in delicate environments like mangrove beaches.",
            "The robot performs autonomous operation: detecting plastic water bottles using computer vision,\n" +
            "navigating to detected targets, collecting them via a robotic arm, and tracks a designated base\n" +
            "station. The robot arm can also shake and measure the swishing motion of any fluid inside the\n" +
            "plastic bottle to determine how much water is in the bottle. The arm can then empty the bottle\n" +
            "and the robot can return to drop the bottle at a designated location.",
        ],
        posterLink: "/poster/poster.pdf",
        reportLink: "/hexapod/hex-writeup.pdf",
    },
    {
        id: "water-robot",
        title: "Water Robot",
        youtubeId: "MtwlwMRFNNg",
        accent: "from-sky-400/40 via-blue-500/25 to-transparent",
        glow: "rgba(56, 189, 248, 0.55)",
        position: { top: "28%", left: "52%", width: "42%", rotate: "2deg" },
        description: [
            "This water robot was my research project for Summer 2026. The goal is to have an adaptable surface water drone that can be used for collecting microplastics and water samples from rivers. The microplastic collection unit was made with a vortex impeller pump. The pump can funnel microplastics into a collection mesh while also operating at lower speeds to be safe for aquatic organisms. The sampling unit is composed of a standard pump and a water bag. \n",
            "The robot is equipped with autonomous capabilities. It has an onboard camera to see objects in the water. An IMU and GPS module is included to allow for stabilization and localization. The robot is equipped with a radio communication so the actuation motors can be controlled via radio if the onboard computer fails.\n"
        ],
    },
    {
        id: "iot-drone",
        title: "IoT Drone",
        youtubeId: "IWSHV31vWG4",
        accent: "from-fuchsia-400/40 via-purple-500/25 to-transparent",
        glow: "rgba(192, 132, 252, 0.55)",
        position: { top: "60%", left: "4%", width: "44%", rotate: "-2deg" },
        description: [
            "For my Internet of Things class, my team worked with a local nonprofit, Blueprint Geneva, to build an autonomous drone that monitors air quality around landfills. Stationary ground sensors can only measure one location, so we wanted to collect data around a landfill's entire perimeter. The goal was to run pre-planned routes and collect data on emissions, giving the community a clearer picture of the pollutants in their air.\n",
            "I focused on the hardware side of the project. I helped determine the components for a heavy-lift multirotor that could handle a 3-pound payload for a 30-minute flight, and then assembled our frame and motors. I also designed a 3D printed top-mounted enclosure to protect the sensors (Volatile Organic Compounds and Gas sensor) from the weather while keeping them away from propeller downwash. By the end of the semester, we had it successfully flying fully autonomous waypoint missions and logging data.\n"
        ],
    },
    {
        id: "chess-robot-arm",
        title: "Chess Robot Arm",
        youtubeId: "6gLky4dw8L0",
        accent: "from-amber-400/40 via-orange-500/25 to-transparent",
        glow: "rgba(251, 191, 36, 0.55)",
        position: { top: "64%", left: "52%", width: "42%", rotate: "3deg" },
        description: [
            "The robotic chess arm is a personal project I am doing with funding from Cornell’s Maker Lab. The concept is for the arm to play chess on standard tournament boards (500mm x 500mm). The arm is equipped with a camera and Raspberry Pi. The Pi uses the camera feed to make adjustments to the arm position until the piece to pick up is centered in frame. The piece locations on the boards are determined from a neural network model.\n",
            "This project is still a work in progress because the 20kg servo motors were not strong enough to maintain their position when fully extended, and the long length of the arm created backlash issues. I’m currently redesigning the arm to use stepper motors with 25:1 cycloidal drives, which should double the torque and have minimal backlash.  \n"
        ],
    },
];

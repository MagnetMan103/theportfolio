import { RiLinkedinFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import Link from "next/link";

interface FooterProps {
    variant?: "light" | "dark";
}

export default function Footer({ variant = "light" }: FooterProps) {
    const isDark = variant === "dark";

    return (
        <footer className="mt-24">
            {/* Last updated - above the bar */}
            <div className="container mx-auto px-4">
                <p className={`text-sm mb-4 ${isDark ? "text-white/40" : "text-gray-600"}`}>Last updated: 8/4/2026</p>
            </div>

            {/* Social icons bar */}
            <div className={isDark ? "bg-neutral-900 border-t border-white/10" : "bg-blue-300 border-t border-blue-400"}>
                <div className="container mx-auto px-4">
                    <div className="py-5 flex flex-row items-center justify-evenly">
                        <Link href={"https://www.linkedin.com/in/alan-munschy-06919b209/"} target={"_blank"}>
                            <RiLinkedinFill size={30} color={"#0077B5"} className="hover:opacity-70 transition-opacity" />
                        </Link>

                        <Link href={"https://github.com/MagnetMan103"} target={"_blank"}>
                            <FaGithub size={30} color={isDark ? "white" : "black"} className="hover:opacity-70 transition-opacity" />
                        </Link>

                        <Link href={"https://www.youtube.com/@alanmunschy7728"} target={"_blank"}>
                            <FaYoutube size={30} color={"red"} className="hover:opacity-70 transition-opacity" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
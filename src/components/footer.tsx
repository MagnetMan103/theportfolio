import { FaGithub, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { ROOTLINE_URL, socials } from "~/lib/site";

const icons = { LinkedIn: FaLinkedin, X: FaXTwitter, GitHub: FaGithub, YouTube: FaYoutube };

export default function Footer() {
    return (
        <footer className="gutter flex flex-col justify-between gap-6 border-t border-white/15 py-10 md:flex-row md:items-center">
            <p className="text-haze">
                Alan Munschy, co-founder and CTO of{" "}
                <a className="link text-white" href={ROOTLINE_URL}>
                    Rootline Robotics
                </a>
            </p>
            <ul className="-mx-2.5 flex gap-2">
                {socials.map(({ label, href }) => {
                    const Icon = icons[label];
                    return (
                        <li key={href}>
                            <a aria-label={label} className="grid size-11 place-items-center text-2xl transition-colors hover:text-sunset" href={href}>
                                <Icon aria-hidden />
                            </a>
                        </li>
                    );
                })}
            </ul>
        </footer>
    );
}

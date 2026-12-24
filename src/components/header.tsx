"use client";

import { Michroma } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLinkedin } from "react-icons/fa6";
import { LINKEDIN_URL } from "~/lib/site";

const michroma = Michroma({ subsets: ["latin"], weight: "400" });

const links = [
    { href: "/projects", label: "Projects" },
    { href: "/story", label: "My Story" },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="gutter relative z-10 flex items-center justify-between gap-4 py-4">
            <Link href="/" className={`${michroma.className} py-2 text-[0.8125rem] leading-tight min-[375px]:whitespace-nowrap sm:text-lg`}>
                Alan Munschy
            </Link>
            <nav aria-label="Main" className="flex items-center gap-4 sm:gap-8">
                {links.map(({ href, label }) => (
                    <Link
                        key={href}
                        href={href}
                        aria-current={pathname === href ? "page" : undefined}
                        className="whitespace-nowrap py-2 text-white decoration-sunset decoration-2 underline-offset-8 transition-colors hover:text-white aria-[current=page]:text-white aria-[current=page]:underline"
                    >
                        {label}
                    </Link>
                ))}
                <a href={LINKEDIN_URL} aria-label="Alan on LinkedIn" className="-mr-2 p-2 text-2xl transition-colors hover:text-sunset">
                    <FaLinkedin aria-hidden />
                </a>
            </nav>
        </header>
    );
}

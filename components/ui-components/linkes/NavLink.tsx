"use client"

import Link from "next/link";
import {NavLinkProps} from "@/lib/interfaces";
import {match} from "path-to-regexp";
import {usePathname} from "next/navigation";

export default function NavLink({href, label}: NavLinkProps) {
    const pathname = usePathname();

    const isActive = !!match(href)(pathname)

    return (
        <Link
            aria-label={label}
            href={href}
            className={isActive ? "text-indigo-600" : "hover:text-neutral-800 transition-colors duration-200"}
        >
            {label}
        </Link>
    )
}
import Link from "next/link";
import {NavLinkProps} from "@/lib/interfaces";


export default function ButtonLink({href, label}: Omit<NavLinkProps, "isActive">) {

    return (
        <Link
            aria-label={label}
            href={href}
            className="w-16 h-6 text-xs font-semibold bg-neutral-600 text-white border border-neutral-600 py-1 px-2 rounded hover:bg-neutral-500 transition-colors duration-200"
        >
            {label}
        </Link>
    )
}
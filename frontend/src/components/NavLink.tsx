"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/* ============================================================
   NAV LINK — next/link with an "active" state.

   The header and the menus were written against React Router's
   <NavLink>, whose className can be a function of `isActive`. This
   keeps that contract so the nav markup did not have to change in
   the Next.js migration:

     · a link is active when the current path equals its href, or
       sits underneath it (/projects/videos/x lights up "Videos");
     · `end` restricts that to an exact match — Home uses it, or it
       would be active on every page;
     · the query string and hash are ignored, as React Router
       ignored them.

   aria-current="page" is set on the active link, matching what
   React Router's NavLink rendered.
   ============================================================ */

type LinkProps = ComponentProps<typeof Link>;

interface NavLinkProps extends Omit<LinkProps, "className" | "href"> {
    href: string;
    end?: boolean;
    className?: string | ((state: { isActive: boolean }) => string);
}

const pathOf = (href: string) => href.split(/[?#]/)[0] || "/";

const NavLink = ({ href, end = false, className, ...rest }: NavLinkProps) => {
    const pathname = usePathname() ?? "/";
    const target = pathOf(href);
    const isActive = end || target === "/"
        ? pathname === target
        : pathname === target || pathname.startsWith(`${target}/`);

    return (
        <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={typeof className === "function" ? className({ isActive }) : className}
            {...rest}
        />
    );
};

export default NavLink;

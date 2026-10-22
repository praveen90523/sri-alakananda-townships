"use client";

import { usePathname } from "next/navigation";

/* The permalink that was asked for, shown on the "Blog not found"
   screen. A not-found boundary receives no route params, so it is
   read from the URL. */
const RequestedSlug = () => {
    const pathname = usePathname();
    const slug = decodeURI(pathname.replace(/^\/blog\/?/, ""));
    return <code className="bg-slate-100 px-1 rounded">{slug || "undefined"}</code>;
};

export default RequestedSlug;

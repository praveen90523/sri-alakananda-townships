import Link from "next/link";

import RequestedSlug from "../../../components/blog/RequestedSlug";

/* A permalink the API does not know. Answered with a real 404 status
   — the SPA could only render this screen with a 200. */
export const metadata = {
    title: "Blog not found | Sri Alakananda Townships",
    description: "This article could not be found.",
    robots: "noindex, follow",
};

export default function BlogNotFound() {
    return (
        <main className="w-full min-h-screen bg-white flex flex-col items-center justify-center gap-4 px-4">
            <svg className="w-14 h-14 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-slate-600 font-medium text-sm">Blog not found</p>
            <p className="text-slate-400 text-xs mt-1">
                Slug: <RequestedSlug />
            </p>
            <Link
                href="/blogs"
                className="mt-3 px-6 py-2.5 bg-[#0D1B4B] hover:bg-[#5a3f25] text-white rounded-lg transition-colors text-sm font-semibold"
            >
                Back to Blogs
            </Link>
        </main>
    );
}

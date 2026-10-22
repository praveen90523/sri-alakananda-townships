"use client";

import { useState, useRef, useEffect } from "react";
import {
    FaWhatsapp,
    FaInstagram,
    FaFacebookF,
    FaYoutube,
    FaLinkedinIn,
    FaXmark,
} from "react-icons/fa6";

import { WHATSAPP_URL } from "../data/site";

const SOCIAL_LINKS = [
    {
        name: "WhatsApp",
        icon: FaWhatsapp,
        href: WHATSAPP_URL,
        color: "bg-[#25D366] hover:bg-[#20ba5a]",
        label: "Chat on WhatsApp",
    },
    {
        name: "Instagram",
        icon: FaInstagram,
        href: "https://www.instagram.com/srialakananda_townshipspvt_ltd/",
        color: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90",
        label: "Follow on Instagram",
    },
    {
        name: "Facebook",
        icon: FaFacebookF,
        href: "https://www.facebook.com/p/SRI-Alakananda-Township-Pvtlimiteds-100083059434618/",
        color: "bg-[#1877F2] hover:bg-[#0d65d9]",
        label: "Visit Facebook Page",
    },
    {
        name: "YouTube",
        icon: FaYoutube,
        href: "https://www.youtube.com/@srialakanandatownship",
        color: "bg-[#FF0000] hover:bg-[#cc0000]",
        label: "Watch on YouTube",
    },
    {
        name: "LinkedIn",
        icon: FaLinkedinIn,
        href: "https://www.linkedin.com/in/alakananda-sites-7b450912a/",
        color: "bg-[#0A66C2] hover:bg-[#084e96]",
        label: "Connect on LinkedIn",
    },
];

const FloatingWhatsApp = () => {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed bottom-4 right-4 z-50 flex flex-col items-end sm:bottom-5 sm:right-5"
        >
            {/* Pop-up Social Speed-Dial List */}
            <div
                className={`flex flex-col items-end gap-1.5 transition-all duration-300 ${
                    open
                        ? "pointer-events-auto opacity-100 translate-y-0 mb-2"
                        : "pointer-events-none opacity-0 translate-y-2 h-0 overflow-hidden"
                }`}
            >
                {SOCIAL_LINKS.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <a
                            key={item.name}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.label}
                            style={{
                                transitionDelay: open ? `${index * 30}ms` : "0ms",
                            }}
                            className="group flex items-center gap-1.5 transition-all duration-200 hover:scale-105"
                        >
                            {/* Tooltip text label */}
                            <span className="hidden sm:inline-block rounded-md bg-brand-navy-deep px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap">
                                {item.label}
                            </span>
                            {/* Icon pill */}
                            <div
                                className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-white shadow-sm transition-transform duration-200 ${item.color}`}
                            >
                                <Icon size={13} aria-hidden="true" />
                            </div>
                        </a>
                    );
                })}
            </div>

            {/* Main Floating Trigger Button (WhatsApp Icon) */}
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? "Close social media menu" : "Open social media links"}
                aria-expanded={open}
                className={`relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-white shadow-md transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green focus-visible:ring-offset-2 ${
                    open ? "bg-brand-navy hover:bg-brand-navy-hover" : "bg-whatsapp-green hover:bg-whatsapp-teal"
                }`}
            >
                {open ? (
                    <FaXmark size={14} aria-hidden="true" className="relative z-10 text-white" />
                ) : (
                    <FaWhatsapp size={18} aria-hidden="true" className="relative z-10 text-white" />
                )}
            </button>
        </div>
    );
};

export default FloatingWhatsApp;


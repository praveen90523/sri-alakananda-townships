import { FaWhatsapp } from "react-icons/fa6";

import { WHATSAPP_URL } from "../data/projects";

const FloatingWhatsApp = () => {
    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            /* Hidden below `sm`: on a phone the fixed <MobileActionBar>
               already carries WhatsApp, and two floating WhatsApp
               controls on one 360px screen is one too many. */
            className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp-green text-white shadow-card-hover transition-all duration-300 hover:scale-105 hover:bg-whatsapp-teal active:bg-whatsapp-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green focus-visible:ring-offset-2 motion-reduce:hover:scale-100 sm:flex"
        >
            <FaWhatsapp size={30} aria-hidden="true" className="text-white" />
        </a>
    );
};

export default FloatingWhatsApp;

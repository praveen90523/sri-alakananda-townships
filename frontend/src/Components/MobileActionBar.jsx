import { Link } from "react-router-dom";
import { CalendarCheck, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import { PHONE_TEL, SITE_VISIT_PATH, WHATSAPP_URL } from "../data/projects";

/* ============================================================
   MOBILE ACTION BAR — CALL | WHATSAPP | SITE VISIT, pinned to the
   bottom of every page on phones.

   On a phone the header CTA scrolls away within one swipe, and
   the three things a plot buyer wants to do are always the same
   three. This keeps them one thumb-reach away for the whole
   session without covering content: <App> adds .pb-action-bar so
   the last row of the footer clears it, and the bar is
   `sm:hidden` — from tablet up the header CTA and the floating
   WhatsApp button take over, so nothing is ever duplicated.

   Each cell is 58px tall before the safe-area inset, which clears
   the 44px minimum touch target with room for the label.
   ============================================================ */

const MobileActionBar = () => (
    <nav aria-label="Quick contact" className="action-bar">
        <a href={`tel:${PHONE_TEL}`} className="action-bar-item">
            <Phone size={18} strokeWidth={1.6} aria-hidden="true" className="text-brand-navy" />
            Call
        </a>

        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="action-bar-item border-x border-brand-border"
        >
            <FaWhatsapp size={19} aria-hidden="true" className="text-whatsapp-green" />
            WhatsApp
        </a>

        <Link to={SITE_VISIT_PATH} className="action-bar-item bg-brand-navy text-white active:bg-brand-navy-hover">
            <CalendarCheck size={18} strokeWidth={1.6} aria-hidden="true" className="text-brand-gold" />
            Site Visit
        </Link>
    </nav>
);

export default MobileActionBar;

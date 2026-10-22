"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { ChevronDown, Send, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import { EMAIL, PROJECTS, WHATSAPP_URL } from "../data/projects";

/* ============================================================
   ENQUIRY FORM — the single enquiry form used on both the
   Contact page and the Ind. Houses page.

   There is no backend, so instead of a submit button that
   silently does nothing (which is what both pages shipped
   before) the form composes the enquiry into a WhatsApp message
   — the company's primary channel — with a mailto fallback that
   carries the identical body. Either way the visitor completes
   a real action and the enquiry actually arrives.

   Props
   -----
   defaultProject  preselect the project dropdown (project page)
   lockProject     hide the dropdown entirely when the context
                   already makes the project unambiguous
   idPrefix        namespaces the field ids so two forms can
                   coexist on one page without colliding
   ============================================================ */

const PROJECT_OPTIONS = PROJECTS.map((project) => project.name);

/* ---------- Form shape ---------- */
export interface EnquiryValues {
    name: string;
    phone: string;
    email: string;
    project: string;
    visit: string;
    message: string;
}

type EnquiryField = keyof EnquiryValues;

/** One message per invalid field; a field with no entry is valid. */
type EnquiryErrors = Partial<Record<EnquiryField, string>>;

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/* ---------- Site-visit preference ----------
   "Book a Site Visit" is the site's primary CTA, and until now the
   form it led to had nowhere to say WHEN. This is one optional
   select, not a booking calendar: there is no scheduling backend, and
   showing available slots the company has not confirmed would be a
   fabricated availability claim of exactly the kind the rest of this
   site avoids.

   What it does instead is put a real preference into the WhatsApp
   message, so the person who picks it up can offer an actual time.
   The last option is the honest escape hatch for someone who is still
   only reading. */
const VISIT_OPTIONS = [
    "As soon as possible",
    "This weekend",
    "Sometime next week",
    "Later — just send me details for now",
];

/* ---------- Validation ----------
   Deliberately forgiving: a name and a reachable phone number is
   enough to answer someone. Over-strict property forms lose leads. */
const INDIAN_PHONE = /^[6-9]\d{9}$/;
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (values: EnquiryValues): EnquiryErrors => {
    const errors: EnquiryErrors = {};

    if (!values.name.trim()) {
        errors.name = "Please tell us your name.";
    }

    // Tolerate spaces, +91 and a leading 0 — people type numbers
    // however they like, and rejecting that is just rude.
    const digits = values.phone
        .replace(/\D/g, "")
        .replace(/^91/, "")
        .replace(/^0/, "");

    if (!values.phone.trim()) {
        errors.phone = "A phone number lets us call you back.";
    } else if (!INDIAN_PHONE.test(digits)) {
        errors.phone = "Enter a 10-digit mobile number.";
    }

    // Email stays optional — but if given, it has to be usable.
    if (values.email.trim() && !EMAIL_SHAPE.test(values.email.trim())) {
        errors.email = "That email address doesn't look right.";
    }

    return errors;
};

/* Compose the enquiry as a readable plain-text message. */
const buildMessage = ({ name, phone, email, project, visit, message }: EnquiryValues): string =>
    [
        "New enquiry from srialakanandatownship.in",
        "",
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim()}`,
        email.trim() ? `Email: ${email.trim()}` : null,
        project ? `Interested in: ${project}` : null,
        visit ? `Site visit: ${visit}` : null,
        message.trim() ? `\nMessage:\n${message.trim()}` : null,
    ]
        .filter(Boolean)
        .join("\n");

/* Inline validation message. Declared at module scope — defining it
   inside the form would create a new component type on every render
   and reset the node each keystroke. */
const FieldError = ({ id, error }: { id: string; error?: string }) =>
    error ? (
        <span id={id} role="alert" className="field-msg">
            {error}
        </span>
    ) : null;

interface EnquiryFormProps {
    defaultProject?: string;
    lockProject?: boolean;
    idPrefix?: string;
}

const EnquiryForm = ({ defaultProject = "", lockProject = false, idPrefix = "enq" }: EnquiryFormProps) => {
    const emptyForm = useMemo<EnquiryValues>(
        () => ({
            name: "",
            phone: "",
            email: "",
            project: defaultProject,
            visit: "",
            message: "",
        }),
        [defaultProject]
    );

    const [values, setValues] = useState(emptyForm);
    const [errors, setErrors] = useState<EnquiryErrors>({});
    const [sent, setSent] = useState(false);

    const mailtoHref = useMemo(() => {
        const subject = values.project
            ? `Enquiry — ${values.project}`
            : "Enquiry from srialakanandatownship.in";

        return `mailto:${EMAIL}?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(buildMessage(values))}`;
    }, [values]);

    const setField = (field: EnquiryField) => (event: ChangeEvent<FieldElement>) => {
        const { value } = event.target;
        setValues((current) => ({ ...current, [field]: value }));
        // Clear a field's error the moment the visitor edits it — never
        // keep shouting at someone who is already fixing the problem.
        setErrors((current) =>
            current[field] ? { ...current, [field]: undefined } : current
        );
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nextErrors = validate(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            // Send focus to the first problem so keyboard and screen-reader
            // users land on it rather than hunting for the red text.
            const firstField = Object.keys(nextErrors)[0];
            document.getElementById(`${idPrefix}-${firstField}`)?.focus();
            return;
        }

        window.open(
            `${WHATSAPP_URL}?text=${encodeURIComponent(buildMessage(values))}`,
            "_blank",
            "noopener,noreferrer"
        );
        setSent(true);
    };

    const resetForm = () => {
        setValues(emptyForm);
        setErrors({});
        setSent(false);
    };

    /* Shared wiring for one text field, so all five stay identical. */
    const fieldProps = (field: EnquiryField) => ({
        id: `${idPrefix}-${field}`,
        name: field,
        value: values[field],
        onChange: setField(field),
        "aria-invalid": errors[field] ? true : undefined,
        "aria-describedby": errors[field] ? `${idPrefix}-${field}-error` : undefined,
        className: `field ${errors[field] ? "field-error" : ""}`,
    });

    if (sent) {
        return (
            <div className="flex flex-col items-start gap-4 py-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp-green/10 text-whatsapp-green">
                    <CheckCircle2 size={26} aria-hidden="true" />
                </span>
                <h3 className="section-title-sm">Your enquiry is on its way</h3>
                <p className="section-lede max-w-md">
                    We&apos;ve opened WhatsApp with your details filled in — press send there
                    and our team will pick it up. If the window didn&apos;t open, you can{" "}
                    <a
                        href={mailtoHref}
                        className="font-semibold text-brand-navy underline underline-offset-2 hover:text-brand-navy-hover"
                    >
                        email us instead
                    </a>
                    .
                </p>
                <button type="button" onClick={resetForm} className="btn-secondary btn-sm mt-1">
                    Send Another Enquiry
                </button>
            </div>
        );
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${idPrefix}-name`} className="field-label mb-1.5 block">
                        Full Name
                    </label>
                    <input
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        {...fieldProps("name")}
                    />
                    <FieldError id={`${idPrefix}-name-error`} error={errors.name} />
                </div>

                <div>
                    <label htmlFor={`${idPrefix}-phone`} className="field-label mb-1.5 block">
                        Phone Number
                    </label>
                    <input
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="10-digit mobile"
                        {...fieldProps("phone")}
                    />
                    <FieldError id={`${idPrefix}-phone-error`} error={errors.phone} />
                </div>
            </div>

            <div>
                <label htmlFor={`${idPrefix}-email`} className="field-label mb-1.5 block">
                    Email Address{" "}
                    <span className="font-normal normal-case tracking-normal text-brand-muted/70">
                        (optional)
                    </span>
                </label>
                <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...fieldProps("email")}
                />
                <FieldError id={`${idPrefix}-email-error`} error={errors.email} />
            </div>

            {!lockProject && (
                <div>
                    <label htmlFor={`${idPrefix}-project`} className="field-label mb-1.5 block">
                        Interested Project
                    </label>
                    <div className="relative">
                        <select
                            id={`${idPrefix}-project`}
                            name="project"
                            value={values.project}
                            onChange={setField("project")}
                            className="field cursor-pointer appearance-none pr-9"
                        >
                            {/* One placeholder option. The previous form had two —
                                a hidden disabled one and a selectable duplicate. */}
                            <option value="">Any / not sure yet</option>
                            {PROJECT_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            size={16}
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy"
                        />
                    </div>
                </div>
            )}

            <div>
                <label htmlFor={`${idPrefix}-visit`} className="field-label mb-1.5 block">
                    Site Visit{" "}
                    <span className="font-normal normal-case tracking-normal text-brand-muted/70">
                        (optional)
                    </span>
                </label>
                <div className="relative">
                    <select
                        id={`${idPrefix}-visit`}
                        name="visit"
                        value={values.visit}
                        onChange={setField("visit")}
                        className="field cursor-pointer appearance-none pr-9"
                    >
                        <option value="">When would suit you?</option>
                        {VISIT_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                    <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy"
                    />
                </div>
                <span className="mt-1.5 block text-[12.5px] leading-snug text-brand-muted">
                    Site visits are free and guided. We will confirm an actual time with
                    you — nothing is booked automatically.
                </span>
            </div>

            <div>
                <label htmlFor={`${idPrefix}-message`} className="field-label mb-1.5 block">
                    Your Message
                </label>
                <textarea
                    rows={5}
                    placeholder="Plot size, budget, preferred location…"
                    {...fieldProps("message")}
                    className="field resize-none"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="submit" className="btn-whatsapp">
                    <FaWhatsapp size={17} aria-hidden="true" className="text-white" />
                    Send via WhatsApp
                </button>
                <a href={mailtoHref} className="btn-secondary">
                    <Send size={15} aria-hidden="true" />
                    Email Instead
                </a>
            </div>
        </form>
    );
};

export default EnquiryForm;

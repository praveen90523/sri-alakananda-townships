import { useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { WHATSAPP_URL, EMAIL } from "@/data/projects";

const today = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" });
const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  mobile: z
    .string()
    .trim()
    .regex(
      /^(?:\+?91[ -]?)?[6-9]\d{9}$/,
      "Enter a 10-digit Indian mobile number.",
    ),
  email: z.email().or(z.literal("")),
  date: z
    .string()
    .refine((v) => !v || v >= today(), "Choose today or a later date."),
  time: z.string(),
  message: z.string().max(800),
});
type Request = z.infer<typeof schema>;
function compose(data: Request, id: number, email: boolean) {
  const body = [
    "Sri Lakshmi Narasimha Nagar, Narava",
    id ? "Viewed conceptual plot " + id + " (demo only)" : "",
    data.name,
    data.mobile,
    data.email,
    data.date && "Preferred visit " + data.date,
    data.time && data.time + " IST",
    data.message,
  ]
    .filter(Boolean)
    .join("\n");
  return (
    (email
      ? "mailto:" + EMAIL + "?subject=Narava%20enquiry&body="
      : WHATSAPP_URL + "?text=") + encodeURIComponent(body)
  );
}
export default function Visit({
  id,
  close,
}: {
  id: number;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Request>({ resolver: zodResolver(schema) });
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog ref={dialog} onCancel={close} data-native>
      <button className="float-right" onClick={close}>
        Close
      </button>
      <h2>Site enquiry</h2>
      <p>Sri Lakshmi Narasimha Nagar {id ? "· Demo " + id : ""}</p>
      <form
        noValidate
        onSubmit={handleSubmit((data, event) => {
          const email =
            (event?.nativeEvent as SubmitEvent).submitter?.id === "by-email";
          window.location.assign(compose(data, id, email));
        })}
      >
        {(
          [
            ["name", "Full name *", "text"],
            ["mobile", "Mobile *", "tel"],
            ["email", "Email", "email"],
            ["date", "Preferred date", "date"],
            ["time", "Time (IST)", "time"],
            ["message", "Message", "text"],
          ] as const
        ).map(([key, label, type]) => (
          <label key={key}>
            {label}
            <input
              type={type}
              min={key === "date" ? today() : undefined}
              aria-invalid={!!errors[key]}
              {...register(key)}
            />
            {errors[key] && <span role="alert">{errors[key].message}</span>}
          </label>
        ))}
        <p>
          Send the draft in your chosen app. A visit requires confirmation from
          the team.
        </p>
        <button className="gold">Open WhatsApp</button>{" "}
        <button id="by-email">Email</button>
      </form>
    </dialog>
  );
}

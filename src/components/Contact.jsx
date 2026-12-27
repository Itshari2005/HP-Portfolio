import { useState } from "react";
import {
  Mail,
  MapPin,
  BriefcaseBusiness,
  ArrowUpRight,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from "lucide-react";

import { contact } from "../data/personal";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import SocialIcon from "./ui/SocialIcon";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inputClassName = `
  w-full rounded-xl border border-border
  bg-background px-4 py-3.5
  text-sm text-heading outline-none
  placeholder:text-muted/60
  transition-all duration-200
  focus:border-primary
  focus:ring-2 focus:ring-primary/10
`;

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const [status, setStatus] = useState({
    type: "idle",
    message: "",
  });

  const isSubmitting = status.type === "loading";

  // Handle form field changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status.type !== "idle") {
      setStatus({
        type: "idle",
        message: "",
      });
    }
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    // Prevent submission until Formspree is configured
    if (!contact.formEndpoint) {
      setStatus({
        type: "info",
        message:
          "The contact form is not connected yet. Please use my social links to get in touch.",
      });

      return;
    }

    setStatus({
      type: "loading",
      message: "",
    });

    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });

      setForm(initialForm);
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
      });
    }
  };

  const contactDetails = [
    {
      icon: Mail,
      label: "Email",
      value: contact.email || "Coming soon",
      href: contact.email ? `mailto:${contact.email}` : null,
    },
    {
      icon: MapPin,
      label: "Location",
      value: contact.location,
      href: null,
    },
    {
      icon: BriefcaseBusiness,
      label: "Availability",
      value: contact.availability,
      href: null,
    },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        {/* Section heading */}
        <ScrollReveal>
          <SectionHeading
            number="06"
            label="Contact"
            title={contact.heading}
            description={contact.description}
          />
        </ScrollReveal>

        {/* Contact grid */}
        <div
          className="
          grid grid-cols-1 gap-6
          lg:grid-cols-[0.9fr_1.1fr]
        "
        >
          {/* Left column */}
          <div className="flex flex-col gap-6">
            {/* Contact information */}
            <ScrollReveal direction="left">
              <div className="bento-card p-6 md:p-8">
                <div
                  className="
                  mb-5 flex h-14 w-14
                  items-center justify-center
                  rounded-2xl bg-soft text-primary
                "
                >
                  <MessageSquare size={26} />
                </div>

                <h3
                  className="
                  font-display text-2xl font-bold
                "
                >
                  Get in touch
                </h3>

                <p
                  className="
                  mt-3 text-sm leading-relaxed
                  text-muted
                "
                >
                  {contact.introduction}
                </p>

                <div className="mt-8 space-y-6">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="
                          flex items-center gap-4
                        "
                      >
                        <div
                          className="
                          flex h-12 w-12 shrink-0
                          items-center justify-center
                          rounded-xl bg-soft
                          text-primary
                        "
                        >
                          <Icon size={21} />
                        </div>

                        <div className="min-w-0">
                          <p
                            className="
                            text-xs text-muted
                          "
                          >
                            {item.label}
                          </p>

                          {item.href ? (
                            <a
                              href={item.href}
                              className="
                                mt-1 block break-all
                                text-sm font-medium
                                hover:text-primary
                              "
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p
                              className="
                              mt-1 text-sm font-medium
                            "
                            >
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Availability indicator */}
                <div
                  className="
                  mt-8 flex items-center gap-3
                  rounded-xl border border-border
                  bg-background p-4
                "
                >
                  <span
                    className="
                    relative flex h-3 w-3 shrink-0
                  "
                  >
                    <span
                      className="
                      absolute inline-flex
                      h-full w-full animate-ping
                      rounded-full bg-emerald-500
                      opacity-60
                      motion-reduce:animate-none
                    "
                    />

                    <span
                      className="
                      relative inline-flex
                      h-3 w-3 rounded-full
                      bg-emerald-500
                    "
                    />
                  </span>

                  <span
                    className="
                    text-sm font-medium text-muted
                  "
                  >
                    {contact.availability}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Social profiles */}
            <ScrollReveal direction="left" delay={0.1}>
              <div className="bento-card p-6 md:p-8">
                <h3
                  className="
                  font-display text-xl font-bold
                "
                >
                  Find me online
                </h3>

                <p
                  className="
                  mt-2 text-sm text-muted
                "
                >
                  Connect with me across platforms.
                </p>

                <div
                  className="
                  mt-5 grid grid-cols-1 gap-3
                  sm:grid-cols-2
                "
                >
                  {contact.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        group flex items-center
                        gap-3 rounded-xl border
                        border-border bg-background
                        p-3 transition-all
                        hover:border-primary
                        hover:bg-soft
                      "
                    >
                      <div
                        className="
  flex h-9 w-9 shrink-0
  items-center justify-center
  rounded-lg bg-soft
"
                      >
                        <SocialIcon name={social.name} size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p
                          className="
                          text-sm font-medium
                        "
                        >
                          {social.name}
                        </p>

                        <p
                          className="
                          truncate text-[11px]
                          text-muted
                        "
                        >
                          {social.username}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={15}
                        className="
                          shrink-0 text-muted
                          transition-all
                          group-hover:-translate-y-0.5
                          group-hover:translate-x-0.5
                          group-hover:text-primary
                        "
                      />
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right column — Contact form */}
          <ScrollReveal direction="right" delay={0.1} className="h-full">
            <div
              className="
              bento-card flex h-full flex-col
              p-6 md:p-8
            "
            >
              <h3
                className="
                font-display text-2xl font-bold
              "
              >
                Send me a message
              </h3>

              <p
                className="
                mt-2 text-sm text-muted
              "
              >
                Fill out the form below to get in touch.
              </p>

              <form
                onSubmit={handleSubmit}
                className="
                  mt-8 flex flex-1 flex-col gap-6
                "
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="
                      mb-2 block text-sm font-medium
                    "
                  >
                    Your name
                    <span className="ml-1 text-primary">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    maxLength={100}
                    className={inputClassName}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="
                      mb-2 block text-sm font-medium
                    "
                  >
                    Email address
                    <span className="ml-1 text-primary">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    maxLength={254}
                    className={inputClassName}
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="
                      mb-2 block text-sm font-medium
                    "
                  >
                    Subject
                    <span className="ml-1 text-primary">*</span>
                  </label>

                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project collaboration"
                    value={form.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    maxLength={150}
                    className={inputClassName}
                  />
                </div>

                {/* Message */}
                <div className="flex flex-1 flex-col">
                  <label
                    htmlFor="contact-message"
                    className="
                      mb-2 block text-sm font-medium
                    "
                  >
                    Your message
                    <span className="ml-1 text-primary">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me what's on your mind..."
                    value={form.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    maxLength={2000}
                    className={`
                      ${inputClassName}
                      min-h-[140px] flex-1
                      resize-y
                    `}
                  />

                  <p
                    className="
                    mt-2 text-right
                    font-mono text-xs text-muted
                  "
                  >
                    {form.message.length}/2000
                  </p>
                </div>

                {/* Submission status */}
                {status.message && (
                  <div
                    role="status"
                    className={`
                      flex items-start gap-3
                      rounded-xl border p-4 text-sm
                      ${
                        status.type === "success"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : status.type === "error"
                            ? "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                            : "border-border bg-soft text-primary"
                      }
                    `}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={19} className="shrink-0" />
                    ) : (
                      <AlertCircle size={19} className="shrink-0" />
                    )}

                    <p>{status.message}</p>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
                    group flex w-full cursor-pointer
                    items-center justify-center gap-3
                    rounded-xl bg-primary px-6 py-4
                    text-sm font-semibold text-white
                    transition-all duration-300
                    hover:opacity-90
                    active:scale-[0.98]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                    dark:text-[#0D0F12]
                  "
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle size={19} className="animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      Send message
                      <Send
                        size={18}
                        className="
                          transition-transform
                          group-hover:translate-x-1
                        "
                      />
                    </>
                  )}
                </button>

                <p
                  className="
                  text-center text-xs text-muted
                "
                >
                  Your details will only be used to respond to your message.
                </p>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

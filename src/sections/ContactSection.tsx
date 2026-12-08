"use client";

import { Button } from "@/components/Button";
import { FadeIn } from "@/components/MotionPrimitives";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/utils/cn";
import {
  getContactEndpoint,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/utils/validation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; text: string }
  | { status: "unconfigured"; text: string }
  | { status: "error"; text: string };

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactEndpoint = getContactEndpoint();
  const isBackendConfigured = contactEndpoint.length > 0;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState.status !== "idle") {
      setSubmitState({ status: "idle" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be blocked in restricted contexts; ignore silently
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!isBackendConfigured) {
      setSubmitState({
        status: "unconfigured",
        text: "No email delivery service is configured yet. To enable direct form submissions, set NEXT_PUBLIC_CONTACT_ENDPOINT (e.g. a Formspree endpoint) in your environment variables—or open your pre-filled message in your email client below.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setValues(initialValues);
      setErrors({});
      setSubmitState({
        status: "success",
        text: "Thank you for reaching out! Your message has been sent successfully.",
      });
    } catch {
      setSubmitState({
        status: "error",
        text: "Unable to send message right now. Please try emailing directly using the email link.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-28 border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect &"
          highlight="Collaborate"
          description="Open to entry-level Data Analyst, SQL Developer, and Python Developer opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Info */}
          <FadeIn className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/35 via-white/10 to-cyan-400/35">
              <div className="rounded-2xl bg-[#0D1222]/90 backdrop-blur-xl p-6 space-y-5">
                <h3 className="text-lg font-bold text-white">
                  Direct Channels
                </h3>

                {/* Email */}
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 border border-purple-400/25 text-purple-300">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">Email</p>
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="text-sm font-medium text-white hover:text-cyan-300 transition-colors break-all"
                        >
                          {siteConfig.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="shrink-0 rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-4 hover:border-cyan-400/40 hover:bg-white/[0.05] transition-all"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-400/25 text-cyan-300">
                    <LinkedInIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <p className="text-sm font-medium text-white truncate">
                      Connect on LinkedIn
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-4 hover:border-purple-400/40 hover:bg-white/[0.05] transition-all"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 border border-purple-400/25 text-purple-300">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">GitHub</p>
                    <p className="text-sm font-medium text-white truncate">
                      Explore Repositories
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] border border-white/10 text-slate-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Validated Contact Form */}
          <FadeIn delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl p-[1px] bg-gradient-to-br from-white/15 via-white/8 to-transparent">
              <div className="rounded-2xl bg-[#0D1222]/90 backdrop-blur-xl p-6 sm:p-8">
                {!isBackendConfigured ? (
                  <div
                    role="note"
                    className="mb-6 flex items-start gap-3 rounded-xl bg-amber-500/10 border border-amber-400/30 p-4 text-xs sm:text-sm text-amber-200"
                  >
                    <AlertCircle
                      className="h-5 w-5 shrink-0 text-amber-300 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-amber-100">
                        Email delivery endpoint not configured
                      </p>
                      <p className="mt-1 text-amber-200/85">
                        Form validation is active. Set{" "}
                        <code className="rounded bg-black/30 px-1.5 py-0.5 text-cyan-200">
                          NEXT_PUBLIC_CONTACT_ENDPOINT
                        </code>{" "}
                        in your environment to enable direct submissions, or use
                        the email client option after validating your message.
                      </p>
                    </div>
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-200 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={cn(
                          "w-full rounded-xl bg-[#080B14]/80 border px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 transition-colors",
                          errors.name
                            ? "border-rose-400/70"
                            : "border-white/12 hover:border-white/25"
                        )}
                      />
                      {errors.name ? (
                        <p id="name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-200 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={cn(
                          "w-full rounded-xl bg-[#080B14]/80 border px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 transition-colors",
                          errors.email
                            ? "border-rose-400/70"
                            : "border-white/12 hover:border-white/25"
                        )}
                      />
                      {errors.email ? (
                        <p id="email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      placeholder="Role opportunity, project collaboration, or inquiry"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? "subject-error" : undefined
                      }
                      className={cn(
                        "w-full rounded-xl bg-[#080B14]/80 border px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 transition-colors",
                        errors.subject
                          ? "border-rose-400/70"
                          : "border-white/12 hover:border-white/25"
                      )}
                    />
                    {errors.subject ? (
                      <p id="subject-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Tell me about the opportunity or how we can work together..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className={cn(
                        "w-full rounded-xl bg-[#080B14]/80 border px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 transition-colors resize-y",
                        errors.message
                          ? "border-rose-400/70"
                          : "border-white/12 hover:border-white/25"
                      )}
                    />
                    {errors.message ? (
                      <p id="message-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Status Feedback */}
                  {submitState.status === "success" ? (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-4 text-sm text-emerald-200"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{submitState.text}</span>
                    </div>
                  ) : null}

                  {submitState.status === "unconfigured" ? (
                    <div
                      role="status"
                      className="space-y-3 rounded-xl bg-amber-500/10 border border-amber-400/30 p-4 text-sm text-amber-200"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
                        <span>{submitState.text}</span>
                      </div>
                      <Button
                        href={buildMailtoHref()}
                        variant="secondary"
                        size="sm"
                      >
                        <Mail className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                        <span>Open Draft in Email Client</span>
                      </Button>
                    </div>
                  ) : null}

                  {submitState.status === "error" ? (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-sm text-rose-200"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
                      <span>{submitState.text}</span>
                    </div>
                  ) : null}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitState.status === "submitting"}
                    className="w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitState.status === "submitting"
                        ? "Sending..."
                        : "Send Message"}
                    </span>
                  </Button>
                </form>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

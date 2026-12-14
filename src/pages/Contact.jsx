import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import Container from "../components/general/Container";
import PageHero from "../components/general/PageHero";
import SeoMeta from "../components/general/SeoMeta";
import { site } from "../data/site";

const initialForm = {
  name: "",
  email: "",
  message: "",
  botcheck: "",
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Enter your name.";
  }
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Enter a message of at least 10 characters.";
  }
  return errors;
}

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const hasDirectDetails = Boolean(site.email) || site.socials.length > 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.botcheck) {
      return;
    }

    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({ type: "error", message: "Check the highlighted fields." });
      return;
    }

    if (!site.web3formsKey) {
      setStatus({
        type: "error",
        message:
          "Message delivery is currently unavailable. Please try again later.",
      });
      return;
    }

    setStatus({ type: "submitting", message: "Sending message..." });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `Portfolio contact from ${form.name.trim()}`,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      setForm(initialForm);
      setErrors({});
      setStatus({
        type: "success",
        message: "Message sent. Thank you for reaching out.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Could not send message. Try again later.",
      });
    }
  };

  const formElement = (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      {/* Honeypot field for spam bots */}
      <input
        type="text"
        name="botcheck"
        value={form.botcheck}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-ink"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm text-ink"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-ink"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm text-ink"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-ink"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className="mt-1.5 w-full rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm text-ink"
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1 text-xs font-medium text-red-700"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.type === "submitting"}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-strong transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          <PaperAirplaneIcon aria-hidden="true" className="size-4" />
          <span>
            {status.type === "submitting" ? "Sending..." : "Send Message"}
          </span>
        </button>

        {status.message && (
          <p
            role="status"
            aria-live="polite"
            className={`text-sm font-medium ${
              status.type === "success" ? "text-emerald-800" : "text-red-700"
            }`}
          >
            {status.message}
          </p>
        )}
      </div>
    </form>
  );

  return (
    <>
      <SeoMeta
        title="Contact"
        description={`Contact ${site.ownerName} for web development or networking inquiries.`}
      />

      <PageHero
        eyebrow="Contact"
        title="Get in Touch"
        description={
          <>
            Reach out for{" "}
            <strong className="font-semibold text-ink">developer roles</strong>,{" "}
            <strong className="font-semibold text-ink">
              networking projects
            </strong>
            , or technical collaborations.
          </>
        }
        statsLabel="Availability overview"
        stats={[
          { value: "Open", label: "Availability", accent: true },
          { value: "Web & IT", label: "Focus Roles" },
          { value: "Dagupan", label: "Location" },
        ]}
      />

      <section className="bg-surface-muted py-12 sm:py-16">
        <Container>
          <div>
            {hasDirectDetails ? (
              <div className="grid gap-8 lg:grid-cols-12">
                <section
                  aria-labelledby="direct-contact"
                  className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:col-span-5"
                >
                  <h2
                    id="direct-contact"
                    className="text-xl font-bold tracking-tight text-ink"
                  >
                    Direct Details
                  </h2>

                  <div className="mt-5 space-y-4 text-sm">
                    {site.email && (
                      <div>
                        <p className="font-semibold text-ink">Email</p>
                        <a
                          href={`mailto:${site.email}`}
                          className="text-ink-muted underline decoration-accent decoration-2 underline-offset-4 hover:text-ink"
                        >
                          {site.email}
                        </a>
                      </div>
                    )}

                    {site.socials.length > 0 && (
                      <div>
                        <p className="font-semibold text-ink">Profiles</p>
                        <ul className="mt-1 flex flex-wrap gap-3">
                          {site.socials.map((social) => (
                            <li key={social.href}>
                              <a
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                className="text-ink-muted underline decoration-accent decoration-2 underline-offset-4 hover:text-ink"
                              >
                                {social.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </section>

                <section
                  aria-labelledby="contact-form-heading"
                  className="lg:col-span-7"
                >
                  <h2 id="contact-form-heading" className="sr-only">
                    Send a Message
                  </h2>
                  {formElement}
                </section>
              </div>
            ) : (
              formElement
            )}
          </div>
        </Container>
      </section>
    </>
  );
}

export default Contact;

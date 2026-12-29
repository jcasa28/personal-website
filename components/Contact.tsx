"use client";

import { useState, type FormEvent } from "react";
import { Mail, X } from "lucide-react";

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch(
        "https://formspree.io/f/TU_FORM_ID",
        {
          method: "POST",
          body: data,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mt-16">

      {/* Contact button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="contact-form"
        className="flex items-center gap-2 border border-border rounded-lg px-5 py-3 text-sm font-medium hover:bg-surface transition-colors cursor-pointer"
      >
        {isOpen ? <X size={18} /> : <Mail size={18} />}

        {isOpen ? "Close" : "Contact me"}
      </button>

      {/* Contact form */}
      {isOpen && (
        <div id="contact-form" className="mt-6">

          <h2 className="text-lg font-semibold mb-2">
            Get in touch
          </h2>

          <p className="text-sm text-muted mb-6">
            Feel free to reach out about opportunities,
            open-source collaborations, or just to connect.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Your email"
                  className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
                />
              </div>

            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="What's on your mind?"
                className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-sm outline-none focus:border-accent transition-colors resize-y"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex items-center gap-2 bg-foreground text-background rounded-lg px-5 py-3 text-sm font-medium hover:opacity-80 transition-opacity disabled:opacity-50 cursor-pointer"
            >
              <Mail size={16} />

              {status === "sending"
                ? "Sending..."
                : "Send message"}
            </button>

            {/* Status messages */}
            {status === "success" && (
              <p role="status" className="text-sm text-accent">
                Message sent successfully. Thanks for reaching out!
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="text-sm text-red-500">
                Something went wrong. Please try again.
              </p>
            )}

          </form>

        </div>
      )}

    </section>
  );
}
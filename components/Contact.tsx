"use client";

import emailjs from "@emailjs/browser";
import { Send, X } from "lucide-react";
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  hasEmailJsConfig,
} from "@/config";
import { profile } from "@/data/site";

const OPEN_EVENT = "open-contact-dialog";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactButtonProps {
  className?: string;
  children: ReactNode;
}

export function ContactButton({ className = "button button-primary", children }: ContactButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT))}
    >
      {children}
    </button>
  );
}

type Status = { tone: "idle" | "error" | "success"; message: string };

export function ContactDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>({ tone: "idle", message: "" });

  useEffect(() => {
    const open = () => {
      setStatus({ tone: "idle", message: "" });
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({ tone: "error", message: "Please fill in your name, email and message." });
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setStatus({ tone: "error", message: "That email address does not look right." });
      return;
    }

    if (!hasEmailJsConfig) {
      const subject = encodeURIComponent(`Message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ tone: "success", message: "Your email app should open with the message ready to send." });
      return;
    }

    try {
      setSending(true);
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, sender_email: email, message },
        EMAILJS_PUBLIC_KEY,
      );
      form.reset();
      setStatus({ tone: "success", message: "Message sent. I usually reply within a day or two." });
    } catch {
      setStatus({
        tone: "error",
        message: `The message could not be sent. Please email ${profile.email} instead.`,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="contact-dialog"
      aria-labelledby="contact-title"
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className="contact-head">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>Tell me what you are building, your timeline, and where you are stuck.</p>
        </div>
        <button
          type="button"
          className="icon-button"
          aria-label="Close contact form"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={17} aria-hidden="true" />
        </button>
      </div>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" required />
        </div>
        <p className="form-status" data-tone={status.tone} role="status" aria-live="polite">
          {status.message}
        </p>
        <div className="form-foot">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="submit" className="button button-primary" disabled={sending}>
            {sending ? "Sending" : "Send message"} <Send size={15} aria-hidden="true" />
          </button>
        </div>
      </form>
    </dialog>
  );
}

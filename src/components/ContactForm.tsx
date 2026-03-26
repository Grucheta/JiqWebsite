"use client";

import { useState, FormEvent } from "react";

/**
 * Contact form component.
 * Sends an email via mailto: link — no backend required.
 * Can be upgraded later to use an API route if needed.
 */
interface ContactFormProps {
  /** Email address to send the message to */
  recipientEmail: string;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm({ recipientEmail }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Build mailto link with form data
    const subject = encodeURIComponent(`Message from ${formData.name} via the website`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <p className="text-lg text-gold-700 font-serif">Thank you for your message!</p>
        <p className="text-sm text-gray-600 mt-2">
          Your email app should have opened.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm text-gold-600 underline hover:text-gold-800"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1">
          Name
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-300"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-300"
          placeholder="you@email.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-300 resize-vertical"
          placeholder="Your message..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-gold-600 text-white py-3 rounded-lg hover:bg-gold-700 transition-colors font-medium"
      >
        Send
      </button>
    </form>
  );
}

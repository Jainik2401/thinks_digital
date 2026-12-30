"use client";

import { useState } from "react";

// Set this to the agency's inbox to switch the contact form on.
const CONTACT_EMAIL = "";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!CONTACT_EMAIL) {
      setStatus("This form is not connected yet, so your message was not sent.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent("Enquiry: " + data.get("service"));
    const body = encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email"));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app to send the message.");
  }

  return (
    <form onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input type="email" name="email" autoComplete="email" required /></label>
      <label>Service
        <select name="service">
          <option>Search Engine Optimisation</option>
          <option>Social Media Marketing</option>
          <option>Paid Advertising</option>
          <option>Content &amp; Branding</option>
          <option>Email Marketing</option>
          <option>Website Design</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={4} required></textarea></label>
      <button className="btn" type="submit">Send message</button>
      <p className="status" role="status">{status}</p>
    </form>
  );
}

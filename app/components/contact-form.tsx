"use client";

import { FormEvent, useState } from "react";
import { email } from "../data";

export function ContactForm() {
  const [notice, setNotice] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${data.get("type")} enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nType: ${data.get("type")}\n\n${data.get("message")}`);
    setNotice("Your email app has been opened. Review the message there before sending.");
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label><span>Your Name</span><input required name="name" autoComplete="name" /></label>
      <label><span>Email Address</span><input required name="email" type="email" autoComplete="email" /></label>
      <label><span>What Are You Creating?</span><select name="type" defaultValue="3D Project"><option>3D Project</option><option>Visual Collaboration</option><option>Moving Image</option><option>Portfolio Enquiry</option><option>Other</option></select></label>
      <label className="form-wide"><span>Tell Me About the Idea</span><textarea required name="message" rows={6} placeholder="Describe the idea, intended outcome and anything else that would help begin the conversation." /></label>
      <div className="form-submit"><button className="button button-light" type="submit">Send Enquiry ↗</button><p aria-live="polite">{notice}</p></div>
    </form>
  );
}

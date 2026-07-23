"use client";

import { FormEvent, useRef, useState } from "react";
import { contactContent, contactDetails, contactPageContent } from "@/content";

type FormStatus =
  | "idle"
  | "validation-error"
  | "submitting"
  | "success"
  | "failure";

type FieldErrors = Partial<
  Record<"name" | "email" | "projectType" | "details", string>
>;

function getContactEndpoint() {
  const configuredEndpoint =
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim();

  if (!configuredEndpoint) {
    return undefined;
  }

  try {
    const url = new URL(configuredEndpoint);
    const isLocalDevelopment =
      url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1");

    return url.protocol === "https:" || isLocalDevelopment
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

const endpoint = getContactEndpoint();

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const projectType = String(data.get("projectType") ?? "").trim();
  const details = String(data.get("details") ?? "").trim();

  if (!name) errors.name = contactPageContent.validationMessages.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = contactPageContent.validationMessages.email;
  }
  if (!projectType) {
    errors.projectType = contactPageContent.validationMessages.projectType;
  }
  if (!details) {
    errors.details = contactPageContent.validationMessages.details;
  }

  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const submittingRef = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("website") ?? "").trim()) {
      form.reset();
      return;
    }

    const nextErrors = validate(data);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus("validation-error");
      return;
    }

    submittingRef.current = true;
    setStatus("submitting");

    if (!endpoint) {
      submittingRef.current = false;
      setStatus("failure");
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });

      if (!response.ok) {
        throw new Error("Contact endpoint rejected the submission.");
      }

      form.reset();
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("failure");
    } finally {
      submittingRef.current = false;
    }
  }

  const message =
    status === "submitting"
      ? contactPageContent.submittingMessage
      : status === "success"
        ? contactPageContent.successMessage
        : status === "failure"
          ? endpoint
            ? contactPageContent.failureMessage
            : contactPageContent.unconfiguredMessage
          : status === "validation-error"
            ? contactPageContent.validationSummary
            : "";

  return (
    <form
      aria-busy={status === "submitting"}
      className="phase-contact-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          autoComplete="off"
          id="website"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </div>

      <div className="form-field">
        <label htmlFor="name">
          {contactPageContent.fields.name}
          <span>{contactPageContent.requiredLabel}</span>
        </label>
        <input
          aria-describedby={errors.name ? "name-error" : undefined}
          aria-invalid={Boolean(errors.name)}
          autoComplete="name"
          id="name"
          name="name"
          required
          type="text"
        />
        {errors.name ? <p id="name-error">{errors.name}</p> : null}
      </div>

      <div className="form-field">
        <label htmlFor="email">
          {contactPageContent.fields.email}
          <span>{contactPageContent.requiredLabel}</span>
        </label>
        <input
          aria-describedby={errors.email ? "email-error" : undefined}
          aria-invalid={Boolean(errors.email)}
          autoComplete="email"
          id="email"
          name="email"
          required
          type="email"
        />
        {errors.email ? <p id="email-error">{errors.email}</p> : null}
      </div>

      <div className="form-field">
        <label htmlFor="company">{contactPageContent.fields.company}</label>
        <input
          autoComplete="organization"
          id="company"
          name="company"
          type="text"
        />
      </div>

      <div className="form-field">
        <label htmlFor="projectType">
          {contactPageContent.fields.projectType}
          <span>{contactPageContent.requiredLabel}</span>
        </label>
        <select
          aria-describedby={
            errors.projectType ? "project-type-error" : undefined
          }
          aria-invalid={Boolean(errors.projectType)}
          defaultValue=""
          id="projectType"
          name="projectType"
          required
        >
          <option disabled value="">
            {contactPageContent.chooseProjectType}
          </option>
          {contactContent.projectTypes.map((projectType) => (
            <option key={projectType} value={projectType}>
              {projectType}
            </option>
          ))}
        </select>
        {errors.projectType ? (
          <p id="project-type-error">{errors.projectType}</p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="budget">{contactPageContent.fields.budget}</label>
        <input id="budget" name="budget" type="text" />
      </div>

      <div className="form-field">
        <label htmlFor="timeline">{contactPageContent.fields.timeline}</label>
        <input id="timeline" name="timeline" type="text" />
      </div>

      <div className="form-field form-field--wide">
        <label htmlFor="details">
          {contactPageContent.fields.details}
          <span>{contactPageContent.requiredLabel}</span>
        </label>
        <textarea
          aria-describedby={errors.details ? "details-error" : undefined}
          aria-invalid={Boolean(errors.details)}
          id="details"
          name="details"
          placeholder={contactPageContent.placeholders.details}
          required
          rows={7}
        />
        {errors.details ? <p id="details-error">{errors.details}</p> : null}
      </div>

      <div className="form-submit-row">
        <button disabled={status === "submitting"} type="submit">
          {contactContent.submitLabel}
        </button>
        <p aria-live="assertive" role="status">
          {message}
        </p>
      </div>

      {!endpoint ? (
        <div className="form-endpoint-notice">
          <p>{contactPageContent.endpointNotice}</p>
          <a href={`mailto:${contactDetails.email}`}>
            {contactPageContent.emailFallback}
          </a>
        </div>
      ) : null}
    </form>
  );
}

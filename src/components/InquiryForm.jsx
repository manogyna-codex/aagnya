"use client";

import { useEffect, useRef, useState } from "react";

const email = "sales@aagnya.co.in";
const sectors = ["Aerospace ground handling and support equipment", "General engineering and quality services"];
const services = [
  "Engineering & Manufacturing Support",
  "Quality Assurance / Inspection",
  "Project Management & Execution Support",
  "Trading, Sourcing & Supply Chain",
  "Product Development & DFM",
  "Technical Advisory & Consulting",
];

function InquirySelect({ id, label, options }) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-sm font-semibold" htmlFor={id}>{label}</label>
      <select id={id} name={id} className="inquiry-field">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  );
}

export function InquiryForm() {
  const [draft, setDraft] = useState(null);
  const statusRef = useRef(null);
  const prepareRef = useRef(null);

  useEffect(() => {
    if (draft) statusRef.current?.focus();
  }, [draft]);

  function prepareEmail(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    for (const key of ["name", "company", "notes"]) {
      if (!values.get(key).trim()) {
        const field = form.elements.namedItem(key);
        field.value = "";
        field.reportValidity();
        return;
      }
    }
    const { name, company, workEmail, sector, service, notes } = Object.fromEntries(
      [...values].map(([key, value]) => [key, value.trim()]),
    );
    const subject = `[Project Inquiry] ${company} - ${sector}`;
    const body = `Dear AAGNYA Q&PRO team,\n\nWe would like to discuss our project requirements.\n\nContact name: ${name}\nCompany: ${company}\nWork email: ${workEmail}\nTarget sector: ${sector}\nPrimary service: ${service}\n\nProject details:\n${notes}\n\nBest regards,\n${name}`;
    setDraft({ company, href: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` });
  }

  function editDraft() {
    setDraft(null);
    window.requestAnimationFrame(() => prepareRef.current?.focus());
  }

  return (
    <>
      <div hidden={Boolean(draft)}>
        <p className="mb-5 text-base leading-relaxed text-brand-muted">Prepare an email to our engineering team at <strong>{email}</strong>. Required fields are marked with an asterisk.</p>
        <form onSubmit={prepareEmail} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inquiry-name" className="mb-1.5 block text-sm font-semibold">Full name *</label>
              <input id="inquiry-name" name="name" autoComplete="name" maxLength={100} required className="inquiry-field" />
            </div>
            <div>
              <label htmlFor="inquiry-company" className="mb-1.5 block text-sm font-semibold">Company or organization *</label>
              <input id="inquiry-company" name="company" autoComplete="organization" maxLength={120} required className="inquiry-field" />
            </div>
          </div>
          <div>
            <label htmlFor="inquiry-email" className="mb-1.5 block text-sm font-semibold">Work email *</label>
            <input id="inquiry-email" type="email" name="workEmail" autoComplete="email" maxLength={254} required className="inquiry-field" />
          </div>
          <InquirySelect id="sector" label="Target sector" options={sectors} />
          <InquirySelect id="service" label="Primary capability needed" options={services} />
          <div>
            <label htmlFor="inquiry-notes" className="mb-1.5 block text-sm font-semibold">Project details or drawing scope *</label>
            <textarea id="inquiry-notes" name="notes" rows={5} maxLength={1600} required className="inquiry-field" placeholder="Include the component, estimated quantity, materials, timeline, or inspection scope." />
          </div>
          <button ref={prepareRef} className="button button-dark" type="submit">Prepare email</button>
        </form>
      </div>
      {draft && (
        <div className="rounded-2xl border border-brand-border bg-brand-bgLight p-5 sm:p-6">
          <h3 ref={statusRef} tabIndex={-1} className="font-display text-2xl font-bold text-brand-navy">Your email is ready</h3>
          <p className="mt-2 leading-relaxed text-brand-muted">Open the inquiry for {draft.company} in your email app to review and send it to {email}.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={draft.href} className="button button-dark">Open email draft</a>
            <button type="button" onClick={editDraft} className="button border border-brand-border bg-white text-brand-navy hover:bg-slate-50">Edit inquiry</button>
          </div>
        </div>
      )}
    </>
  );
}

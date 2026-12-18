"use client";

import { useId, useRef, useState } from "react";

import { quoteFormOptions } from "@/data/site";
import { recordConversion, analyticsService, analyticsSize } from "@/lib/analytics";
import { junkRemovalSmsHref } from "@/lib/junk-removal";
import { quoteServices, type QuoteService } from "@/lib/quote-request";
import { siteConfig, smsHref, telHref } from "@/lib/site";
import { ButtonLink } from "./button-link";

type Values = {
  service: QuoteService;
  firstName: string; lastName: string; phone: string; email: string;
  projectAddress: string; city: string; zipCode: string;
  projectType: string; dumpsterSize: string; preferredDeliveryDate: string;
  rentalTimeframe: string; projectDetails: string;
  materialsDescription: string; estimatedAmount: string; preferredServiceDate: string; additionalInformation: string;
};
type Errors = Partial<Record<keyof Values, string>>;
const initialValues: Values = {
  service: "Dumpster Rental", firstName: "", lastName: "", phone: "", email: "", projectAddress: "", city: "", zipCode: "",
  projectType: "", dumpsterSize: "Not Sure", preferredDeliveryDate: "", rentalTimeframe: "", projectDetails: "",
  materialsDescription: "", estimatedAmount: "", preferredServiceDate: "", additionalInformation: "",
};
function validDate(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!quoteServices.includes(values.service)) errors.service = "Choose dumpster rental or junk removal.";
  if (!values.firstName.trim()) errors.firstName = "Enter your name.";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.phone = "Enter a phone number with 10 to 15 digits.";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address, or leave it blank.";
  if (!values.projectAddress.trim()) errors.projectAddress = "Enter the project address or service location.";
  if (values.zipCode.trim() && !/^\d{5}$/.test(values.zipCode.trim())) errors.zipCode = "Enter a 5-digit ZIP code, or leave it blank.";
  const dateField = values.service === "Junk Removal" ? "preferredServiceDate" : "preferredDeliveryDate";
  if (values[dateField] && !validDate(values[dateField])) errors[dateField] = "Choose a valid date, or leave it blank.";
  if (values.service === "Junk Removal" && !values.materialsDescription.trim()) errors.materialsDescription = "Describe the items or materials to remove.";
  return errors;
}

export function QuoteForm({ initialService = "Dumpster Rental" }: { initialService?: QuoteService }) {
  const [values, setValues] = useState<Values>(() => ({ ...initialValues, service: initialService }));
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const requestKey = useRef<string | undefined>(undefined);
  const inFlight = useRef(false);
  const completed = useRef(false);
  const started = useRef(false);
  const requestNumber = useRef(0);
  const formId = useId();
  const junk = values.service === "Junk Removal";
  const context = { service: analyticsService(values.service) };

  function startForm() {
    if (started.current) return;
    started.current = true;
    recordConversion("quote_form_start", context);
  }
  function change(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => name === "service" ? {} : ({ ...current, [name]: undefined }));
    completed.current = false;
    requestKey.current = undefined;
    setState("idle");
    if (name === "service") recordConversion("quote_service_select", { service: analyticsService(value) });
    if (name === "dumpsterSize") recordConversion("dumpster_size_select", { ...context, size: analyticsSize(value) });
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || completed.current) return;
    startForm();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    inFlight.current = true;
    setState("submitting");
    const submission = ++requestNumber.current;
    const contact = {
      service: values.service, firstName: values.firstName, lastName: values.lastName,
      companyWebsite: (formRef.current?.elements.namedItem("companyWebsite") as HTMLInputElement | null)?.value ?? "",
      phone: values.phone, email: values.email, projectAddress: values.projectAddress, city: values.city, zipCode: values.zipCode,
    };
    const body = junk ? {
      ...contact, materialsDescription: values.materialsDescription, estimatedAmount: values.estimatedAmount,
      preferredServiceDate: values.preferredServiceDate, additionalInformation: values.additionalInformation,
    } : {
      ...contact, projectType: values.projectType, dumpsterSize: values.dumpsterSize,
      preferredDeliveryDate: values.preferredDeliveryDate, rentalTimeframe: values.rentalTimeframe, projectDetails: values.projectDetails,
    };
    try {
      requestKey.current ??= globalThis.crypto?.randomUUID?.();
      const response = await fetch("/api/quote-request", { method: "POST", headers: { "Content-Type": "application/json", ...(requestKey.current ? { "Idempotency-Key": requestKey.current } : {}) }, body: JSON.stringify(body) });
      if (!response.ok) throw new Error("Quote request failed.");
      completed.current = true;
      setState("success");
      recordConversion("quote_submit_success", { ...context, ...(junk ? {} : { size: analyticsSize(values.dumpsterSize) }) }, `${formId}:${submission}`);
    } catch {
      setState("error");
    } finally {
      inFlight.current = false;
    }
  }

  function field(name: keyof Values, label: string, options: {
    type?: string; required?: boolean; maxLength?: number; placeholder?: string; options?: readonly string[]; textarea?: boolean; autoComplete?: string;
  } = {}) {
    const id = `${formId}-${name}`;
    const shared = {
      id, name, value: values[name], onChange: change, disabled: state === "submitting",
      required: options.required, "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${id}-error` : undefined,
      className: "mt-2 min-h-11 w-full rounded-md border border-brand-sand bg-white px-4 py-3 text-sm text-brand-ink focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy",
    };
    return (
      <div>
        <label htmlFor={id} className="text-sm font-semibold text-brand-navy">{label}</label>
        {options.options ? (
          <select {...shared}>
            {name !== "service" ? <option value="">Select an option</option> : null}
            {options.options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        ) : options.textarea ? (
          <textarea {...shared} rows={4} maxLength={options.maxLength} placeholder={options.placeholder} />
        ) : (
          <input {...shared} type={options.type ?? "text"} maxLength={options.maxLength} autoComplete={options.autoComplete} placeholder={options.placeholder} />
        )}
        {errors[name] ? <p id={`${id}-error`} className="mt-2 text-sm text-red-700">{errors[name]}</p> : null}
      </div>
    );
  }

  return (
    <div className="card-surface p-6 sm:p-8 scroll-mt-24" id="quote-form" data-analytics-service={junk ? "junk_removal" : "dumpster_rental"}>
      <p className="eyebrow">Request a quote</p>
      <h2 className="mt-3 font-heading text-4xl uppercase tracking-[0.05em] text-brand-navy">Tell us what you need</h2>
      <p className="mt-4 text-base leading-7 text-brand-ink/80">Share your name, phone number, and project location to get started. Email and extra details are optional. We will confirm the service, quote, and availability with you.</p>
      <p className="mt-4 text-sm leading-7 text-brand-ink/80">{junk ? "Please text photos of the items and access conditions so we can evaluate the job before scheduling." : "Not sure which dumpster fits? Choose Not Sure and tell us what you know about the project."}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ButtonLink href={junk ? junkRemovalSmsHref() : smsHref()}>Text {siteConfig.phoneDisplay}</ButtonLink>
        <ButtonLink href={telHref()} variant="secondary">Call ProSite</ButtonLink>
      </div>
      <form ref={formRef} onSubmit={submit} onFocusCapture={startForm} noValidate aria-busy={state === "submitting"} className="mt-8 grid gap-5 md:grid-cols-2">
        <div hidden aria-hidden="true"><label htmlFor={`${formId}-website`}>Leave this field empty</label><input id={`${formId}-website`} name="companyWebsite" tabIndex={-1} autoComplete="off" /></div>
        <div className="md:col-span-2">{field("service", "Service requested", { options: quoteServices })}</div>
        {field("firstName", "Your name", { required: true, maxLength: 100, autoComplete: "name" })}
        {field("phone", "Phone number", { type: "tel", required: true, maxLength: 32, autoComplete: "tel" })}
        {field("email", "Email (optional)", { type: "email", maxLength: 254, autoComplete: "email" })}
        {field("projectAddress", junk ? "Service location" : "Delivery address or service location", { required: true, maxLength: 200, placeholder: "Include the city or community if known", autoComplete: "street-address" })}
        {junk ? (
          <div className="md:col-span-2">{field("materialsDescription", "Items or materials to remove", { required: true, maxLength: 4000, textarea: true, placeholder: "Describe the items and whether they are inside or outside." })}</div>
        ) : (
          <>
            {field("dumpsterSize", "Dumpster size", { options: quoteFormOptions.dumpsterSizes })}
            {field("preferredDeliveryDate", "Preferred delivery date (optional)", { type: "date" })}
            <div className="md:col-span-2">{field("projectDetails", "Project description (optional)", { textarea: true, maxLength: 4000, placeholder: "Describe the work, materials, or access if you know them." })}</div>
          </>
        )}
        <details className="md:col-span-2 rounded-md border border-brand-sand p-4" open={Boolean(errors.city || errors.zipCode || errors.preferredServiceDate)}>
          <summary className="cursor-pointer text-sm font-semibold text-brand-navy">Add more project details (optional)</summary>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {field("city", "City (optional)", { maxLength: 100, autoComplete: "address-level2" })}
            {field("zipCode", "ZIP code (optional)", { maxLength: 5, autoComplete: "postal-code" })}
            {junk ? <>
              {field("estimatedAmount", "Estimated amount (optional)", { maxLength: 1000 })}
              {field("preferredServiceDate", "Preferred service date (optional)", { type: "date" })}
              <div className="md:col-span-2">{field("additionalInformation", "Access or additional information (optional)", { textarea: true, maxLength: 4000, placeholder: "Mention stairs, tight spaces, delicate furnishings, and any access conditions." })}</div>
            </> : <>
              {field("projectType", "Project type (optional)", { options: quoteFormOptions.projectTypes })}
              {field("rentalTimeframe", "Rental timeframe (optional)", { options: quoteFormOptions.timeframes })}
            </>}
          </div>
        </details>
        {Object.values(errors).some(Boolean) ? <p role="alert" className="md:col-span-2 text-sm text-red-700">Please check the highlighted fields. Your details are still here.</p> : null}
        <div className="md:col-span-2"><button type="submit" disabled={state === "submitting" || state === "success"} className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-green px-6 py-3 text-sm font-semibold text-brand-navy disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-brand-green">{state === "submitting" ? "Sending…" : state === "success" ? "Request sent" : "Request My Quote"}</button></div>
        {state === "success" ? <p role="status" className="md:col-span-2 rounded-md border border-brand-green/30 bg-brand-green/10 p-4 text-sm text-brand-navy">Thanks — your quote request has been sent. We will follow up using the contact information provided.</p> : null}
        {state === "error" ? <p role="alert" className="md:col-span-2 rounded-md border border-red-700/30 bg-red-50 p-4 text-sm text-red-700">Your request could not be sent. Your details are saved in this form so you can try again, or <a href={telHref()} className="font-semibold underline">call</a> or <a href={junk ? junkRemovalSmsHref() : smsHref()} className="font-semibold underline">text {siteConfig.phoneDisplay}</a>.</p> : null}
      </form>
    </div>
  );
}

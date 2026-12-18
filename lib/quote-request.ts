import { quoteFormOptions } from "@/data/site";

export const quoteServices = ["Dumpster Rental", "Junk Removal"] as const;
export type QuoteService = (typeof quoteServices)[number];

type ContactDetails = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  projectAddress: string;
  city: string;
  zipCode: string;
};

type RentalQuote = ContactDetails & {
  service: "Dumpster Rental";
  projectType: string;
  dumpsterSize: string;
  preferredDeliveryDate: string;
  rentalTimeframe: string;
  projectDetails: string;
};

type JunkQuote = ContactDetails & {
  service: "Junk Removal";
  materialsDescription: string;
  estimatedAmount: string;
  preferredServiceDate: string;
  additionalInformation: string;
};

export type QuoteRequest = RentalQuote | JunkQuote;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function readRequiredString(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= maxLength ? trimmed : null;
}

function readOptionalString(value: unknown, maxLength: number) {
  if (value === undefined) return "";
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length <= maxLength ? trimmed : null;
}

function isValidDate(value: string) {
  if (!datePattern.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseQuoteRequest(payload: unknown): QuoteRequest | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
  const form = payload as Record<string, unknown>;
  if (form.companyWebsite !== undefined && form.companyWebsite !== "") return null;
  for (const field of ["firstName", "lastName", "phone", "email"]) {
    if (typeof form[field] === "string" && /[\u0000-\u001f\u007f]/.test(form[field] as string)) return null;
  }
  // Older rental forms do not send a service field. Keep those requests valid.
  const service = form.service === undefined ? "Dumpster Rental" : form.service;
  if (service !== "Dumpster Rental" && service !== "Junk Removal") return null;

  const firstName = readRequiredString(form.firstName, 100);
  const lastName = readOptionalString(form.lastName, 100);
  const phone = readRequiredString(form.phone, 32);
  const email = readOptionalString(form.email, 254);
  const projectAddress = readRequiredString(form.projectAddress, 200);
  const city = readOptionalString(form.city, 100);
  const zipCode = readOptionalString(form.zipCode, 5);
  const phoneDigits = phone?.replace(/\D/g, "") ?? "";

  if (!firstName || lastName === null || !phone || phoneDigits.length < 10 || phoneDigits.length > 15 ||
    email === null || (email && !emailPattern.test(email)) || !projectAddress || city === null ||
    zipCode === null || (zipCode && !/^\d{5}$/.test(zipCode))) {
    return null;
  }
  const contact = { firstName, lastName, phone, email, projectAddress, city, zipCode };

  if (service === "Junk Removal") {
    const materialsDescription = readRequiredString(form.materialsDescription, 4_000);
    const estimatedAmount = readOptionalString(form.estimatedAmount, 1_000);
    const preferredServiceDate = readOptionalString(form.preferredServiceDate, 10);
    const additionalInformation = readOptionalString(form.additionalInformation, 4_000);
    if (!materialsDescription || estimatedAmount === null || preferredServiceDate === null ||
      additionalInformation === null || (preferredServiceDate && !isValidDate(preferredServiceDate))) return null;
    return { ...contact, service, materialsDescription, estimatedAmount, preferredServiceDate, additionalInformation };
  }

  const projectType = readOptionalString(form.projectType, 100);
  const dumpsterSize = form.dumpsterSize === undefined || form.dumpsterSize === "" ? "Not Sure" : readRequiredString(form.dumpsterSize, 40);
  const preferredDeliveryDate = readOptionalString(form.preferredDeliveryDate, 10);
  const rentalTimeframe = readOptionalString(form.rentalTimeframe, 50);
  const projectDetails = readOptionalString(form.projectDetails, 4_000);
  if (projectType === null || (projectType && !quoteFormOptions.projectTypes.includes(projectType)) ||
    !dumpsterSize || !quoteFormOptions.dumpsterSizes.includes(dumpsterSize) ||
    preferredDeliveryDate === null || (preferredDeliveryDate && !isValidDate(preferredDeliveryDate)) ||
    rentalTimeframe === null || (rentalTimeframe && !quoteFormOptions.timeframes.includes(rentalTimeframe)) || projectDetails === null) return null;
  return { ...contact, service, projectType, dumpsterSize, preferredDeliveryDate, rentalTimeframe, projectDetails };
}

export function formatQuoteRequest(quote: QuoteRequest) {
  const contact = [
    "New ProSite Dumpsters quote request",
    `Service: ${quote.service}`,
    "",
    `Name: ${[quote.firstName, quote.lastName].filter(Boolean).join(" ")}`,
    `Phone: ${quote.phone}`,
    `Email: ${quote.email || "Not provided; follow up by phone"}`,
    `Project address: ${quote.projectAddress}`,
    `City: ${quote.city || "Not provided"}`,
    `ZIP code: ${quote.zipCode || "Not provided"}`,
  ];
  return (quote.service === "Dumpster Rental" ? [
    ...contact,
    `Project type: ${quote.projectType || "Not specified"}`,
    `Dumpster size: ${quote.dumpsterSize}`,
    `Preferred delivery date: ${quote.preferredDeliveryDate || "To be discussed"}`,
    `Rental timeframe: ${quote.rentalTimeframe || "To be discussed"}`,
    "", "Project details:", quote.projectDetails || "Not provided",
  ] : [
    ...contact,
    "", "Materials to remove:", quote.materialsDescription,
    `Estimated amount: ${quote.estimatedAmount || "Not provided"}`,
    `Preferred service date: ${quote.preferredServiceDate || "Not specified"}`,
    "", "Additional information:", quote.additionalInformation || "Not provided",
  ]).join("\n");
}

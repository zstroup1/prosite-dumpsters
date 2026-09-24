import { NextResponse } from "next/server";
import { Resend } from "resend";

import { quoteFormOptions } from "@/data/site";

type QuoteRequest = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  projectAddress: string;
  city: string;
  zipCode: string;
  projectType: string;
  dumpsterSize: string;
  preferredDeliveryDate: string;
  rentalTimeframe: string;
  projectDetails: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function readRequiredString(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  return trimmed && trimmed.length <= maxLength ? trimmed : null;
}

function isValidDate(value: string) {
  if (!datePattern.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function parseQuoteRequest(payload: unknown): QuoteRequest | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;

  const form = payload as Record<string, unknown>;
  const firstName = readRequiredString(form.firstName, 100);
  const lastName = readRequiredString(form.lastName, 100);
  const phone = readRequiredString(form.phone, 32);
  const email = readRequiredString(form.email, 254);
  const projectAddress = readRequiredString(form.projectAddress, 200);
  const city = readRequiredString(form.city, 100);
  const zipCode = readRequiredString(form.zipCode, 5);
  const projectType = readRequiredString(form.projectType, 100);
  const dumpsterSize = readRequiredString(form.dumpsterSize, 40);
  const preferredDeliveryDate = readRequiredString(form.preferredDeliveryDate, 10);
  const rentalTimeframe = readRequiredString(form.rentalTimeframe, 50);
  const projectDetails = readRequiredString(form.projectDetails, 4_000);

  const phoneDigits = phone?.replace(/\D/g, "") ?? "";

  if (
    !firstName ||
    !lastName ||
    !phone ||
    phoneDigits.length < 10 ||
    phoneDigits.length > 15 ||
    !email ||
    !emailPattern.test(email) ||
    !projectAddress ||
    !city ||
    !zipCode ||
    !/^\d{5}$/.test(zipCode) ||
    !projectType ||
    !quoteFormOptions.projectTypes.includes(projectType) ||
    !dumpsterSize ||
    !quoteFormOptions.dumpsterSizes.includes(dumpsterSize) ||
    !preferredDeliveryDate ||
    !isValidDate(preferredDeliveryDate) ||
    !rentalTimeframe ||
    !quoteFormOptions.timeframes.includes(rentalTimeframe) ||
    !projectDetails
  ) {
    return null;
  }

  return {
    firstName,
    lastName,
    phone,
    email,
    projectAddress,
    city,
    zipCode,
    projectType,
    dumpsterSize,
    preferredDeliveryDate,
    rentalTimeframe,
    projectDetails,
  };
}

function formatQuoteRequest(quote: QuoteRequest) {
  return [
    "New ProSite Dumpsters quote request",
    "",
    `Name: ${quote.firstName} ${quote.lastName}`,
    `Phone: ${quote.phone}`,
    `Email: ${quote.email}`,
    `Project address: ${quote.projectAddress}`,
    `City: ${quote.city}`,
    `ZIP code: ${quote.zipCode}`,
    `Project type: ${quote.projectType}`,
    `Dumpster size: ${quote.dumpsterSize}`,
    `Preferred delivery date: ${quote.preferredDeliveryDate}`,
    `Rental timeframe: ${quote.rentalTimeframe}`,
    "",
    "Project details:",
    quote.projectDetails,
  ].join("\n");
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const quote = parseQuoteRequest(payload);

  if (!quote) {
    return NextResponse.json({ error: "Please provide valid quote request details." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Quote request email is not configured.");
    return NextResponse.json({ error: "Email delivery is unavailable." }, { status: 503 });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: ["services@prositedumpsters.com"],
      replyTo: quote.email,
      subject: `New Quote Request - ${quote.firstName} ${quote.lastName}`,
      text: formatQuoteRequest(quote),
    });

    if (error) {
      console.error("Resend could not send quote request email.", error);
      return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
    }
  } catch (error) {
    console.error("Quote request email delivery failed.", error);
    return NextResponse.json({ error: "Email delivery failed." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

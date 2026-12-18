import { smsHref } from "./site";

export const junkRemovalQuoteHref = "/contact?service=junk-removal#quote-form";
export function junkRemovalSmsHref() {
  return smsHref("Hi, I'm interested in getting a quote for junk removal. Can you provide more information?");
}

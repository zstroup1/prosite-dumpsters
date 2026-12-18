import { approvedReviews } from "@/data/reviews";
import { siteConfig } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function CustomerReviews() {
  if (!approvedReviews.length) return null;
  return <section className="section-space bg-brand-mist"><div className="container-shell">
    <SectionHeading eyebrow="Customer feedback" title="Reviews shared by our customers" />
    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{approvedReviews.map((review) => <figure key={`${review.customerDisplayName}-${review.sourceUrl}`} className="card-surface p-6">
      <p aria-label={`${review.rating} out of 5 stars`} className="font-semibold text-brand-navy">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
      <blockquote className="mt-4 text-sm leading-7">{review.text}</blockquote>
      <figcaption className="mt-5 text-sm"><span className="font-semibold">{review.customerDisplayName}</span> · <a href={review.sourceUrl} rel="noopener noreferrer" className="underline">{review.source}</a>{review.reviewedAt ? <> · <time dateTime={review.reviewedAt}>{review.reviewedAt}</time></> : null}</figcaption>
    </figure>)}</div>
    <p className="mt-6 text-sm"><a href={siteConfig.googleBusinessProfileUrl} className="font-semibold underline" rel="noopener noreferrer">View ProSite on Google</a> · <a href={siteConfig.googleReviewUrl} className="font-semibold underline" rel="noopener noreferrer">Share your experience on Google</a></p>
  </div></section>;
}

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { LIMA_CONFIG } from "@/data/content";
import { container } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Privacy policy | Lima Innovations",
  description: "How Lima Innovations collects and uses the information you share through this website.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 2, 2026";

const linkClass = "font-semibold text-forest underline decoration-cedar underline-offset-4";

export default function PrivacyPage() {
  const { legalName, phone, phoneHref, email, emailHref } = LIMA_CONFIG.company;

  return (
    <div className="bg-paper pt-[72px]">
      <article className={`${container} max-w-[760px] py-16 text-ink sm:py-24`}>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-tight">Privacy policy</h1>
        <p className="mt-3 text-granite">Last updated {UPDATED}</p>

        <div className="mt-10 space-y-10 text-[17px] leading-relaxed [&_h2]:font-display [&_h2]:text-[26px] [&_h2]:leading-tight [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
          <section>
            <h2>Who we are</h2>
            <p>
              This website belongs to {legalName}, an exterior contractor based in Loveland, Colorado. This page explains
              what information we collect when you use the site and what we do with it.
            </p>
          </section>

          <section>
            <h2>What we collect</h2>
            <p>When you ask for a quote, we receive what you type into the form:</p>
            <ul>
              <li>your name, phone number and email address</li>
              <li>the service you are interested in and your town</li>
              <li>any notes you add about the project</li>
            </ul>
            <p>
              The form is delivered to our email by Web3Forms, a form delivery service. We do not ask for payment details
              on this site.
            </p>
          </section>

          <section>
            <h2>How we use it</h2>
            <p>
              We use your details only to answer your request: to call or email you, schedule an estimate and prepare a
              quote. We do not sell or rent your information, and we do not add you to a mailing list.
            </p>
          </section>

          <section>
            <h2>Advertising and cookies</h2>
            <p>
              We advertise with Google Ads. To learn which ads bring in customers, the site may load the Google tag,
              which uses cookies to note when a visitor who came from one of our ads sends the quote form or taps our
              phone number. Google handles that data under its own{" "}
              <a href="https://policies.google.com/privacy" className={linkClass} rel="noopener noreferrer" target="_blank">
                privacy policy
              </a>
              . You can turn off personalized ads in your{" "}
              <a href="https://adssettings.google.com" className={linkClass} rel="noopener noreferrer" target="_blank">
                Google ad settings
              </a>{" "}
              or block cookies in your browser.
            </p>
          </section>

          <section>
            <h2>How long we keep it</h2>
            <p>
              We keep quote requests for as long as we need them to follow up on your project and keep our job records.
              Ask us at any time and we will delete them.
            </p>
          </section>

          <section>
            <h2>Your choices</h2>
            <p>
              You can ask to see, correct or delete the information you sent us. Call{" "}
              <a href={phoneHref} className={`${linkClass} tabular-nums`}>
                {phone}
              </a>{" "}
              or email{" "}
              <a href={emailHref} className={`${linkClass} break-all`}>
                {email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2>Changes</h2>
            <p>
              If we change this policy, we will update the date at the top of this page.{" "}
              <Link href="/" className={linkClass}>
                Back to the home page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}

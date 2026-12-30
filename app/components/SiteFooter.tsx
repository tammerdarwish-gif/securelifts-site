import Link from "next/link";
import { SITE_IDENTITY } from "@/lib/siteIdentity";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 pt-8 pb-24 text-sm text-slate-600 md:pb-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-4">
          <p>
            &copy; {new Date().getFullYear()} SecureLifts Garage Doors. All rights
            reserved.
          </p>
          <ul className="space-y-3">
            {SITE_IDENTITY.locations.map((location) => (
              <li key={location.id}>
                <p className="font-semibold text-slate-600">{location.label}</p>
                <address className="mt-1 not-italic">
                  <a
                    href={location.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Get directions to ${location.label}: ${location.displayAddress} (opens in a new tab)`}
                    className="font-semibold text-slate-900 underline-offset-4 hover:underline"
                  >
                    {location.displayAddress}
                  </a>
                </address>
              </li>
            ))}
          </ul>
          <p>
            <a
              href={SITE_IDENTITY.phoneHref}
              className="font-semibold text-slate-900 underline-offset-4 hover:underline"
            >
              {SITE_IDENTITY.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          <Link
            href="/ai-garage-door-answers"
            className="font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            Garage Door Answers
          </Link>
          <Link
            href="/privacy-policy"
            className="font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

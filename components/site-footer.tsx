import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { FacebookIcon, InstagramIcon } from "@/components/icons";

const productLinks = [
  { label: "Search", href: "/search" },
  { label: "FAQs", href: "/faq" },
  { label: "Track Order", href: "/track-order" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-card text-ink">
      <div className="mx-auto w-full max-w-7xl px-4 pb-0 pt-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white shadow-sm ring-4 ring-page">
                <Image src={site.logo} alt={site.name} fill sizes="64px" className="object-contain" />
              </span>
              <div>
                <p className="eyebrow text-brand">AZFOODCORNER</p>
                <p className="mt-0.5 font-display text-[22px] font-bold leading-tight">{site.name}</p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
              {site.description}
            </p>

            <div className="mt-4 flex items-center gap-3">
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-brand transition hover:opacity-75"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-brand transition hover:opacity-75"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 text-sm text-ink-soft sm:grid-cols-2">
            <nav aria-label="Product">
              <h2 className="eyebrow mb-4 text-ink">Product</h2>
              <ul className="space-y-2.5">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-brand">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="eyebrow mb-4 text-ink">Information</h2>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/faq" className="transition-colors hover:text-brand">
                    Contact for hours
                  </Link>
                </li>
                <li>
                  <a href={site.phoneHref} className="transition-colors hover:text-brand">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-brand">
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-brand/15 pb-8 pt-8 text-sm text-ink-soft">
          <p>
            Powered by{" "}
            <a
              href={site.footerCredit.href}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-ink transition-colors hover:text-brand"
            >
              {site.footerCredit.name}
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-brand">
              Privacy Policy
            </Link>
            <Link href="/faq" className="transition-colors hover:text-brand">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { contact } from "@/data/contact";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries";
import { Logo } from "@/components/brand/Logo";

export function Footer({ locale, dict }: { locale: Locale; dict: Dict }) {
  const year = 2026;
  return (
    <footer className="on-dark relative overflow-hidden bg-ink pb-20 pt-16 text-paper md:pb-24">
      <div className="wrap grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href={`/${locale}`} aria-label={dict.nav.home} className="text-5xl md:text-6xl">
            <Logo tone="sun" />
          </Link>
          <p className="mt-4 max-w-xs text-paper/70">{dict.footer.rights}</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm text-sun">{dict.footer.call}</h3>
          <ul className="space-y-1.5">
            {contact.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} dir="ltr" className="hover:text-sun">
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm text-sun">{dict.footer.email}</h3>
          <a href={`mailto:${contact.email}`} className="break-all hover:text-sun">
            {contact.email}
          </a>
          <h3 className="mb-3 mt-8 text-sm text-sun">{dict.footer.hours}</h3>
          <p dir={locale === "ar" ? "rtl" : "ltr"}>{dict.footer.hoursValue}</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm text-sun">{dict.footer.follow}</h3>
          <ul className="space-y-1.5">
            <li>
              <a href={contact.socials.instagram.url} target="_blank" rel="noreferrer" className="hover:text-sun">
                Instagram <span dir="ltr">{contact.socials.instagram.handle}</span>
              </a>
            </li>
            <li>
              <a href={contact.socials.tiktok.url} target="_blank" rel="noreferrer" className="hover:text-sun">
                TikTok <span dir="ltr">{contact.socials.tiktok.handle}</span>
              </a>
            </li>
            <li>
              <a href={contact.socials.facebook.url} target="_blank" rel="noreferrer" className="hover:text-sun">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 pt-6 text-sm text-paper/55">
        <span>
          © {year} {dict.footer.rights}
        </span>
        <span>{dict.footer.mockup}</span>
      </div>
    </footer>
  );
}

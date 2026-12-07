import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, num } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { bikisMenu } from "@/data/bikis-menu";
import { stations } from "@/data/booking-options";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { MenuList } from "@/components/sections/BikisMenu";
import { PalmLeaf, stickerFor } from "@/components/brand/Stickers";
import { PrintButton } from "@/components/menu/PrintButton";
import { BikisWordmark } from "@/components/brand/BikisWordmark";

export async function generateMetadata({ params }: PageProps<"/[lang]/menu">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: getDictionary(lang).menuPage.metaTitle };
}

export default async function MenuPage({ params }: PageProps<"/[lang]/menu">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const m = dict.menuPage;

  return (
    <>
      <Nav solid />
      <main className="bg-paper pb-24 pt-28">
        <header className="wrap">
          <h1 className="display text-mega">{m.title}</h1>
          <p className="mt-6 max-w-[48ch] text-xl">{m.sub}</p>
          <div className="no-print mt-8 flex flex-wrap gap-3">
            <Link href={`/${lang}/book`} className="sticker rounded-full bg-ink px-6 py-3 font-semibold text-sun">
              {dict.nav.book}
            </Link>
            <a href="/media/brand/bikis-menu.pdf" download className="rounded-full border-[3px] border-ink px-6 py-3 font-semibold">
              {dict.bikis.pdf}
            </a>
            <PrintButton label={m.print} />
          </div>
        </header>

        {/* Biki's — styled like the printed menu */}
        <section className="wrap mt-16" aria-labelledby="bikis-full">
          <div className="relative overflow-hidden rounded-t-[min(40vw,420px)] rounded-b-[2rem] border-[3px] border-indigo bg-mustard px-5 pb-14 pt-24 md:px-14 md:pt-32">
            <PalmLeaf className="pointer-events-none absolute -start-10 top-40 w-44 -scale-x-100 md:w-64" />
            <PalmLeaf className="pointer-events-none absolute -end-12 bottom-10 w-44 md:w-64" />
            <h2 id="bikis-full">
              <BikisWordmark className="mx-auto w-[min(100%,520px)]" sub={lang === "ar" ? "المنيو" : "MENU"} label={dict.bikis.title} />
            </h2>
            <div className="relative mx-auto mt-14 grid max-w-5xl gap-14 md:grid-cols-2 md:gap-x-16">
              {bikisMenu.map((cat) => {
                const S = stickerFor[cat.sticker];
                return (
                  <section key={cat.id} className="break-inside-avoid">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h3 className="bikis text-4xl text-tomato-ink md:text-5xl">{cat.title[lang]}</h3>
                      <S className="w-16 shrink-0" />
                    </div>
                    <MenuList catId={cat.id} locale={lang} dict={dict} compact />
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        {/* Catering stations */}
        <section className="wrap mt-24" aria-labelledby="stations-full">
          <h2 id="stations-full" className="display text-huge">
            {m.stationsTitle}
          </h2>
          <p className="mt-4 text-xl">{m.stationsSub}</p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {stations.map((s) => (
              <article key={s.id} className="sticker break-inside-avoid overflow-hidden rounded-[1.6rem] bg-paper">
                <Image src={s.image} alt={s.title[lang]} width={1400} height={525} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[8/3] w-full border-b-[3px] border-ink object-cover" />
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="display text-3xl">{s.title[lang]}</h3>
                    <span className="text-sm text-ink/60">
                      {num(s.items.length, lang)} {dict.stations.items}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {s.items.map((it) => (
                      <li key={it.id} className="border-b border-ink/10 pb-2">
                        <span className="font-semibold">{it.label[lang]}</span>
                        {it.hint ? <span className="text-ink/60"> — {it.hint[lang]}</span> : null}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/${lang}/book?station=${s.id}`} className="no-print mt-5 inline-block font-semibold underline decoration-2 underline-offset-4">
                    {dict.stations.add}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer locale={lang} dict={dict} />
    </>
  );
}

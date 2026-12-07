import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Nav } from "@/components/layout/Nav";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { Swirl } from "@/components/brand/Swirl";

export async function generateMetadata({ params }: PageProps<"/[lang]/book">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: getDictionary(lang).book.metaTitle };
}

export default async function BookPage({ params }: PageProps<"/[lang]/book">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <>
      <Nav solid />
      <main data-booking className="grain relative isolate min-h-dvh overflow-x-clip bg-sun">
        <Swirl className="mood-hide pointer-events-none fixed -end-[40vmax] -top-[40vmax] -z-10 size-[100vmax] opacity-50" color="#fff3a6" />
        <BookingWizard />
      </main>
    </>
  );
}

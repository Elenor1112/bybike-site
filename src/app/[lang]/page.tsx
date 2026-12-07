import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/motion/Preloader";
import { RoadProgress } from "@/components/motion/RoadProgress";
import { Hero } from "@/components/sections/Hero";
import { EventTicker } from "@/components/sections/EventTicker";
import { Story } from "@/components/sections/Story";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Worlds } from "@/components/sections/Worlds";
import { BikisMenu } from "@/components/sections/BikisMenu";
import { Stations } from "@/components/sections/Stations";
import { AddOns } from "@/components/sections/AddOns";
import { Layali } from "@/components/sections/Layali";
import { Clients } from "@/components/sections/Clients";
import { AreasMap } from "@/components/sections/AreasMap";
import { Gallery } from "@/components/sections/Gallery";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <Preloader tagline={dict.hero.lines.join(" ")} />
      <Nav />
      <main>
        <Hero />
        <EventTicker />
        <Story />
        <HowItWorks />
        <Worlds />
        <BikisMenu />
        <Stations />
        <AddOns />
        <Layali />
        <Clients />
        <AreasMap />
        <Gallery />
        <Faq />
        <FinalCta />
      </main>
      <Footer locale={lang} dict={dict} />
      <RoadProgress />
    </>
  );
}

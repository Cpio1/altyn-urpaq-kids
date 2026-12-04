import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnrollModal } from "@/components/Enroll";
import { ShapeDefs } from "@/components/decor/ShapeDefs";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { OurDay } from "@/components/sections/OurDay";
import { Clubs } from "@/components/sections/Clubs";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Reviews } from "@/components/sections/Reviews";
import { Contacts } from "@/components/sections/Contacts";

export default function Home() {
  return (
    <>
      <ShapeDefs />
      <Header />
      <main>
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <OurDay />
        <Clubs />
        <Gallery />
        <Documents />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
      <EnrollModal />
    </>
  );
}

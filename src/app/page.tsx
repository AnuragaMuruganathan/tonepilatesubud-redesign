import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Classes } from "@/components/Classes";
import { Levels } from "@/components/Levels";
import { Instructors } from "@/components/Instructors";
import { Packages } from "@/components/Packages";
import { Rules } from "@/components/Rules";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-olive focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Experience />
        <Classes />
        <Levels />
        <Instructors />
        <Packages />
        <Rules />
        <Location />
      </main>
      <Footer year={new Date().getFullYear()} />
      <Motion />
    </>
  );
}

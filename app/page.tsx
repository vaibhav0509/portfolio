import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Experience } from "@/components/Experience";
import { Lab } from "@/components/Lab";
import { Capabilities } from "@/components/Capabilities";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SiteBehavior } from "@/components/SiteBehavior";

export default function Home() {
  return (
    <>
      <SiteBehavior />
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Lab />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { EditorDemo } from "@/components/EditorDemo";
import { Craft } from "@/components/Craft";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Spotlight } from "@/components/Spotlight";
import { ScrollProgress } from "@/components/ScrollProgress";
// import { Mascot } from "@/components/Mascot";

export default function Home() {
  return (
    <>
      <Spotlight />
      <ScrollProgress />
      {/* <Mascot /> */}
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Work />
        <EditorDemo />
        <Craft />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

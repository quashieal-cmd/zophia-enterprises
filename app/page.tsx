import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { LogoCloud } from "@/components/logo-cloud";
import { Problem } from "@/components/problem";
import { Features } from "@/components/features";
import { Ventures } from "@/components/ventures";
import { Pricing } from "@/components/pricing";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoCloud />
        <Problem />
        <Features />
        <Ventures />
        <Pricing />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

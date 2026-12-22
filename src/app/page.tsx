import { showBlog, showTestimonials } from "@/content/portfolio";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { GradientDivider } from "@/components/ui/GradientDivider";
import { ChatDock } from "@/components/chat/ChatDock";
import { CommandPalette } from "@/components/chat/CommandPalette";
import { SkipLink } from "@/components/layout/SkipLink";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main">
        <Hero />
        <AtAGlance />
        <GradientDivider />
        <About />
        <Skills />
        <GradientDivider />
        <FeaturedWork />
        <ExperienceTimeline />
        {showTestimonials && <Testimonials />}
        {showBlog && <Blog />}
        <GradientDivider />
        <Contact />
      </main>
      <Footer />
      <ChatDock />
      <CommandPalette />
    </>
  );
}

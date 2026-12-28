import { Hero } from "@/components/sections/Hero";
import { CoreValues } from "@/components/sections/CoreValues";
import { Courses } from "@/components/sections/Courses";
import { Roadmap } from "@/components/sections/Roadmap";
import { Method } from "@/components/sections/Method";
import { Teacher } from "@/components/sections/Teacher";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { siteConfig } from "@/config/site";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoreValues />
      <Courses />
      <Roadmap />
      <Method />
      <Teacher />
      <Pricing />
      {siteConfig.show.testimonials && <Testimonials />}
      <BlogPreview />
      <Faq />
      <Contact />
    </>
  );
}

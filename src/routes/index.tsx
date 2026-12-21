import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Handbook } from "@/components/site/Handbook";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About, Expertise, Services, WhyChoose } from "@/components/site/Sections";
import { HANDBOOK_SERVICE } from "@/lib/contact";

const TITLE = "SuiteAxis — NetSuite Consulting & the NetSuite Functional Handbook";
const DESCRIPTION =
  "SuiteAxis helps businesses implement, customize, integrate and optimize Oracle NetSuite, and publishes the NetSuite Functional Handbook.";

// No og:image here: the page's images are served from relative paths, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [service, setService] = useState("");

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Expertise />
        <Handbook onBuyWithoutLink={() => setService(HANDBOOK_SERVICE)} />
        <WhyChoose />
        <Contact service={service} onServiceChange={setService} />
      </main>
      <Footer />
    </div>
  );
}

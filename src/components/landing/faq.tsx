import { MessageCircle } from "lucide-react";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { faqJsonLd } from "@/lib/json-ld";
import { cn } from "@/lib/utils";

export function Faq({ faq, site }: { faq: Content["faq"]; site: Content["site"] }) {
  if (faq.items.length === 0) return null;
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-y border-line bg-deep px-4 py-20 sm:px-6 lg:px-8 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq.items)).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>{faq.label}</SectionLabel>
          <h2 id="faq-title" className="mt-3 text-3xl font-bold sm:text-5xl">
            <RichTitle value={faq.title} />
          </h2>
          {faq.intro ? <p className="mt-5 text-lg text-muted">{faq.intro}</p> : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants(), "min-h-12 px-6")}
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Ask on WhatsApp
            </a>
            <a href="#contact" className={cn(buttonVariants({ variant: "outline" }), "min-h-12 px-6")}>
              Send a message
            </a>
          </div>
        </Reveal>
        <Reveal>
          <FaqAccordion items={faq.items} />
        </Reveal>
      </div>
    </section>
  );
}

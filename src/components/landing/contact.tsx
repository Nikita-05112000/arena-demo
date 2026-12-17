import { Mail, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/landing/contact-form";
import { InstagramIcon } from "@/components/landing/instagram-icon";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import { SOCIAL_ICONS } from "@/components/landing/social-icons";
import type { Content } from "@/lib/content/schema";
import { socialLinks } from "@/lib/social";

type Channel = { icon: ReactNode; label: string; value: string; href: string; external?: boolean };

export function Contact({ contact, site }: { contact: Content["contact"]; site: Content["site"] }) {
  const channels: Channel[] = [];

  if (site.email) {
    channels.push({ icon: <Mail className="size-5" aria-hidden="true" />, label: "Email", value: site.email, href: `mailto:${site.email}` });
  }
  if (site.whatsappHref) {
    channels.push({
      icon: <MessageCircle className="size-5" aria-hidden="true" />,
      label: "WhatsApp",
      value: site.phoneDisplay || "Message us",
      href: site.whatsappHref,
      external: true,
    });
  }
  for (const social of socialLinks(site)) {
    const Icon = social.key === "instagram" ? InstagramIcon : SOCIAL_ICONS[social.key];
    channels.push({
      icon: <Icon className="size-5" aria-hidden="true" />,
      label: social.name,
      value: `Connect on ${social.name}`,
      href: social.href,
      external: true,
    });
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line bg-deep px-4 py-20 sm:px-6 lg:px-8 sm:py-24">
      <div className="pointer-events-none absolute -left-40 top-12 -z-10 size-[30rem] rounded-full bg-violet/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-[28rem] rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
      <div className="mx-auto grid max-w-site items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <Reveal className="relative">
          <div className="relative">
            <SectionLabel>{contact.label}</SectionLabel>
            <h2 id="contact-title" className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              <RichTitle value={contact.title} />
            </h2>
            {contact.intro ? <p className="mt-5 max-w-lg text-base leading-7 text-muted sm:text-lg">{contact.intro}</p> : null}
          </div>

          {channels.length > 0 ? (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map(({ icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-20 items-center gap-4 rounded-2xl border border-line glass-surface p-4 transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-lavender/40 hover:shadow-glow motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-lavender transition-colors group-hover:bg-violet/25">
                      {icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-xs uppercase tracking-wider text-muted">{label}</span>
                      <span className="block break-words font-heading text-base font-semibold">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          {contact.note ? <p className="mt-6 text-sm text-muted">{contact.note}</p> : null}
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { SOCIAL_ICONS } from "@/components/landing/social-icons";
import type { Content } from "@/lib/content/schema";
import { socialLinks } from "@/lib/social";

export function Footer({
  footer,
  site,
  variant = "home",
}: {
  footer: Content["footer"];
  site: Content["site"];
  variant?: "home" | "events";
}) {
  const contact = [
    { label: "WhatsApp SYS-Arena", href: site.whatsappHref, icon: MessageCircle, external: true },
  ];
  // Each network appears once its official link is set in site settings.
  const profiles = socialLinks(site);

  return (
    <footer className="royal-footer border-t border-gold/35 bg-royal text-warm-white">
      {/* Three equal columns and a full-width bottom bar, aligned like event.sys-arena.co.in. */}
      <div className="mx-auto grid max-w-site gap-10 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-3 lg:px-8">
        <div>
          <Logo />
          {footer.blurb ? <p className="mt-3 text-sm text-muted">{footer.blurb}</p> : null}
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-12 gap-y-8">
          {footer.columns.map((col, i) => (
            <div key={i}>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">{col.title}</h2>
              <ul className="mt-4 grid gap-2.5 text-sm">
                {col.links.map((l, j) => (
                  <li key={j}>
                    <a
                      href={variant === "events" && l.href.startsWith("#") ? `/${l.href}` : l.href}
                      className="rounded text-muted hover:text-fg"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="grid gap-6">
          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">Contact</h2>
            <ul className="mt-4 flex gap-3">
              {contact.map(({ label, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid size-11 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-lavender/40 hover:text-fg"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {profiles.length > 0 ? (
            <div>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">Follow SYS-Arena</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {profiles.map(({ key, name, href }) => {
                  const Icon = SOCIAL_ICONS[key];
                  return (
                    <li key={key}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`SYS-Arena on ${name} (opens in a new tab)`}
                        title={name}
                        className="grid size-11 place-items-center rounded-xl border border-line text-muted transition hover:-translate-y-0.5 hover:border-lavender/40 hover:text-lavender motion-reduce:hover:translate-y-0"
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-site flex-wrap justify-between gap-3 px-4 py-4 text-sm text-muted sm:px-6 lg:px-8">
          <p>{footer.copyright}</p>
          <p>{footer.location}</p>
        </div>
      </div>
    </footer>
  );
}

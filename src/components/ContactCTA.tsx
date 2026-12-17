import { Container } from "./Container";
import { FadeIn } from "./motion/FadeIn";
import { site } from "@/lib/site";

export function ContactCTA() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <Container>
        <FadeIn>
          <div className="max-w-[640px]">
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-foreground leading-tight tracking-tight mb-4">
              Let&apos;s talk.
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              Curious about something I&apos;ve built, or want to talk product,
              AI, or fintech? I&apos;d like to hear from you.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:bg-accent transition-colors"
              >
                Email me
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground hover:border-foreground transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-3 text-sm font-medium text-text-secondary hover:text-foreground transition-colors"
              >
                Resume
              </a>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

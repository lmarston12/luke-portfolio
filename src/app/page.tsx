import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { getAllCaseStudies } from "@/lib/mdx";
import { SocialIcons } from "@/components/SocialIcons";
import { site } from "@/lib/site";
import { HeroReveal } from "@/components/motion/HeroReveal";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";

const competencies = [
  {
    title: "Product Strategy",
    description:
      "Defining vision, roadmaps, and OKRs for products from 0-to-1 through growth. Aligning engineering, design, legal, and leadership around shared outcomes.",
  },
  {
    title: "AI Product Development",
    description:
      "Building AI-powered products with LLMs, structured data extraction, and prompt engineering. Hands-on experience with Claude API, model evaluation, and adoption strategy.",
  },
  {
    title: "Full-Stack Building",
    description:
      "Shipping real products end-to-end: React, Next.js, Supabase, Edge Functions, Tailwind. Not just speccing: building, deploying, and iterating.",
  },
];

export default function HomePage() {
  const caseStudies = getAllCaseStudies().filter((s) => s.featured);

  return (
    <>
      {/* Hero */}
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-24">
        <Container>
          <div className="max-w-[820px]">
            <HeroReveal>
              <div className="flex items-center gap-4 mb-8">
                <Image
                  src="/images/luke-headshot.png"
                  alt="Luke Marston"
                  width={176}
                  height={176}
                  priority
                  className="h-[88px] w-[88px] rounded-full object-cover object-top ring-1 ring-border"
                />
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm text-text-secondary">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  {site.role} @ Northwestern Mutual
                </span>
              </div>
            </HeroReveal>
            <HeroReveal delay={0.1}>
              <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-foreground leading-[1.08] tracking-tight mb-6">
                Senior PM building <span className="whitespace-nowrap">AI-powered</span> products in financial services.
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.2}>
              <p className="text-lg text-text-secondary leading-relaxed max-w-[620px] mb-5">
                I turn complex problems into shipped products. Currently leading
                enterprise AI product development initiatives at Northwestern
                Mutual. Previously building data platforms, BI tools, and
                healthcare tech.
              </p>
              <p className="text-sm text-text-secondary mb-8">
                <span className="font-semibold text-accent">73%</span> advisor
                adoption in 6 months
                <span className="mx-2">&middot;</span>
                <span className="font-semibold text-accent">80%</span> less
                documentation time
                <span className="mx-2">&middot;</span>
                <span className="font-semibold text-accent">96%</span> user
                satisfaction
              </p>
            </HeroReveal>
            <HeroReveal delay={0.3}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/work"
                  className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:bg-accent transition-colors"
                >
                  View work
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground hover:border-foreground transition-colors"
                >
                  Get in touch
                </a>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-3 text-sm font-medium text-text-secondary hover:text-foreground transition-colors"
                >
                  Resume
                </a>
                <span className="hidden sm:block h-5 w-px bg-border mx-1" />
                <SocialIcons />
              </div>
            </HeroReveal>
          </div>
        </Container>
      </section>

      {/* Featured Work */}
      <section className="pb-20">
        <Container>
          <FadeIn>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-text-secondary mb-8">
              Featured Work
            </h2>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.map((study) => (
              <StaggerItem key={study.slug} className="h-full">
                <CaseStudyCard {...study} />
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>

      {/* What I Do */}
      <section className="py-20 border-t border-border">
        <Container>
          <FadeIn>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-text-secondary mb-8">
              What I Do
            </h2>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {competencies.map((c) => (
              <StaggerItem key={c.title}>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {c.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {c.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </section>
    </>
  );
}

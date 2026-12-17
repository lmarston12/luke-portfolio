import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { AnimatedTimeline } from "@/components/motion/AnimatedTimeline";
import { HeroReveal } from "@/components/motion/HeroReveal";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "About",
  description:
    "Senior Product Manager in NYC building AI-powered products in financial services.",
};

const career = [
  {
    date: "09/2022 - Present",
    title: "Northwestern Mutual",
    roles: [
      {
        date: "02/2025 - Present",
        title: "Senior Product Manager",
        description:
          "Leading 0-to-1 development of an enterprise AI platform that turns recorded Zoom meetings into AI-generated case notes, client follow-up emails, and structured data for planning applications. Reached 73% of ~25,000 eligible financial professionals within 6 months, cut documentation time from 1.5-2 hours to about 30 minutes per meeting, and raised data completeness from about 25% to about 40% of 300+ fields.",
      },
      {
        date: "03/2024 - 02/2025",
        title: "Product Manager III",
        description:
          "Led discovery and development of a held-away-assets feature to eliminate manual data re-entry across applications. Ran discovery with ~20 advisors that shaped the roadmap and directly informed the fact-extraction workflow that later reached 73% adoption.",
      },
      {
        date: "09/2022 - 03/2024",
        title: "Product Manager II",
        description:
          "Owned vision, strategy, roadmap, and KPIs for the digital factfinding application, a B2B2C product used across the advisor and client planning workflow. Grew advisor usage from 24% to 52%, reaching 100% digital market share, by prioritizing the backlog around the adoption levers that moved usage.",
      },
    ],
  },
  {
    date: "06/2021 - 09/2022",
    title: "Product Manager, Data",
    company: "EXL Service",
    description:
      "Built a data integration product on modern cloud technologies that connects to client ERP systems, standardizing data extraction and cutting ingestion time by 15%. Led business intelligence dashboards for finance KPIs and built stakeholder consensus that increased daily users by 10%.",
  },
  {
    date: "07/2020 - 06/2021",
    title: "Product Analyst",
    company: "Icario Health",
    description:
      "Led internal product tooling for a B2B healthcare technology company. Cut data discrepancies by 15% through root-cause analysis, reduced ticket turnaround time by 20% with a new Kanban workflow, and ran an A/B test that increased survey completion 5x, preserving a key customer relationship.",
  },
  {
    date: "01/2018 - 07/2020",
    title: "Product Engineer II",
    company: "Smiths Medical",
    description:
      "Led development of medical device software and documentation products. Increased infusion pump manufacturing capacity by 15% through demand planning, and set product strategy that preserved GBP 70.4M in fiscal 2019 revenue by meeting new European Union standards.",
  },
];

export default function AboutPage() {
  return (
    <section className="py-16">
      <Container width="narrow">
        <HeroReveal>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-8">
            About
          </h1>
        </HeroReveal>

        <div className="flex flex-col-reverse md:flex-row gap-8 md:gap-12 mb-16">
          <FadeIn className="md:flex-1">
            <div className="prose">
              <p>
                I&apos;m a Senior Product Manager in New York building AI-powered
                products in financial services. Right now I lead an enterprise AI
                platform at Northwestern Mutual that automates how financial
                advisors document client meetings, from Zoom recordings to
                structured data that feeds directly into planning systems.
              </p>
              <p>
                Before that I worked across data platforms, BI tools, healthcare
                technology, and medical devices. The thread through all of it:
                taking messy, complex problems and turning them into products
                people actually use.
              </p>
              <p>
                Outside of work, I continue to build things and try to keep up with the rapidly changing tech/Product Management space. Applyist is an AI-powered job
                application assistant I&apos;m building with React, Supabase, and the
                Claude API. I&apos;m also working on Headway, a financial goal
                tracking app. I&apos;ve built websites for multiple small businesses including
                a restaurant consulting firm and a dairy cattle nutrition supplement company.
              </p>
              <p>
                I studied Industrial Engineering at Iowa State and mentor students in product managers through
                the PM Club at NYU.
              </p>
              <p>
                When I&apos;m not building products, I&apos;m probably walking my
                goldendoodle, traveling by optimizing travel points, staying active, or watching one of my favorite teams.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="md:w-[280px] shrink-0">
            <Image
              src="/images/luke-headshot.png"
              alt="Luke Marston"
              width={280}
              height={350}
              className="rounded-lg w-full"
            />
          </FadeIn>
        </div>

        <FadeIn>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-text-secondary mb-8">
            Career Timeline
          </h2>
        </FadeIn>
        <AnimatedTimeline entries={career} />
      </Container>
    </section>
  );
}

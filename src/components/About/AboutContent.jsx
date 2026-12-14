import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  CodeBracketIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router";
import { aboutData } from "../../data/about";
import { site } from "../../data/site";
import Container from "../general/Container";
import PageHero from "../general/PageHero";

function AboutPortrait({ className = "" }) {
  return (
    <img
      src="/about-portrait.webp"
      alt={`Formal portrait of ${site.ownerName}`}
      width={640}
      height={854}
      loading="lazy"
      className={`aspect-[5/6] w-full max-w-[260px] rounded-2xl border border-border bg-surface object-cover object-bottom shadow-sm sm:max-w-[280px] lg:max-w-[300px] ${className}`}
    />
  );
}

function TimelineTree({ items, ItemHeading }) {
  return (
    <div className="relative mt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-2 bottom-2 left-3 w-0.5 -translate-x-1/2 bg-ink/20 md:left-1/2"
      />

      <ol className="space-y-6 md:space-y-8">
        {items.map((item, index) => {
          const isLeft = index % 2 === 0;

          return (
            <li
              key={item.key}
              className="relative pl-10 md:grid md:grid-cols-2 md:items-start md:gap-12 md:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-6 left-3 z-10 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ink bg-surface ring-4 ring-surface-muted md:left-1/2"
              >
                <span className="size-2 rounded-full bg-accent" />
              </span>

              <article
                className={`rounded-2xl border border-border bg-surface p-6 text-left shadow-[0_1px_3px_rgba(20,33,61,0.04)] transition-colors hover:border-ink/25 ${
                  isLeft ? "md:col-start-1" : "md:col-start-2"
                }`}
              >
                <p className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[11px] font-bold tracking-wider text-accent-ink uppercase">
                  {item.period}
                </p>

                <ItemHeading className="mt-3 text-base leading-snug font-bold tracking-tight text-ink sm:text-lg">
                  {item.title}
                </ItemHeading>

                <p className="mt-1 text-sm text-ink-muted">
                  <span className="font-semibold">{item.subtitle}</span>
                  {item.detail ? ` · ${item.detail}` : ""}
                </p>

                {item.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                    {item.summary}
                  </p>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function AboutContent({ compact = false, sectionHeading = "h3" }) {
  const SectionHeading = sectionHeading;
  const ItemHeading = sectionHeading === "h2" ? "h3" : "h4";
  const latestEducation = aboutData.education[0];
  const experienceItems = aboutData.experience.map((item) => ({
    key: `${item.role}-${item.organization}`,
    period: item.period,
    title: item.role,
    subtitle: item.organization,
    summary: item.summary,
  }));
  const educationItems = aboutData.education.map((item) => ({
    key: `${item.program}-${item.period}`,
    period: item.period,
    title: item.program,
    subtitle: item.institution,
    detail: item.location,
  }));

  if (compact) {
    return (
      <div className="grid items-center gap-10 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] lg:gap-14">
        <div className="flex justify-center md:justify-start">
          <AboutPortrait />
        </div>

        <div className="space-y-5">
          <p className="text-xl leading-snug font-bold tracking-tight text-ink sm:text-2xl">
            {aboutData.headline}
          </p>

          <div className="space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
            {aboutData.essay.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-5 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            {latestEducation && (
              <div>
                <p className="text-sm font-semibold text-ink">
                  {latestEducation.program}
                </p>
                <p className="text-xs text-ink-muted">
                  {latestEducation.institution} ({latestEducation.period})
                </p>
              </div>
            )}

            <Link
              to="/about"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-ink bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <span>Full Background</span>
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHero>
        <div className="grid items-center gap-8 md:grid-cols-[260px_1fr] md:items-stretch md:gap-12 lg:grid-cols-[300px_1fr] lg:gap-14">
          <div className="flex justify-center md:block md:h-full">
            <AboutPortrait className="md:aspect-auto md:h-full md:max-w-none" />
          </div>

          <div className="flex flex-col justify-center space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-bold tracking-[0.2em] text-accent-ink uppercase">
                About Me
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {site.ownerName}
              </h1>
              <p className="text-lg font-semibold text-ink-muted sm:text-xl">
                {aboutData.headline}
              </p>
              {latestEducation && (
                <p className="text-sm text-ink-muted">
                  {latestEducation.program} · {latestEducation.institution} ·
                  Dagupan City
                </p>
              )}
            </div>

            <div className="max-w-2xl space-y-3 text-base leading-relaxed">
              <p className="text-ink">{aboutData.careerObjective}</p>
              {aboutData.essay[1] && (
                <p className="text-ink-muted">{aboutData.essay[1]}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-ink-strong transition-colors hover:bg-accent-hover"
              >
                <EnvelopeIcon aria-hidden="true" className="size-4" />
                <span>Contact Me</span>
              </Link>

              {site.cvUrl ? (
                <a
                  href={site.cvUrl}
                  download={site.cvFileName}
                  className="inline-flex items-center gap-2 rounded-full border border-ink bg-surface px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <ArrowDownTrayIcon aria-hidden="true" className="size-4" />
                  <span>Download CV</span>
                </a>
              ) : (
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-ink bg-surface px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <CodeBracketIcon aria-hidden="true" className="size-4" />
                  <span>View Projects</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </PageHero>

      <section className="bg-surface-muted py-16 sm:py-20">
        <Container>
          <div className="space-y-20">
            <section aria-labelledby="experience-heading">
              <div className="text-center">
                <p className="text-xs font-bold tracking-[0.2em] text-accent-ink uppercase">
                  Experience
                </p>
                <SectionHeading
                  id="experience-heading"
                  className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                >
                  Preprofessional Experience
                </SectionHeading>
                <div
                  aria-hidden="true"
                  className="mx-auto mt-3.5 h-1 w-10 rounded-full bg-accent"
                />
              </div>

              <TimelineTree items={experienceItems} ItemHeading={ItemHeading} />
            </section>

            <section aria-labelledby="education-heading">
              <div className="text-center">
                <p className="text-xs font-bold tracking-[0.2em] text-accent-ink uppercase">
                  Academic Background
                </p>
                <SectionHeading
                  id="education-heading"
                  className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                >
                  Education
                </SectionHeading>
                <div
                  aria-hidden="true"
                  className="mx-auto mt-3.5 h-1 w-10 rounded-full bg-accent"
                />
              </div>

              <TimelineTree items={educationItems} ItemHeading={ItemHeading} />
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}

export default AboutContent;

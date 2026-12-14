import { CodeBracketIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router";
import { site } from "../../data/site";
import Container from "../general/Container";

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-canvas">
      <img
        src="/yggdrasil-background.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/85 to-transparent"
      />

      <Container className="relative z-10 grid gap-6 pt-12 pb-0 sm:pt-16 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-16">
        <div className="pb-6 lg:col-span-6 lg:self-center lg:pb-16">
          <p className="text-sm font-bold tracking-[0.2em] text-accent-ink uppercase">
            {site.heroEyebrow}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {site.ownerName}
          </h1>
          <p className="mt-2 text-xl font-medium text-ink sm:text-2xl">
            {site.role}
          </p>
          <p className="mt-4 max-w-lg text-base text-ink-muted sm:text-lg">
            {site.heroSummaryPrefix}{" "}
            <strong className="font-semibold text-ink">
              {site.heroFocusPrimary}
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-ink">
              {site.heroFocusSecondary}
            </strong>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-strong transition-colors hover:bg-accent-hover active:bg-accent"
            >
              <CodeBracketIcon aria-hidden="true" className="size-4" />
              View My Projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ink bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
            >
              <EnvelopeIcon aria-hidden="true" className="size-4" />
              Contact Me
            </Link>
          </div>
        </div>

        <div className="flex items-end justify-center self-end lg:col-span-6 lg:justify-end">
          <img
            src="/portfolio-profile.webp"
            alt={`Portrait of ${site.ownerName}`}
            width={900}
            height={900}
            fetchPriority="high"
            className="block h-auto w-full max-w-xs object-contain object-bottom sm:max-w-sm lg:max-w-[460px] xl:max-w-[500px]"
          />
        </div>
      </Container>
    </section>
  );
}

export default Hero;

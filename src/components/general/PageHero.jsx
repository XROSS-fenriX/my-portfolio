import Container from "./Container";

function PageHero({
  eyebrow,
  title,
  description,
  stats,
  statsLabel,
  children,
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-canvas py-14 sm:py-20">
      <img
        src="/yggdrasil-background.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas via-canvas/92 to-canvas/65"
      />

      <Container className="relative z-10">
        {children ? (
          children
        ) : (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              {eyebrow && (
                <p className="text-xs font-bold tracking-[0.2em] text-accent-ink uppercase">
                  {eyebrow}
                </p>
              )}

              <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h1>

              {description && (
                <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                  {description}
                </p>
              )}
            </div>

            {stats && stats.length > 0 && (
              <dl
                aria-label={statsLabel || `${title} overview`}
                className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:shrink-0"
              >
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-surface/90 px-3.5 py-3 shadow-[0_1px_2px_rgba(20,33,61,0.03)] backdrop-blur-xs sm:px-5 sm:py-3.5"
                  >
                    <dd className="flex items-center gap-1.5 text-base font-extrabold tracking-tight text-ink sm:text-2xl">
                      <span>{stat.value}</span>
                      {stat.accent && (
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full bg-accent"
                        />
                      )}
                    </dd>
                    <dt className="mt-0.5 text-[10px] font-bold tracking-[0.12em] text-ink-muted uppercase sm:text-[11px]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

export default PageHero;

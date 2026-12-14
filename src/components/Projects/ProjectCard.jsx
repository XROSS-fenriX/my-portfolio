import { ArrowUpRightIcon, CodeBracketIcon } from "@heroicons/react/24/outline";

function deduplicateIcons(stack = []) {
  const seen = new Map();
  for (const item of stack) {
    if (!item.icon) continue;
    const existing = seen.get(item.icon);
    if (existing) {
      existing.label = `${existing.label}, ${item.name}`;
    } else {
      seen.set(item.icon, { icon: item.icon, label: item.name });
    }
  }
  return Array.from(seen.values());
}

function ProjectCard({ project, heading = "h2", showFullSummary = false }) {
  const {
    title,
    shortSummary,
    summary,
    stack,
    status,
    image,
    imageAlt,
    liveUrl,
    sourceUrl,
  } = project;
  const TitleHeading = heading;
  const primaryUrl = liveUrl || sourceUrl;
  const icons = deduplicateIcons(stack);

  const previewImg = image ? (
    <img
      src={image}
      alt={imageAlt || `${title} preview`}
      width={1280}
      height={956}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  ) : (
    <div className="flex h-full items-center justify-center px-4 text-center text-sm text-ink-muted">
      No preview available
    </div>
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg">
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted">
        {image && primaryUrl ? (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${title}`}
            className="block h-full w-full"
          >
            {previewImg}
          </a>
        ) : (
          previewImg
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {status && (
          <p className="text-[11px] font-bold tracking-[0.16em] text-accent-ink uppercase">
            {status}
          </p>
        )}

        <TitleHeading className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-ink">
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent-ink"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </TitleHeading>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {showFullSummary ? summary : shortSummary || summary}
        </p>

        {icons.length > 0 && (
          <ul
            aria-label="Tech stack"
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {icons.map((tech) => (
              <li
                key={tech.label}
                title={tech.label}
                className="flex size-8 items-center justify-center rounded-lg bg-surface-muted"
              >
                <img
                  src={tech.icon}
                  alt={tech.label}
                  width={18}
                  height={18}
                  loading="lazy"
                  className="size-4.5 object-contain"
                />
              </li>
            ))}
          </ul>
        )}

        {(liveUrl || sourceUrl) && (
          <div className="mt-auto pt-5">
            <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-ink-strong transition-colors hover:bg-accent-hover"
                >
                  <span>Live Demo</span>
                  <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                </a>
              )}

              {sourceUrl && (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <CodeBracketIcon aria-hidden="true" className="size-3.5" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;

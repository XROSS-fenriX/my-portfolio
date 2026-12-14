function SectionHeader({ as = "h2", eyebrow, title, description }) {
  const Heading = as;

  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <p className="text-xs font-bold tracking-[0.2em] text-accent-ink uppercase">
          {eyebrow}
        </p>
      )}
      <Heading className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        {title}
      </Heading>
      <div
        aria-hidden="true"
        className="mx-auto mt-4 h-1 w-12 rounded-full bg-accent"
      />
      {description && (
        <p className="mt-4 text-base leading-relaxed text-balance text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;

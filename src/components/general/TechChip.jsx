function TechChip({ name, icon, compact = false, level }) {
  const isCore = level === "Core";
  const isWorking = level === "Working";

  const surfaceClasses = isCore
    ? "border-border bg-surface text-ink shadow-[0_1px_2px_rgba(20,33,61,0.04)]"
    : isWorking
      ? "border-transparent bg-surface-muted/85 text-ink-muted"
      : "border-transparent bg-surface-muted text-ink";

  const sizeClasses = compact
    ? "gap-1.5 px-2.5 py-1 text-xs"
    : "gap-2 px-3.5 py-2 text-sm leading-none";

  return (
    <li
      className={`inline-flex items-center rounded-lg border font-medium transition-colors ${surfaceClasses} ${sizeClasses}`}
    >
      {icon && (
        <img
          src={icon}
          alt=""
          aria-hidden="true"
          width={compact ? 16 : 18}
          height={compact ? 16 : 18}
          loading="lazy"
          className={
            compact
              ? "size-4 shrink-0 object-contain"
              : "size-4.5 shrink-0 object-contain"
          }
        />
      )}
      <span>{name}</span>
      {isCore && (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-accent"
        />
      )}
      {(isCore || isWorking) && (
        <span className="sr-only"> ({level} proficiency)</span>
      )}
    </li>
  );
}

export default TechChip;

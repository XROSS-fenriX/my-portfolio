import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Link } from "react-router";
import { skillDomains } from "../../data/skills";
import TechChip from "../general/TechChip";

const DOMAIN_FOOTER_LINKS = {
  "web-development": { to: "/projects", label: "View Projects" },
  networking: { to: "/about", label: "View Experience" },
};

function CardHeader({
  focus,
  title,
  description,
  Heading,
  headingId,
  className = "",
}) {
  return (
    <div className={`p-7 pb-6 sm:p-8 sm:pb-6 ${className}`}>
      {focus && (
        <p className="text-[11px] font-bold tracking-[0.16em] text-accent-ink uppercase">
          {focus}
        </p>
      )}

      <Heading
        id={headingId}
        className={`${focus ? "mt-2" : ""} text-xl font-bold tracking-tight text-ink sm:text-2xl`}
      >
        {title}
      </Heading>

      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
        {description}
      </p>
    </div>
  );
}

function DomainBreakdownCard({
  domain,
  Heading,
  GroupHeading,
  headingId,
  titleOverride,
  footerLink,
  className = "",
}) {
  const totalCount = domain.groups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );

  return (
    <section
      aria-labelledby={headingId}
      className={`flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_1px_3px_rgba(20,33,61,0.04)] ${className}`}
    >
      <CardHeader
        focus={domain.focus}
        title={titleOverride || domain.title}
        description={domain.description}
        Heading={Heading}
        headingId={headingId}
        className="border-b border-border/80"
      />

      <div className="flex-1 divide-y divide-border/80 px-7 py-6 sm:px-8">
        {domain.groups.map((group) => (
          <div key={group.category} className="py-5 first:pt-0 last:pb-0">
            <GroupHeading className="text-[11px] font-bold tracking-[0.16em] text-ink-muted uppercase">
              {group.category}
            </GroupHeading>

            <ul
              aria-label={`${group.category} skills`}
              className="mt-3 flex flex-wrap gap-2"
            >
              {group.items.map((item) => (
                <TechChip key={item.name} name={item.name} icon={item.icon} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-border/80 px-7 py-5 sm:px-8">
        <p className="text-xs font-medium text-ink-muted sm:text-sm">
          {totalCount} skills
        </p>

        {footerLink && (
          <Link
            to={footerLink.to}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            <span>{footerLink.label}</span>
            <ArrowRightIcon aria-hidden="true" className="size-3.5" />
          </Link>
        )}
      </div>
    </section>
  );
}

function SkillsGrid({ domainHeading = "h3" }) {
  const [activeDomain, setActiveDomain] = useState("all");
  const DomainHeading = domainHeading;
  const GroupHeading = domainHeading === "h2" ? "h3" : "h4";

  const filterOptions = [
    { id: "all", label: "All Areas" },
    ...skillDomains.map((domain) => ({ id: domain.id, label: domain.title })),
  ];

  const visibleDomains =
    activeDomain === "all"
      ? skillDomains
      : skillDomains.filter((domain) => domain.id === activeDomain);

  return (
    <div>
      <div className="mb-8">
        <div
          role="group"
          aria-label="Filter skills by area"
          className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-border bg-surface p-1 shadow-[0_1px_2px_rgba(20,33,61,0.03)]"
        >
          {filterOptions.map((option) => {
            const isSelected = activeDomain === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveDomain(option.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  isSelected
                    ? "bg-ink text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={
          visibleDomains.length > 1
            ? "grid gap-6 lg:grid-cols-2 lg:items-stretch"
            : ""
        }
      >
        {visibleDomains.map((domain) => (
          <DomainBreakdownCard
            key={domain.id}
            domain={domain}
            Heading={DomainHeading}
            GroupHeading={GroupHeading}
            headingId={`domain-${domain.id}`}
            footerLink={DOMAIN_FOOTER_LINKS[domain.id]}
            className="w-full"
          />
        ))}
      </div>
    </div>
  );
}

export default SkillsGrid;

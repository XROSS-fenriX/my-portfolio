import Container from "../components/general/Container";
import PageHero from "../components/general/PageHero";
import SeoMeta from "../components/general/SeoMeta";
import SkillsGrid from "../components/Skills/SkillsGrid";
import { site } from "../data/site";
import { skillDomains } from "../data/skills";

const allSkills = skillDomains.flatMap((domain) =>
  domain.groups.flatMap((group) => group.items),
);
const totalSkillsCount = allSkills.length;
const coreSkillsCount = allSkills.filter(
  (item) => item.level === "Core",
).length;
const focusAreasCount = skillDomains.length;

function Skills() {
  return (
    <>
      <SeoMeta
        title="Skills"
        description={`Web development and networking skills used by ${site.ownerName}.`}
      />

      <PageHero
        eyebrow="Capabilities"
        title="Core Skills"
        description={
          <>
            Hands-on capabilities across{" "}
            <strong className="font-semibold text-ink">Web Development</strong>{" "}
            and{" "}
            <strong className="font-semibold text-ink">Cisco Networking</strong>
            , organized by focus area and proficiency.
          </>
        }
        statsLabel="Skills overview"
        stats={[
          { value: focusAreasCount, label: "Focus Areas" },
          { value: coreSkillsCount, label: "Core Skills", accent: true },
          { value: totalSkillsCount, label: "Total Skills" },
        ]}
      />

      <section className="bg-surface-muted py-12 sm:py-16">
        <Container>
          <SkillsGrid domainHeading="h2" />
        </Container>
      </section>
    </>
  );
}

export default Skills;

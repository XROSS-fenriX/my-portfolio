import Container from "../components/general/Container";
import PageHero from "../components/general/PageHero";
import SeoMeta from "../components/general/SeoMeta";
import ProjectCard from "../components/Projects/ProjectCard";
import { projects } from "../data/projects";
import { site } from "../data/site";

const completedCount = projects.filter((p) => p.status === "Completed").length;
const uniqueTechCount = new Set(
  projects.flatMap((p) => p.stack.map((s) => s.name)),
).size;

function Projects() {
  return (
    <>
      <SeoMeta
        title="Projects"
        description={`Web development and networking projects by ${site.ownerName}.`}
      />

      <PageHero
        eyebrow="Selected Work"
        title="Projects"
        description={
          <>
            Full-stack <strong className="font-semibold text-ink">web</strong>,{" "}
            <strong className="font-semibold text-ink">mobile</strong>, and{" "}
            <strong className="font-semibold text-ink">API builds</strong>{" "}
            engineered from architecture to deployment.
          </>
        }
        statsLabel="Projects overview"
        stats={[
          { value: projects.length, label: "Featured Builds" },
          { value: completedCount, label: "Completed", accent: true },
          { value: uniqueTechCount, label: "Technologies" },
        ]}
      />

      <section className="bg-surface-muted py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} showFullSummary />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export default Projects;

import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router";
import AboutContent from "../components/About/AboutContent";
import Container from "../components/general/Container";
import SectionHeader from "../components/general/SectionHeader";
import SeoMeta from "../components/general/SeoMeta";
import Hero from "../components/Home/Hero";
import ProjectCard from "../components/Projects/ProjectCard";
import { projects } from "../data/projects";
import { site } from "../data/site";

function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <SeoMeta
        description={`${site.ownerName} — ${site.role}. ${site.heroSummary}`}
      />

      <Hero />

      <section className="border-b border-border bg-surface-muted py-20 sm:py-24">
        <Container>
          <SectionHeader eyebrow="Background" title="About Me" />

          <div className="mt-12">
            <AboutContent compact sectionHeading="h3" />
          </div>
        </Container>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Selected Work"
            title="Portfolio"
            description="Web, mobile, and API builds from architecture to deployment."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} heading="h3" />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-ink bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <span>View All Projects</span>
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

export default Home;

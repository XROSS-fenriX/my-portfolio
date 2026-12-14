import AboutContent from "../components/About/AboutContent";
import SeoMeta from "../components/general/SeoMeta";
import { site } from "../data/site";

function About() {
  return (
    <>
      <SeoMeta
        title="About"
        description={`Career objective, education, and practical experience for ${site.ownerName}.`}
      />

      <AboutContent sectionHeading="h2" />
    </>
  );
}

export default About;

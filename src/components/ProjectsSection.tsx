import Section from "@/components/Section";
import FeaturedProjectCard from "@/components/projects/FeaturedProjectCard";
import MoreProjects from "@/components/projects/MoreProjects";
import { featuredProjects } from "@/content/projects";

const ProjectsSection = () => (
  <Section id="work" title="Work">
    <ul aria-label="Featured projects" className="space-y-6">
      {featuredProjects.map((project) => (
        <li key={project.slug}>
          <FeaturedProjectCard project={project} />
        </li>
      ))}
    </ul>
    <MoreProjects />
  </Section>
);

export default ProjectsSection;

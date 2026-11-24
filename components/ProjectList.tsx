
import ProjectCard from './ProjectCard';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

interface ProjectListProps {
  projects: Project[];
}

export default function ProjectList({ projects }: ProjectListProps) {
  return (
    <section>
      {/* Create button at the top */}
      <a
        href="/projects/create"
        className="inline-block mb-4 bg-yellow-700 text-white px-4 py-2 rounded-md font-semibold hover:bg-yellow-900 transition-colors"
      >
        Create Project
      </a>

      {/* Project cards grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

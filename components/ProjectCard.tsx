import { deleteProject} from "@/app/lib/actions";

interface ProjectCardProps {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}
        
export default function ProjectCard({id, title, description, technologies, link}: ProjectCardProps) {
  return (
    <article className="p-4 border-l-4 border-red-900 bg-gray-50 rounded">
      <h3 className="text-xl font-bold mb-2  text-red-900">{title}</h3>
      <p className="text-gray-700 mb-3">{description}</p>
      <p className="text-sm text-gray-600">
        <strong>Technologies:</strong> {technologies.join(', ')}
      </p>
      {link && (
        <p className="mt-2">
          <a href={link} target="_blank" rel="noopener noreferrer" className="text-red-900 hover:underline">View Project</a>
        </p>
          
        )}
    <form action={deleteProject.bind(null, id)} className="mt-4">
    <button
      type="submit"
      className="bg-red-700 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-900 transition-colors cursor-pointer"
    >
      Delete
    </button>
  </form>
<a
  href={`/projects/${id}/edit`}
  className="inline-block mt-4 bg-yellow-700 text-white px-4 py-2 rounded-md font-semibold hover:bg-yellow-900 transition-colors"
>
  Edit Project
</a>

    </article>
  );
}
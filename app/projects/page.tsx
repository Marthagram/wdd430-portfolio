import { Suspense } from 'react'
import ProjectList from "@/components/ProjectList";
import { ProjectSearch } from "@/components/ProjectSearch";
import { fetchFilteredProjects } from "@/lib/projects-db";

// OUTER - NOT async, just a shell. This fixes the prerender error.
export default function ProjectsPage(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  return (
    <div>
      <h1>Projects</h1>

      <Suspense fallback={<p>Loading search...</p>}>
        <ProjectSearch />
      </Suspense>

      <Suspense fallback={<p>Loading projects...</p>}>
        <ProjectsContent searchParams={props.searchParams} />
      </Suspense>
    </div>
  )
}

// MIDDLE - async, allowed to await searchParams because it's inside Suspense
async function ProjectsContent({ searchParams }: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const params = await searchParams;
  const query = params?.query || '';
  const currentPage = Number(params?.page) || 1;
  const key = `${query}-${currentPage}`;

  // Key forces a refetch when search changes
  return (
    <div key={key}>
      <FilteredProjectsList query={query} currentPage={currentPage} />
    </div>
  )
}

// INNER - DOES the fetch
async function FilteredProjectsList({ query, currentPage }: { query: string; currentPage: number }) {
  const projects = await fetchFilteredProjects(query, currentPage);
  return <ProjectList projects={projects} />
}
import { Suspense } from 'react'
import ProjectList from "@/components/ProjectList";
import Loading from './loading'

// Outer page - NOT async
export default function OpenSourceProjectsPage() {
  return (
    <div>
      <h1>Open Source Projects</h1>
      <Suspense fallback={<Loading />}>
        <OpenSourceList />
      </Suspense>
    </div>
  )
}

// Inner - DOES the fetch
async function OpenSourceList() {
  // Temporarily in your data fetch — remove after testing
  await new Promise(res => setTimeout(res, 2000));
  const res = await fetch('http://localhost:3000/api/projects?type=opensource', { cache: 'no-store' });
  const projects = await res.json();
  return <ProjectList projects={projects} />
}
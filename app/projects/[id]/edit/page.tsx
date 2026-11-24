
import { updateProject } from '@/app/lib/actions';
import { sql } from '@vercel/postgres';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

export default function Page(props: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="p-8">Loading project...</p>}>
      <EditProject params={props.params} />
    </Suspense>
  );
}

async function EditProject(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const id = Number(params.id);

  const result = await sql`
    SELECT id, title, description, technologies
    FROM projects
    WHERE id = ${id}
  `;

  const project = result.rows[0];

  if (!project) {
    notFound();
  }

  const updateProjectWithId = updateProject.bind(null, id);

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-12">
      <section className="mx-auto w-full max-w-xl rounded-xl bg-white p-6 shadow-md sm:p-8">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Update Project
        </h1>

        <p className="mb-6 text-sm text-gray-600">
          Edit your project details below.
        </p>

        <form action={updateProjectWithId} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="font-semibold text-gray-700">
              Project Title
            </label>
            <input
              id="title"
              name="title"
              defaultValue={project.title}
              required
              className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="font-semibold text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
                  defaultValue={
        Array.isArray(project.technologies)
          ? project.technologies.join(', ')
          : project.technologies
      }
              required
              rows={5}
              className="w-full resize-y rounded-md border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="technologies" className="font-semibold text-gray-700">
              Technologies
            </label>
            <input
              id="technologies"
              name="technologies"
              defaultValue={project.technologies}
              required
              placeholder="e.g. React, Next.js, Tailwind CSS"
              className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <p className="text-xs text-gray-500">
              Separate each technology with a comma.
            </p>
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-md bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Save Changes
          </button>
        </form>
      </section>
    </main>
  );
}

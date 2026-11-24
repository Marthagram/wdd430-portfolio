'use client';

import { createProject } from '@/app/lib/actions';

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-md">

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Create New Project
        </h1>

        <p className="text-gray-500 mb-6">
          Fill in the details below to add a new project to your portfolio.
        </p>

        <form action={createProject} className="space-y-5">

          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
              Project Title
            </label>
            <input
              id="title"
              name="title"
              required
              placeholder="Enter project title"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-yellow-600"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={4}
              placeholder="Describe your project..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-yellow-600"
            />
          </div>

          <div>
            <label htmlFor="technologies" className="block text-sm font-semibold text-gray-700 mb-2">
              Technologies
            </label>
            <input
              id="technologies"
              name="technologies"
              required
              placeholder="e.g. React, Next.js, Tailwind CSS"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-yellow-600"
            />
            <p className="text-xs text-gray-500 mt-1">
              Separate each technology with a comma.
            </p>
          </div>
          <div>
            <label htmlFor="yearCompleted" className="block text-sm font-semibold text-gray-700 mb-2">
              Year Completed
            </label>
            <input
              id="yearCompleted"
              name="yearCompleted"
              type="number"
              required
              placeholder="e.g. 2023"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-yellow-600"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-700 text-white font-semibold py-3 rounded-lg hover:bg-yellow-800 transition-colors shadow-sm"
          >
            Save Project
          </button>

        </form>
      </div>
    </div>
  );
}

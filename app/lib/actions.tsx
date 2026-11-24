// app/lib/actions.ts
'use server';

import { z } from 'zod'; // Import the zod library for schema validation
import { sql } from '@vercel/postgres';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const currentYear = 2026


const ProjectFormSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  technologies: z.string().min(2),
   yearCompleted: z.coerce
  .number()
    .int('Year must be a whole number.')
    .gte(2000, 'Year must be 2000 or later.')
    .lte(currentYear, `Year cannot be greater than ${currentYear}.`),
 
});


export async function createProject(formData: FormData) {
  const raw = {
    title: formData.get('title'),
    description: formData.get('description'),
    technologies: formData.get('technologies'),
    yearCompleted: formData.get('yearCompleted'),
  };

  const parsed = ProjectFormSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error('Invalid project input.');
  }

  const { title, description, technologies } = parsed.data;
await sql`
  UPDATE projects
  SET title = ${title},
      description = ${description},
      technologies = string_to_array(${technologies}, ',')
`;

  revalidatePath('/projects');
  redirect('/projects');
}
export async function updateProject(id: number, formData: FormData) {
  const raw = {
    title: formData.get('title'),
    description: formData.get('description'),
    technologies: formData.get('technologies'),
  };

  const parsed = ProjectFormSchema.safeParse(raw);

  if (!parsed.success) {
    throw new Error('Invalid project input.');
  }

  const { title, description, technologies } = parsed.data;

 await sql`
  UPDATE projects
  SET title = ${title},
      description = ${description},
      technologies = string_to_array(${technologies}, ',')
  WHERE id = ${id}
`;

  revalidatePath('/projects');
  redirect('/projects');
}

export async function deleteProject(id: number) {
  await sql`DELETE FROM projects WHERE id = ${id}`;
  revalidatePath('/projects');
  redirect('/projects');
}
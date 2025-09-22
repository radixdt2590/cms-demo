import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/auth/db';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const postSchema = z.object({
	title: z.string().min(1, 'Title is required'),
	content: z.string().min(1, 'Content is required'),
	status: z.enum(['DRAFT', 'PUBLISHED'])
});

export const load: PageServerLoad = async ({ locals }) => {
	return {
		user: locals.user
	};
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		// Check if user is authenticated
		if (!locals.user) {
			return fail(401, {
				error: 'You must be logged in to create a post'
			});
		}

		const formData = await request.formData();
		const title = formData.get('title') as string;
		const content = formData.get('content') as string;
		const status = formData.get('status') as string;

		const result = postSchema.safeParse({ title, content, status });
		if (!result.success) {
			return fail(400, {
				error: 'Invalid form data',
				title,
				content,
				status
			});
		}

		const { title: validTitle, content: validContent, status: validStatus } = result.data;

		// Generate slug from title
		const slug = validTitle
			.toLowerCase()
			.replace(/[^a-z0-9 -]/g, '')
			.replace(/\s+/g, '-')
			.replace(/-+/g, '-')
			.replace(/^-+|-+$/g, '');

		// Check if slug already exists
		const existingPost = await db.post.findUnique({
			where: { slug }
		});

		let finalSlug = slug;
		if (existingPost) {
			let counter = 1;
			do {
				finalSlug = `${slug}-${counter}`;
				counter++;
			} while (await db.post.findUnique({ where: { slug: finalSlug } }));
		}

		// Create the post
		const post = await db.post.create({
			data: {
				title: validTitle,
				slug: finalSlug,
				content: validContent,
				status: validStatus as 'DRAFT' | 'PUBLISHED',
				authorId: locals.user.id
			}
		});

		// Redirect after successful creation
		throw redirect(302, `/admin/posts`);
	}
};

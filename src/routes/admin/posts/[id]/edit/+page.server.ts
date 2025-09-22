import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/auth/db';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const postSchema = z.object({
	title: z.string().min(1, 'Title is required'),
	content: z.string().min(1, 'Content is required'),
	status: z.enum(['DRAFT', 'PUBLISHED'])
});

export const load: PageServerLoad = async ({ params }) => {
	const post = await db.post.findUnique({
		where: { id: params.id },
		include: {
			author: {
				select: {
					email: true
				}
			}
		}
	});

	if (!post) {
		throw redirect(302, '/admin/posts');
	}

	return {
		post
	};
};

export const actions: Actions = {
	default: async ({ request, params }) => {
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

		// Check if slug already exists (excluding current post)
		const existingPost = await db.post.findFirst({
			where: { 
				slug,
				id: { not: params.id }
			}
		});

		let finalSlug = slug;
		if (existingPost) {
			let counter = 1;
			do {
				finalSlug = `${slug}-${counter}`;
				counter++;
			} while (await db.post.findFirst({ 
				where: { 
					slug: finalSlug,
					id: { not: params.id }
				}
			}));
		}

		try {
			await db.post.update({
				where: { id: params.id },
				data: {
					title: validTitle,
					slug: finalSlug,
					content: validContent,
					status: validStatus as 'DRAFT' | 'PUBLISHED'
				}
			});
		} catch (error) {
			console.error('Database error:', error);
			return fail(500, {
				error: 'Failed to update post',
				title: validTitle,
				content: validContent,
				status: validStatus
			});
		}

		// Redirect after successful update
		throw redirect(302, '/admin/posts');
	}
};

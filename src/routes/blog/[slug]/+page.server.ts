import { error } from '@sveltejs/kit';
import { db } from '$lib/auth/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const post = await db.post.findUnique({
		where: {
			slug: params.slug,
			status: 'PUBLISHED'
		},
		include: {
			author: {
				select: {
					email: true
				}
			}
		}
	});

	if (!post) {
		throw error(404, 'Post not found');
	}

	return {
		post
	};
};

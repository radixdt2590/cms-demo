import { db } from '$lib/auth/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const posts = await db.post.findMany({
		where: {
			status: 'PUBLISHED'
		},
		include: {
			author: {
				select: {
					email: true
				}
			}
		},
		orderBy: {
			createdAt: 'desc'
		}
	});

	return {
		posts
	};
};

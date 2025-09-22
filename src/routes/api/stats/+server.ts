import { json } from '@sveltejs/kit';
import { db } from '$lib/auth/db';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	try {
		const [totalPosts, publishedPosts, draftPosts, totalMedia] = await Promise.all([
			db.post.count(),
			db.post.count({ where: { status: 'PUBLISHED' } }),
			db.post.count({ where: { status: 'DRAFT' } }),
			db.media.count()
		]);

		return json({
			totalPosts,
			publishedPosts,
			draftPosts,
			totalMedia
		});
	} catch (error) {
		console.error('Failed to fetch stats:', error);
		return json({ error: 'Failed to fetch stats' }, { status: 500 });
	}
};

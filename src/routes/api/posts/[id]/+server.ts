import { json } from '@sveltejs/kit';
import { db } from '$lib/auth/db';
import type { RequestHandler } from './$types';

export const DELETE: RequestHandler = async ({ params }) => {
	try {
		await db.post.delete({
			where: { id: params.id }
		});
		
		return json({ success: true });
	} catch (error) {
		console.error('Delete error:', error);
		return json({ error: 'Failed to delete post' }, { status: 500 });
	}
};
import { json, redirect } from '@sveltejs/kit';
import { invalidateSession } from '$lib/auth/lucia';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ cookies, locals }) => {
	if (locals.session) {
		await invalidateSession(locals.session.id);
	}
	
	cookies.delete('session', { path: '/' });
	return json({ success: true });
};

import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	// Don't redirect if we're already on the login page
	if (!locals.user && url.pathname !== '/admin/login') {
		throw redirect(302, '/admin/login');
	}

	const returnData = {
		user: locals.user,
		session: locals.session
	};

	return returnData;
};

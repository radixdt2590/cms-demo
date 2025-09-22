import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/auth/db';
import { verifyPassword } from '$lib/auth/password';
import { createSession } from '$lib/auth/lucia';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const loginSchema = z.object({
	email: z.string().email('Invalid email address'),
	password: z.string().min(1, 'Password is required')
});

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) {
		throw redirect(302, '/admin');
	}
	return {};
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const email = formData.get('email') as string;
		const password = formData.get('password') as string;

		const result = loginSchema.safeParse({ email, password });
		if (!result.success) {
			return fail(400, {
				error: 'Invalid email or password',
				email
			});
		}

		const { email: validEmail, password: validPassword } = result.data;

		// Find user by email
		const user = await db.user.findUnique({
			where: { email: validEmail }
		});

		if (!user) {
			return fail(400, {
				error: 'Invalid email or password',
				email: validEmail
			});
		}

		// Verify password
		const validPasswordCheck = await verifyPassword(validPassword, user.password);
		if (!validPasswordCheck) {
			return fail(400, {
				error: 'Invalid email or password',
				email: validEmail
			});
		}

		// Create session
		const sessionId = await createSession(user.id);

		cookies.set('session', sessionId, {
			path: '/',
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			maxAge: 30 * 24 * 60 * 60 // 30 days
		});

		// Redirect on successful login
		throw redirect(302, '/admin');
	}
};

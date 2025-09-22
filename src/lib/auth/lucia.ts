import { db } from './db';

export async function createSession(userId: string) {
	const sessionId = crypto.randomUUID();
	
	// Store session in database
	await db.session.create({
		data: {
			id: sessionId,
			userId,
			expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
		}
	});
	
	return sessionId;
}

export async function validateSession(sessionId: string) {
	if (!sessionId) return null;
	
	const session = await db.session.findUnique({
		where: { id: sessionId },
		include: { user: true }
	});
	
	if (!session || session.expiresAt < new Date()) {
		// Delete expired session
		await db.session.delete({ where: { id: sessionId } });
		return null;
	}
	
	return {
		session: { id: session.id, userId: session.userId },
		user: { id: session.user.id, email: session.user.email, role: session.user.role }
	};
}

export async function invalidateSession(sessionId: string) {
	await db.session.delete({ where: { id: sessionId } });
}

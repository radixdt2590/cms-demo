import { fail } from '@sveltejs/kit';
import { db } from '$lib/auth/db';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const uploadSchema = z.object({
	file: z.instanceof(File)
});

export const load: PageServerLoad = async () => {
	const media = await db.media.findMany({
		orderBy: {
			createdAt: 'desc'
		}
	});

	return {
		media
	};
};

export const actions: Actions = {
	upload: async ({ request }) => {
		const formData = await request.formData();
		const file = formData.get('file') as File;

		if (!file) {
			return fail(400, { error: 'No file provided' });
		}

		// Validate file type
		if (!file.type.startsWith('image/')) {
			return fail(400, { error: 'Only image files are allowed' });
		}

		// Validate file size (5MB limit)
		if (file.size > 5 * 1024 * 1024) {
			return fail(400, { error: 'File size must be less than 5MB' });
		}

		try {
			// Generate unique filename
			const timestamp = Date.now();
			const extension = file.name.split('.').pop();
			const filename = `${timestamp}-${Math.random().toString(36).substring(2)}.${extension}`;
			
			// Ensure uploads directory exists
			const uploadsDir = join(process.cwd(), 'static', 'uploads');
			await mkdir(uploadsDir, { recursive: true });
			
			// Save file
			const filePath = join(uploadsDir, filename);
			const arrayBuffer = await file.arrayBuffer();
			await writeFile(filePath, Buffer.from(arrayBuffer));
			
			// Save to database
			const media = await db.media.create({
				data: {
					url: `/uploads/${filename}`,
					mimeType: file.type
				}
			});

			return { success: true, media };
		} catch (error) {
			console.error('Upload error:', error);
			return fail(500, { error: 'Failed to upload file' });
		}
	}
};

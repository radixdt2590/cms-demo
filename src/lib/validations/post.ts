import { z } from 'zod';

export const postSchema = z.object({
	title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
	content: z.string().min(1, 'Content is required'),
	status: z.enum(['DRAFT', 'PUBLISHED'])
});

export const postUpdateSchema = z.object({
	title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
	content: z.string().min(1, 'Content is required'),
	status: z.enum(['DRAFT', 'PUBLISHED'])
});

export type PostInput = z.infer<typeof postSchema>;
export type PostUpdateInput = z.infer<typeof postUpdateSchema>;

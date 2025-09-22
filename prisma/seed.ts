import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
	console.log('🌱 Starting seed...');

	// Create admin user
	const hashedPassword = await bcrypt.hash('admin123', 12);
	
	const admin = await prisma.user.upsert({
		where: { email: 'admin@example.com' },
		update: {},
		create: {
			email: 'admin@example.com',
			password: hashedPassword,
			role: 'ADMIN'
		}
	});

	console.log('✅ Admin user created:', admin.email);

	// Create sample posts
	const samplePosts = [
		{
			title: 'Welcome to RX CMS Demo',
			slug: 'welcome-to-rx-cms-demo',
			content: `
				<h2>Welcome to our CMS!</h2>
				<p>This is a demonstration of a modern content management system built with:</p>
				<ul>
					<li><strong>SvelteKit</strong> - The web framework</li>
					<li><strong>TypeScript</strong> - Type safety</li>
					<li><strong>Prisma</strong> - Database ORM</li>
					<li><strong>PostgreSQL</strong> - Database</li>
					<li><strong>Lucia</strong> - Authentication</li>
					<li><strong>TailwindCSS</strong> - Styling</li>
					<li><strong>Quill</strong> - Rich text editor</li>
				</ul>
				<p>This CMS includes all the features you'd expect from a modern content management system:</p>
				<blockquote>
					<p>User authentication, role-based access control, rich text editing, media management, and a beautiful public blog interface.</p>
				</blockquote>
				<p>Feel free to explore the admin panel and create your own content!</p>
			`,
			status: 'PUBLISHED' as const
		},
		{
			title: 'Getting Started with Content Creation',
			slug: 'getting-started-with-content-creation',
			content: `
				<h2>Creating Your First Post</h2>
				<p>Creating content in this CMS is simple and intuitive. Here's how to get started:</p>
				
				<h3>Step 1: Access the Admin Panel</h3>
				<p>Navigate to the admin login page and sign in with your credentials.</p>
				
				<h3>Step 2: Create a New Post</h3>
				<p>Click on "Posts" in the navigation, then "New Post" to start creating content.</p>
				
				<h3>Step 3: Use the Rich Text Editor</h3>
				<p>The Quill editor provides a powerful set of formatting tools:</p>
				<ul>
					<li>Headers and text formatting</li>
					<li>Lists and indentation</li>
					<li>Links and images</li>
					<li>Code blocks and quotes</li>
				</ul>
				
				<h3>Step 4: Publish Your Content</h3>
				<p>Choose between "Draft" and "Published" status, then save your post.</p>
				
				<p>That's it! Your content will now be visible on the public blog.</p>
			`,
			status: 'PUBLISHED' as const
		},
		{
			title: 'Media Management Best Practices',
			slug: 'media-management-best-practices',
			content: `
				<h2>Managing Your Media Library</h2>
				<p>Effective media management is crucial for a well-organized CMS. Here are some best practices:</p>
				
				<h3>File Organization</h3>
				<p>Keep your media files organized by:</p>
				<ul>
					<li>File type (images, documents, etc.)</li>
					<li>Date or project</li>
					<li>Content category</li>
				</ul>
				
				<h3>Image Optimization</h3>
				<p>For better performance:</p>
				<ul>
					<li>Use appropriate image formats (JPEG for photos, PNG for graphics)</li>
					<li>Optimize file sizes before uploading</li>
					<li>Consider responsive image sizes</li>
				</ul>
				
				<h3>Naming Conventions</h3>
				<p>Use descriptive filenames that include:</p>
				<ul>
					<li>Content description</li>
					<li>Date or version</li>
					<li>File type or size</li>
				</ul>
				
				<blockquote>
					<p>Remember: Good media organization saves time and improves user experience!</p>
				</blockquote>
			`,
			status: 'PUBLISHED' as const
		},
		{
			title: 'Draft: Advanced Features Coming Soon',
			slug: 'draft-advanced-features-coming-soon',
			content: `
				<h2>What's Next?</h2>
				<p>This is a draft post showcasing some upcoming features:</p>
				
				<h3>Planned Enhancements</h3>
				<ul>
					<li>Advanced user roles and permissions</li>
					<li>Content scheduling</li>
					<li>SEO optimization tools</li>
					<li>Comment system</li>
					<li>Content versioning</li>
				</ul>
				
				<p>Stay tuned for more updates!</p>
			`,
			status: 'DRAFT' as const
		}
	];

	for (const postData of samplePosts) {
		const post = await prisma.post.upsert({
			where: { slug: postData.slug },
			update: {},
			create: {
				...postData,
				authorId: admin.id
			}
		});
		console.log('✅ Sample post created:', post.title);
	}

	console.log('🎉 Seed completed successfully!');
}

main()
	.catch((e) => {
		console.error('❌ Seed failed:', e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});

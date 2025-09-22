<script lang="ts">
	import { onMount } from 'svelte';
	
	let recentPosts = [];
	
	onMount(async () => {
		try {
			const response = await fetch('/blog');
			const data = await response.json();
			recentPosts = data.posts.slice(0, 3);
		} catch (error) {
			console.error('Failed to fetch recent posts:', error);
		}
	});
</script>

<svelte:head>
	<title>RX CMS Demo - Modern Content Management</title>
	<meta name="description" content="A modern CMS built with SvelteKit, featuring rich text editing, media management, and more." />
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<!-- Header -->
	<header class="bg-white shadow">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-6">
				<div class="flex items-center">
					<h1 class="text-3xl font-bold text-gray-900">RX CMS Demo</h1>
				</div>
				<nav class="flex space-x-8">
					<a href="/" class="text-gray-900 font-medium">Home</a>
					<a href="/blog" class="text-gray-500 hover:text-gray-900">Blog</a>
				</nav>
			</div>
		</div>
	</header>

	<!-- Hero Section -->
	<section class="bg-white">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
			<div class="text-center">
				<h2 class="text-4xl font-extrabold text-gray-900 sm:text-5xl">
					Modern Content Management
				</h2>
				<p class="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
					A powerful CMS built with SvelteKit, featuring rich text editing, media management, 
					user authentication, and a beautiful public blog.
				</p>
				<div class="mt-8 flex justify-center space-x-4">
					<a
						href="/blog"
						class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
					>
						View Blog
					</a>
					<a
						href="/admin/login"
						class="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
					>
						Admin Login
					</a>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section class="py-16 bg-gray-50">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="text-center mb-12">
				<h3 class="text-3xl font-extrabold text-gray-900">Features</h3>
				<p class="mt-4 text-lg text-gray-600">
					Everything you need for modern content management
				</p>
			</div>
			
			<div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
				<div class="bg-white rounded-lg shadow-md p-6">
					<div class="flex items-center mb-4">
						<svg class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
						</svg>
						<h4 class="ml-3 text-lg font-medium text-gray-900">Rich Text Editor</h4>
					</div>
					<p class="text-gray-600">
						Powerful Quill editor with formatting, links, images, and more.
					</p>
				</div>

				<div class="bg-white rounded-lg shadow-md p-6">
					<div class="flex items-center mb-4">
						<svg class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
						</svg>
						<h4 class="ml-3 text-lg font-medium text-gray-900">Media Management</h4>
					</div>
					<p class="text-gray-600">
						Upload and organize images with easy URL copying for posts.
					</p>
				</div>

				<div class="bg-white rounded-lg shadow-md p-6">
					<div class="flex items-center mb-4">
						<svg class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
						</svg>
						<h4 class="ml-3 text-lg font-medium text-gray-900">Secure Authentication</h4>
					</div>
					<p class="text-gray-600">
						Role-based access control with secure session management.
					</p>
				</div>

				<div class="bg-white rounded-lg shadow-md p-6">
					<div class="flex items-center mb-4">
						<svg class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
						</svg>
						<h4 class="ml-3 text-lg font-medium text-gray-900">Post Management</h4>
					</div>
					<p class="text-gray-600">
						Create, edit, and publish posts with draft/published status.
					</p>
				</div>

				<div class="bg-white rounded-lg shadow-md p-6">
					<div class="flex items-center mb-4">
						<svg class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
						</svg>
						<h4 class="ml-3 text-lg font-medium text-gray-900">Fast & Modern</h4>
					</div>
					<p class="text-gray-600">
						Built with SvelteKit for optimal performance and developer experience.
					</p>
				</div>

				<div class="bg-white rounded-lg shadow-md p-6">
					<div class="flex items-center mb-4">
						<svg class="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
						</svg>
						<h4 class="ml-3 text-lg font-medium text-gray-900">Beautiful Design</h4>
					</div>
					<p class="text-gray-600">
						Clean, responsive design with TailwindCSS for modern aesthetics.
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Recent Posts Section -->
	{#if recentPosts.length > 0}
		<section class="py-16 bg-white">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="text-center mb-12">
					<h3 class="text-3xl font-extrabold text-gray-900">Recent Posts</h3>
					<p class="mt-4 text-lg text-gray-600">
						Check out our latest content
					</p>
				</div>
				
				<div class="grid gap-8 lg:grid-cols-3">
					{#each recentPosts as post}
						<article class="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
							<h4 class="text-xl font-semibold text-gray-900 mb-3">
								<a href="/blog/{post.slug}" class="hover:text-indigo-600">
									{post.title}
								</a>
							</h4>
							<p class="text-gray-600 mb-4">
								{post.content.replace(/<[^>]*>/g, '').substring(0, 120)}...
							</p>
							<div class="flex items-center text-sm text-gray-500">
								<time datetime={post.createdAt}>
									{new Date(post.createdAt).toLocaleDateString()}
								</time>
								<span class="mx-2">•</span>
								<span>By {post.author.email}</span>
							</div>
						</article>
					{/each}
				</div>
				
				<div class="text-center mt-8">
					<a
						href="/blog"
						class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200"
					>
						View All Posts
					</a>
				</div>
			</div>
		</section>
	{/if}

	<!-- Footer -->
	<footer class="bg-gray-900">
		<div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
			<div class="text-center">
				<h4 class="text-lg font-semibold text-white mb-4">RX CMS Demo</h4>
				<p class="text-gray-400 mb-6">
					Built with SvelteKit, Prisma, PostgreSQL, and TailwindCSS
				</p>
				<div class="flex justify-center space-x-6">
					<a href="/" class="text-gray-400 hover:text-white">Home</a>
					<a href="/blog" class="text-gray-400 hover:text-white">Blog</a>
					<a href="/admin/login" class="text-gray-400 hover:text-white">Admin</a>
				</div>
				<div class="mt-8 text-center text-gray-400">
					<p>&copy; 2025 RX CMS Demo. All rights reserved.</p>
				</div>
			</div>
		</div>
	</footer>
</div>

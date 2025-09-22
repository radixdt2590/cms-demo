<script lang="ts">
	export let data;
</script>

<svelte:head>
	<title>Blog - RX CMS Demo</title>
	<meta name="description" content="Read our latest blog posts and insights" />
</svelte:head>

<div class="min-h-screen bg-gray-50">
	<!-- Header -->
	<header class="bg-white shadow">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center py-6">
				<div class="flex items-center">
					<h1 class="text-3xl font-bold text-gray-900">
						<a href="/" class="hover:text-indigo-600">RX CMS Demo</a>
					</h1>
				</div>
				<nav class="flex space-x-8">
					<a href="/" class="text-gray-500 hover:text-gray-900">Home</a>
					<a href="/blog" class="text-gray-900 font-medium">Blog</a>
				</nav>
			</div>
		</div>
	</header>

	<!-- Main Content -->
	<main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
		<div class="px-4 py-6 sm:px-0">
			<div class="text-center mb-12">
				<h2 class="text-4xl font-extrabold text-gray-900 sm:text-5xl">
					Our Blog
				</h2>
				<p class="mt-4 text-xl text-gray-600">
					Latest insights, tutorials, and updates
				</p>
			</div>

			{#if data.posts.length === 0}
				<div class="text-center py-12">
					<svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
					</svg>
					<h3 class="mt-2 text-sm font-medium text-gray-900">No posts yet</h3>
					<p class="mt-1 text-sm text-gray-500">Check back later for new content.</p>
				</div>
			{:else}
				<div class="grid gap-8 lg:grid-cols-2">
					{#each data.posts as post}
						<article class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
							<div class="p-6">
								<div class="flex items-center text-sm text-gray-500 mb-2">
									<time datetime={post.createdAt}>
										{new Date(post.createdAt).toLocaleDateString('en-US', {
											year: 'numeric',
											month: 'long',
											day: 'numeric'
										})}
									</time>
									<span class="mx-2">•</span>
									<span>By {post.author.email}</span>
								</div>
								
								<h3 class="text-xl font-semibold text-gray-900 mb-3">
									<a href="/blog/{post.slug}" class="hover:text-indigo-600">
										{post.title}
									</a>
								</h3>
								
								<div class="prose prose-sm max-w-none text-gray-600">
									{@html post.content.substring(0, 200) + (post.content.length > 200 ? '...' : '')}
								</div>
								
								<div class="mt-4">
									<a
										href="/blog/{post.slug}"
										class="inline-flex items-center text-indigo-600 hover:text-indigo-500 font-medium"
									>
										Read more
										<svg class="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
										</svg>
									</a>
								</div>
							</div>
						</article>
					{/each}
				</div>
			{/if}
		</div>
	</main>

	<!-- Footer -->
	<footer class="bg-white border-t">
		<div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
			<div class="text-center text-gray-500">
				<p>&copy; 2025 RX CMS Demo. Built with SvelteKit.</p>
			</div>
		</div>
	</footer>
</div>

<script lang="ts">
	export let data;
</script>

<svelte:head>
	<title>{data.post.title} - RX CMS Demo</title>
	<meta name="description" content={data.post.content.replace(/<[^>]*>/g, '').substring(0, 160)} />
	<meta property="og:title" content={data.post.title} />
	<meta property="og:description" content={data.post.content.replace(/<[^>]*>/g, '').substring(0, 160)} />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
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
					<a href="/blog" class="text-gray-500 hover:text-gray-900">Blog</a>
				</nav>
			</div>
		</div>
	</header>

	<!-- Main Content -->
	<main class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
		<div class="px-4 py-6 sm:px-0">
			<!-- Breadcrumb -->
			<nav class="mb-8">
				<ol class="flex items-center space-x-2 text-sm text-gray-500">
					<li><a href="/" class="hover:text-gray-700">Home</a></li>
					<li>/</li>
					<li><a href="/blog" class="hover:text-gray-700">Blog</a></li>
					<li>/</li>
					<li class="text-gray-900">{data.post.title}</li>
				</ol>
			</nav>

			<!-- Article -->
			<article class="bg-white rounded-lg shadow-md overflow-hidden">
				<div class="p-8">
					<!-- Article Header -->
					<header class="mb-8">
						<h1 class="text-4xl font-bold text-gray-900 mb-4">
							{data.post.title}
						</h1>
						
						<div class="flex items-center text-sm text-gray-500 mb-6">
							<time datetime={data.post.createdAt}>
								{new Date(data.post.createdAt).toLocaleDateString('en-US', {
									year: 'numeric',
									month: 'long',
									day: 'numeric'
								})}
							</time>
							<span class="mx-2">•</span>
							<span>By {data.post.author.email}</span>
							{#if data.post.updatedAt !== data.post.createdAt}
								<span class="mx-2">•</span>
								<span>Updated {new Date(data.post.updatedAt).toLocaleDateString()}</span>
							{/if}
						</div>
					</header>

					<!-- Article Content -->
					<div class="prose prose-lg max-w-none">
						{@html data.post.content}
					</div>
				</div>
			</article>

			<!-- Back to Blog -->
			<div class="mt-8 text-center">
				<a
					href="/blog"
					class="inline-flex items-center text-indigo-600 hover:text-indigo-500 font-medium"
				>
					<svg class="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
					</svg>
					Back to Blog
				</a>
			</div>
		</div>
	</main>

	<!-- Footer -->
	<footer class="bg-white border-t mt-12">
		<div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
			<div class="text-center text-gray-500">
				<p>&copy; 2025 RX CMS Demo. Built with SvelteKit.</p>
			</div>
		</div>
	</footer>
</div>

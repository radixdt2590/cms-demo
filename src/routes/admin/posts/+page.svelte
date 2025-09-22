<script lang="ts">
	import { goto } from '$app/navigation';
	
	export let data;
	
	async function deletePost(postId: string) {
		if (confirm('Are you sure you want to delete this post?')) {
			try {
				const response = await fetch(`/api/posts/${postId}`, { 
					method: 'DELETE' 
				});
				
				if (response.ok) {
					// Refresh the page to show updated list
					window.location.reload();
				} else {
					const result = await response.json();
					alert(result.error || 'Failed to delete post');
				}
			} catch (error) {
				console.error('Delete failed:', error);
				alert('Failed to delete post');
			}
		}
	}
</script>

<div class="px-4 py-6 sm:px-0">
	<div class="sm:flex sm:items-center">
		<div class="sm:flex-auto">
			<h1 class="text-2xl font-semibold text-gray-900">Posts</h1>
			<p class="mt-2 text-sm text-gray-700">Manage your blog posts</p>
		</div>
		<div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
			<a
				href="/admin/posts/new"
				class="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
			>
				New Post
			</a>
		</div>
	</div>

	<div class="mt-8 flex flex-col">
		<div class="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
			<div class="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
				<div class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
					<table class="min-w-full divide-y divide-gray-300">
						<thead class="bg-gray-50">
							<tr>
								<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
									Title
								</th>
								<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
									Status
								</th>
								<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
									Author
								</th>
								<th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
									Created
								</th>
								<th scope="col" class="relative px-6 py-3">
									<span class="sr-only">Actions</span>
								</th>
							</tr>
						</thead>
						<tbody class="bg-white divide-y divide-gray-200">
							{#each data.posts as post}
								<tr>
									<td class="px-6 py-4 whitespace-nowrap">
										<div class="text-sm font-medium text-gray-900">{post.title}</div>
										<div class="text-sm text-gray-500">{post.slug}</div>
									</td>
									<td class="px-6 py-4 whitespace-nowrap">
										<span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full"
											class:bg-green-100={post.status === 'PUBLISHED'}
											class:text-green-800={post.status === 'PUBLISHED'}
											class:bg-yellow-100={post.status === 'DRAFT'}
											class:text-yellow-800={post.status === 'DRAFT'}
										>
											{post.status}
										</span>
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
										{post.author.email}
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
										{new Date(post.createdAt).toLocaleDateString()}
									</td>
									<td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
										<div class="flex space-x-2">
											<a
												href="/admin/posts/{post.id}/edit"
												class="text-indigo-600 hover:text-indigo-900"
											>
												Edit
											</a>
											<button
												on:click={() => deletePost(post.id)}
												class="text-red-600 hover:text-red-900"
											>
												Delete
											</button>
										</div>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</div>
</div>

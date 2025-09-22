<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	
	export let form, data;
</script>

<div class="px-4 py-6 sm:px-0">
	<div class="max-w-3xl mx-auto">
		<div class="mb-6">
			<h1 class="text-2xl font-semibold text-gray-900">Create New Post</h1>
			<p class="mt-1 text-sm text-gray-500">Write and publish a new blog post</p>
		</div>

		<form method="POST" use:enhance class="space-y-6">
			{#if form?.error}
				<div class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
					{form.error}
				</div>
			{/if}

			<div>
				<label for="title" class="block text-sm font-medium text-gray-700">
					Title
				</label>
				<div class="mt-1">
					<input
						type="text"
						name="title"
						id="title"
						required
						class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
						placeholder="Enter post title"
						value={form?.title || ''}
					/>
				</div>
			</div>

			<div>
				<label for="status" class="block text-sm font-medium text-gray-700">
					Status
				</label>
				<div class="mt-1">
					<select
						name="status"
						id="status"
						class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
					>
						<option value="DRAFT" selected={form?.status === 'DRAFT'}>Draft</option>
						<option value="PUBLISHED" selected={form?.status === 'PUBLISHED'}>Published</option>
					</select>
				</div>
			</div>

			<div>
				<label for="content" class="block text-sm font-medium text-gray-700">
					Content
				</label>
				<div class="mt-1">
					<textarea
						name="content"
						id="content"
						rows="10"
						required
						class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
						placeholder="Write your post content here..."
					>{form?.content || ''}</textarea>
				</div>
				<p class="mt-2 text-sm text-gray-500">
					You can use HTML tags for formatting. For rich text editing, save this post first and then edit it.
				</p>
			</div>

			<div class="flex justify-end space-x-3">
				<a
					href="/admin/posts"
					class="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
				>
					Cancel
				</a>
				<button
					type="submit"
					class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
				>
					Create Post
				</button>
			</div>
		</form>
	</div>
</div>

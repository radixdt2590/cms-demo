<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	
	export let form, data;
	let fileInput: HTMLInputElement;
	
	async function handleUpload(event: Event) {
		event.preventDefault();
		const form = event.target as HTMLFormElement;
		const formData = new FormData(form);
		
		try {
			const response = await fetch('/admin/media?/upload', {
				method: 'POST',
				body: formData
			});
			
			if (response.ok) {
				// Refresh the page to show new media
				window.location.reload();
			} else {
				const error = await response.json();
				alert(error.message || 'Upload failed');
			}
		} catch (error) {
			console.error('Upload failed:', error);
			alert('Upload failed');
		}
	}
</script>

<div class="px-4 py-6 sm:px-0">
	<div class="max-w-7xl mx-auto">
		<div class="sm:flex sm:items-center">
			<div class="sm:flex-auto">
				<h1 class="text-2xl font-semibold text-gray-900">Media Library</h1>
				<p class="mt-2 text-sm text-gray-700">Upload and manage your media files</p>
			</div>
		</div>

		<!-- Upload Form -->
		<div class="mt-6 bg-white shadow rounded-lg p-6">
			<h2 class="text-lg font-medium text-gray-900 mb-4">Upload New Media</h2>
			
			{#if form?.error}
				<div class="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
					{form.error}
				</div>
			{/if}
			
			{#if form?.success}
				<div class="mb-4 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded">
					File uploaded successfully!
				</div>
			{/if}

			<form on:submit={handleUpload} class="space-y-4">
				<div>
					<label for="file" class="block text-sm font-medium text-gray-700">
						Choose File
					</label>
					<div class="mt-1">
						<input
							bind:this={fileInput}
							type="file"
							name="file"
							id="file"
							accept="image/*"
							required
							class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
						/>
					</div>
					<p class="mt-2 text-sm text-gray-500">
						Only image files are allowed. Maximum file size: 5MB.
					</p>
				</div>

				<div>
					<button
						type="submit"
						class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
					>
						Upload File
					</button>
				</div>
			</form>
		</div>

		<!-- Media Grid -->
		<div class="mt-8">
			<h2 class="text-lg font-medium text-gray-900 mb-4">Media Files</h2>
			
			{#if data.media.length === 0}
				<div class="text-center py-12">
					<svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
					</svg>
					<h3 class="mt-2 text-sm font-medium text-gray-900">No media files</h3>
					<p class="mt-1 text-sm text-gray-500">Get started by uploading a new file.</p>
				</div>
			{:else}
				<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
					{#each data.media as media}
						<div class="group relative bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
							<div class="aspect-w-1 aspect-h-1 bg-gray-200">
								<img
									src={media.url}
									alt="Media file"
									class="w-full h-32 object-cover group-hover:opacity-75"
								/>
							</div>
							<div class="p-2">
								<p class="text-xs text-gray-500 truncate">
									{media.url.split('/').pop()}
								</p>
								<p class="text-xs text-gray-400">
									{new Date(media.createdAt).toLocaleDateString()}
								</p>
							</div>
							<div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
								<button
									onclick={() => navigator.clipboard.writeText(media.url)}
									class="bg-white text-gray-900 px-3 py-1 rounded text-sm font-medium hover:bg-gray-100"
								>
									Copy URL
								</button>
							</div>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</div>

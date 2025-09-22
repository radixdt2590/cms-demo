<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	
	export let content = '', placeholder = 'Write your content here...';
	let quillContainer: HTMLDivElement;
	let quill: any; // Using any since Quill is dynamically imported
	let isLoaded = false;
	
	$: if (quill && content !== quill.root.innerHTML) {
		quill.root.innerHTML = content;
	}
	
	onMount(async () => {
		if (!browser) return;
		
		try {
			// Dynamically import Quill only on the client
			const Quill = (await import('quill')).default;
			await import('quill/dist/quill.snow.css');
			
			quill = new Quill(quillContainer, {
				theme: 'snow',
				placeholder,
				modules: {
					toolbar: [
						[{ 'header': [1, 2, 3, false] }],
						['bold', 'italic', 'underline', 'strike'],
						[{ 'color': [] }, { 'background': [] }],
						[{ 'list': 'ordered'}, { 'list': 'bullet' }],
						[{ 'indent': '-1'}, { 'indent': '+1' }],
						['blockquote', 'code-block'],
						['link', 'image'],
						['clean']
					]
				}
			});
			
			// Set initial content
			if (content) {
				quill.root.innerHTML = content;
			}
			
			// Listen for content changes
			quill.on('text-change', () => {
				content = quill.root.innerHTML;
			});
			
			isLoaded = true;
		} catch (error) {
			console.error('Failed to load Quill editor:', error);
		}
	});
	
	export function getContent(): string {
		return quill ? quill.root.innerHTML : content;
	}
	
	export function setContent(newContent: string): void {
		if (quill) {
			quill.root.innerHTML = newContent;
		}
		content = newContent;
	}
</script>

{#if browser}
	<div class="quill-editor">
		<div bind:this={quillContainer} class="min-h-[200px]"></div>
	</div>
{:else}
	<!-- Fallback for SSR -->
	<div class="quill-editor">
		<div class="min-h-[200px] border border-gray-300 rounded-md p-4 text-gray-500">
			Loading editor...
		</div>
	</div>
{/if}

<style>
	:global(.quill-editor .ql-editor) {
		min-height: 200px;
	}
	
	:global(.quill-editor .ql-toolbar) {
		border-top: 1px solid #d1d5db;
		border-left: 1px solid #d1d5db;
		border-right: 1px solid #d1d5db;
		border-radius: 0.375rem 0.375rem 0 0;
	}
	
	:global(.quill-editor .ql-container) {
		border-bottom: 1px solid #d1d5db;
		border-left: 1px solid #d1d5db;
		border-right: 1px solid #d1d5db;
		border-radius: 0 0 0.375rem 0.375rem;
	}
</style>

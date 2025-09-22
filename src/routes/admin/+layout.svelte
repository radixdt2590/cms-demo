<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { auth } from '$lib/stores';
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	
	export let data;
	
	// Create a local reactive variable that can be overridden
	$: displayData = data;
	
	// Only initialize auth if we have user data and no auth user
	$: if (displayData?.user && !$auth.user) {
		auth.initialize(displayData.user, displayData.session);
	}
	
	async function logout() {		
		try {
			// Call the API first to ensure server-side logout
			const response = await fetch('/api/logout', { method: 'POST' });
			
			if (response.ok) {
				// Only clear data if API call succeeded
				auth.logout();
				displayData = { user: null, session: null };
				await goto('/admin/login');
			} else {
				throw new Error('Logout API failed');
			}
		} catch (error) {
			console.error('Logout failed:', error);
		}
	}
</script>

<div class="min-h-screen bg-gray-50">
	<!-- Navigation -->
	<nav class="bg-white shadow">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16">
				<div class="flex">
					<div class="flex-shrink-0 flex items-center">
						<h1 class="text-xl font-bold text-gray-900">CMS Admin</h1>
					</div>
					{#if $auth.user?.email}
					<div class="hidden sm:ml-6 sm:flex sm:space-x-8 items-center">
						<a
							href="/admin"
							class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm
								{($page.url.pathname === '/admin')
									? 'border-indigo-500 text-gray-900'
									: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}"
							aria-current={$page.url.pathname === '/admin' ? 'page' : undefined}
						>
							Dashboard
						</a>
						<a
							href="/admin/posts"
							class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm
								{($page.url.pathname.startsWith('/admin/posts'))
									? 'border-indigo-500 text-gray-900'
									: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}"
							aria-current={$page.url.pathname.startsWith('/admin/posts') ? 'page' : undefined}
						>
							Posts
						</a>
						<a
							href="/admin/media"
							class="whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm
								{($page.url.pathname.startsWith('/admin/media'))
									? 'border-indigo-500 text-gray-900'
									: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}"
							aria-current={$page.url.pathname.startsWith('/admin/media') ? 'page' : undefined}
						>
							Media
						</a>
					</div>
					{/if}
				</div>
				{#if $auth.user?.email}
				<div class="flex items-center">
					<span class="text-sm text-gray-700 mr-4">
						Welcome, {$auth.user?.email}
					</span>
					<button on:click={logout} class="bg-white p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
						<span class="sr-only">Logout</span>
						<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
						</svg>
					</button>
				</div>
				{/if}
			</div>
		</div>
	</nav>

	<!-- Main content -->
	<main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
		<slot />
	</main>
</div>
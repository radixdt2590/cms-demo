<script lang="ts">
	import { onMount } from 'svelte';
	import { auth } from '$lib/stores';
	import '../app.css';
	
	// Initialize auth from server data if available
	export let data;
	
	onMount(async () => {
		// If we have server data, use it; otherwise fetch from API
		if (data?.user) {
			auth.initialize(data.user, data.session);
		} else {
			try {
				const response = await fetch('/api/auth/me');
				if (response.ok) {
					const authData = await response.json();
					auth.initialize(authData.user, authData.session);
				} else {
					auth.initialize(null, null);
				}
			} catch (error) {
				console.error('Failed to initialize auth:', error);
				auth.initialize(null, null);
			}
		}
	});
</script>

<slot />

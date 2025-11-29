<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	// Import Vergins theme first, then our custom overrides
	import 'vergins/css/improved-theme-2';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

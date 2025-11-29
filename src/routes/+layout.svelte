<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import 'vergins/css/improved-theme-2'
	import '../style.css'

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

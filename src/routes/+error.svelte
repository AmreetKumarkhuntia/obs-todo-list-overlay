<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	onMount(() => {
		// Redirect to homepage after a brief moment
		const timeout = setTimeout(() => {
			goto('/', { replaceState: true });
		}, 2000);

		return () => clearTimeout(timeout);
	});
</script>

<svelte:head>
	<title>Page Not Found</title>
</svelte:head>

<div class="error-page">
	<div class="error-content">
		<h1>404</h1>
		<h2>Page Not Found</h2>
		<p>Redirecting to home page...</p>
		<div class="spinner"></div>
	</div>
</div>

<style>
	.error-page {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
	}

	.error-content {
		padding: 2rem;
	}

	h1 {
		font-size: 8rem;
		margin: 0;
		font-weight: 800;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
	}

	h2 {
		font-size: 2rem;
		margin: 0 0 1rem 0;
		font-weight: 600;
	}

	p {
		font-size: 1.2rem;
		opacity: 0.9;
		margin-bottom: 2rem;
	}

	.spinner {
		width: 40px;
		height: 40px;
		border: 4px solid rgba(255, 255, 255, 0.3);
		border-top-color: black;
		border-radius: 50%;
		margin: 0 auto;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>

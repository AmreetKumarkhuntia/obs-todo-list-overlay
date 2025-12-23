
<script lang="ts">
	/**
	 * Header component for overlay and management UI pages.
	 * Displays a title and optional subtitle.
	 */
	export let title: string;
	export let subtitle: string = '';
</script>

<header class="page-header">
	<h1>{title}</h1>
	{#if subtitle}
		<p class="subtitle">{subtitle}</p>
	{/if}
</header>

<style>
	.page-header {
		text-align: center;
		margin-bottom: 3rem;
		padding: 3rem 0 2rem 0;
		border-bottom: 1px solid var(--border-color, #e0e0e0);
	}

	h1 {
		font-size: var(--font-xxxl, 48px);
		margin: 0 0 1rem 0;
		font-weight: var(--font-weight-very-bold, 800);
		color: var(--text-primary-color, #001f3f);
		font-family: var(--global-font-family, 'Open Sans', sans-serif);
	}

	.subtitle {
		font-size: var(--font-lg, 20px);
		margin: 0;
		color: var(--text-secondary-color, #08365c);
		font-weight: var(--font-weight-regular, 400);
	}

	@media (max-width: 768px) {
		h1 {
			font-size: var(--font-xxl, 30px);
		}

		.subtitle {
			font-size: var(--font-md, 16px);
		}
	}
</style>

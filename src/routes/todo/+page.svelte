<script lang="ts">
	import { page } from '$app/stores';
	import { decodeConfig, getDefaultConfig, type TodoConfig } from '$lib/utils';
	import { onMount } from 'svelte';

	let config: TodoConfig = getDefaultConfig();
	let useChromaKey = false;

	onMount(() => {
		// Get the 'todo' parameter from URL
		const todoParam = $page.url.searchParams.get('todo');
		
		if (todoParam) {
			const decoded = decodeConfig(todoParam);
			if (decoded) {
				config = decoded;
			}
		}

		// Check for chroma key mode
		const chromaParam = $page.url.searchParams.get('chroma');
		useChromaKey = chromaParam === 'true' || chromaParam === '1';
	});
</script>

<svelte:head>
	<title>OBS Todo List Overlay</title>
</svelte:head>

<div class="overlay-container" class:chroma-key={useChromaKey}>
	<div class="todo-list">
		<div class="status-header">
			<h1>📋 Todo List</h1>
			<span class="status-badge">{config.status}</span>
		</div>
		
		<ul class="todos">
			{#each config.todos as todo (todo.id)}
				<li class="todo-item" class:completed={todo.completed}>
					<span class="checkbox">{todo.completed ? '✅' : '⬜'}</span>
					<span class="todo-text">{todo.text}</span>
				</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		overflow: hidden;
	}

	.overlay-container {
		min-height: 100vh;
		padding: 2rem;
		background: transparent;
		font-family: var(--global-font-family, 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif);
	}

	.overlay-container.chroma-key {
		background: #00ff00; /* Pure green for chroma key */
	}

	.todo-list {
		max-width: 500px;
		background: rgba(0, 0, 0, 0.85);
		border-radius: var(--card-border-radius, 12px);
		padding: var(--card-padding, 1.5rem);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
		backdrop-filter: blur(10px);
	}

	.status-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1.5rem;
		padding-bottom: 1rem;
		border-bottom: 2px solid rgba(255, 255, 255, 0.1);
	}

	h1 {
		margin: 0;
		font-size: var(--font-xxl, 30px);
		color: #ffffff;
		font-weight: var(--font-weight-bold, 700);
	}

	.status-badge {
		background: var(--success-color, #4CAF50);
		color: white;
		padding: 0.4rem 1rem;
		border-radius: 20px;
		font-size: var(--font-sm, 12px);
		font-weight: var(--font-weight-semi-bold, 600);
		text-transform: uppercase;
		transition: transform var(--transition-fast, 0.3s);
	}

	.status-badge:hover {
		transform: scale(1.05);
	}

	.todos {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.todo-item {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1rem;
		margin-bottom: 0.75rem;
		background: rgba(255, 255, 255, 0.05);
		border-radius: var(--card-border-radius, 8px);
		transition: all var(--transition-fast, 0.3s) ease;
		border-left: 3px solid var(--secondary-color, #2e8bc0);
	}

	.todo-item.completed {
		opacity: 0.6;
		border-left-color: var(--success-color, #4CAF50);
	}

	.todo-item.completed .todo-text {
		text-decoration: line-through;
	}

	.checkbox {
		font-size: var(--font-xl, 24px);
		flex-shrink: 0;
	}

	.todo-text {
		color: #ffffff;
		font-size: var(--font-md, 16px);
		line-height: var(--line-height-body, 1.4);
		flex: 1;
		font-weight: var(--font-weight-regular, 400);
	}
</style>

<script lang="ts">

	// Management UI for editing and previewing the OBS Todo List overlay.
	// Provides live editing, chroma key toggle, and URL generation for OBS browser source.
	import { encodeConfig, getDefaultConfig, type TodoConfig } from '$lib/utils';
	import { Button, Card, InputField, Checkbox } from 'vergins';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';


	// Current todo list configuration (status and tasks)
	let config: TodoConfig = getDefaultConfig();
	// The generated overlay URL for OBS
	let generatedUrl = '';
	// Whether to use chroma key (green screen) background
	let useChromaKey = false;
	// Whether the copy-to-clipboard action succeeded
	let copySuccess = false;


	// Whenever config or chroma key changes, regenerate the overlay URL for OBS
	$: {
		const encoded = encodeConfig(config);
		const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
		const chromaParam = useChromaKey ? '&chroma=true' : '';
		generatedUrl = `${baseUrl}/todo?todo=${encoded}${chromaParam}`;
	}


	/**
	 * Copy the generated overlay URL to the clipboard.
	 * Shows a success indicator for 2 seconds.
	 */
	async function copyToClipboard() {
		try {
			await navigator.clipboard.writeText(generatedUrl);
			copySuccess = true;
			setTimeout(() => {
				copySuccess = false;
			}, 2000);
		} catch (err) {
			console.error('Failed to copy:', err);
		}
	}


	/**
	 * Select all text in the URL input when clicked for easy copying.
	 */
	function selectAllText(event: MouseEvent) {
		const target = event.target as HTMLInputElement;
		target.select();
	}


	/**
	 * Add a new todo item to the list with a unique ID and default text.
	 */
	function addTodo() {
		const newId = config.todos.length > 0 
			? Math.max(...config.todos.map(t => t.id)) + 1 
			: 1;
		config.todos = [
			...config.todos,
			{ id: newId, text: 'New task', completed: false }
		];
	}


	/**
	 * Remove a todo item by its ID.
	 */
	function removeTodo(id: number) {
		config.todos = config.todos.filter(t => t.id !== id);
	}


	/**
	 * Toggle the completion status of a todo item by ID.
	 * (Not used when using bind:checked directly.)
	 */
	function toggleTodo(id: number) {
		config.todos = config.todos.map(t => 
			t.id === id ? { ...t, completed: !t.completed } : t
		);
	}


	/**
	 * Update the text of a todo item by ID.
	 * (Not used when using bind:value directly.)
	 */
	function updateTodoText(id: number, text: string) {
		config.todos = config.todos.map(t => 
			t.id === id ? { ...t, text } : t
		);
	}
</script>

<svelte:head>
	<title>OBS Todo List - Management</title>
</svelte:head>

<div class="container">
	<Header 
		title="🎬 OBS Todo List Manager" 
		subtitle="Edit your todo list and generate the overlay URL for OBS"
	/>

	<div class="content">
		<!-- Editor Section -->
		<div class="editor-section">
			<Card>
				<h2>Edit Todo List</h2>
				
				<div class="form-group">
					<label for="status">Status</label>
					<InputField
						bind:value={config.status}
						placeholder="e.g., active, in-progress"
					/>
				</div>

				<div class="todos-section">
					<div class="todos-header">
						<h3>Tasks ({config.todos.length})</h3>
						<Button onClick={addTodo} size="medium" type="filled">+ Add Task</Button>
					</div>

					<div class="todo-items">
						{#each config.todos as todo (todo.id)}
							<div class="todo-editor-item">
								<Checkbox
									bind:checked={todo.completed}
								/>
								<InputField
									bind:value={todo.text}
									placeholder="Task description"
								/>
								<Button 
									onClick={() => removeTodo(todo.id)}
									size="small"
									type="outlined"
									componentClass="delete-btn"
								>
									🗑️
								</Button>
							</div>
						{/each}
					</div>
				</div>

				<div class="form-group">
					<label class="checkbox-label">
						<Checkbox
							bind:checked={useChromaKey}
						/>
						<span>Use Chroma Key (Green Screen)</span>
					</label>
					<p class="help-text">
						Enable this for green screen background, or leave disabled for transparent background
					</p>
				</div>
			</Card>
		</div>

		<!-- Preview & URL Section -->
		<div class="preview-section">
			<Card>
				<h2>Generated URL</h2>
				<div class="url-container">
					<input
						type="text"
						class="url-input"
						value={generatedUrl}
						readonly
						placeholder="URL will appear here"
						on:click={selectAllText}
					/>
					<Button 
						onClick={copyToClipboard} 
						disabled={!generatedUrl}
						size="medium"
						type="filled"
					>
						{copySuccess ? '✅ Copied!' : '📋 Copy'}
					</Button>
				</div>

				<div class="instructions">
					<h3>How to use in OBS:</h3>
					<ol>
						<li>Copy the URL above</li>
						<li>In OBS, add a <strong>Browser Source</strong></li>
						<li>Paste the URL</li>
						<li>Set Width: 1920, Height: 1080 (or your preferred size)</li>
						<li>Check "Shutdown source when not visible" for better performance</li>
						{#if useChromaKey}
							<li>Add a <strong>Chroma Key</strong> filter and select green color</li>
						{/if}
					</ol>
				</div>
			</Card>

			<Card>
				<h2>Live Preview</h2>
				<div class="preview-container">
					<iframe
						src="/todo?todo={encodeConfig(config)}{useChromaKey ? '&chroma=true' : ''}"
						title="Overlay Preview"
						class:chroma-preview={useChromaKey}
					></iframe>
				</div>
			</Card>
		</div>
	</div>
</div>

<style>
	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 2rem;
	}

	.content {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2rem;
	}

	@media (max-width: 1024px) {
		.content {
			grid-template-columns: 1fr;
		}
	}

	.editor-section :global(h2),
	.preview-section :global(h2) {
		margin-top: 0;
		color: var(--primary-color, #08365c);
		font-size: var(--font-xl, 24px);
		font-weight: var(--font-weight-bold, 700);
	}

	/* Form Styles */
	.form-group {
		margin-bottom: 1.5rem;
	}

	.form-group label {
		display: block;
		margin-bottom: 0.5rem;
		font-weight: var(--font-weight-semi-bold, 600);
		color: var(--text-primary-color, #001f3f);
		font-size: var(--font-base, 14px);
	}

	.checkbox-label {
		display: flex !important;
		align-items: center;
		gap: 0.5rem;
		font-weight: var(--font-weight-semi-bold, 600) !important;
		cursor: pointer;
	}

	.help-text {
		font-size: var(--font-sm, 12px);
		color: var(--text-secondary-color, #08365c);
		margin: 0.5rem 0 0 0;
	}

	/* Todos Section */
	.todos-section {
		margin: 1.5rem 0;
	}

	.todos-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
	}

	.todos-header h3 {
		margin: 0;
		color: var(--text-primary-color, #001f3f);
		font-size: var(--font-lg, 20px);
		font-weight: var(--font-weight-semi-bold, 600);
	}

	.todo-items {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.todo-editor-item {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1.25rem 1rem;
		background: var(--light-color-accent, #f5f5f5);
		border-radius: var(--card-border-radius, 8px);
		border: 1px solid var(--border-color, #e0e0e0);
		transition: border-color var(--transition-fast, 0.3s);
	}

	.todo-editor-item:hover {
		border-color: var(--secondary-color, #2e8bc0);
	}

	.todo-editor-item :global(.input-wrapper) {
		flex: 1;
	}

	:global(.delete-btn) {
		border-color: var(--danger-color, #f44336) !important;
		color: var(--danger-color, #f44336) !important;
	}

	:global(.delete-btn:hover) {
		background: var(--danger-color, #f44336) !important;
		color: white !important;
	}

	/* URL Container */
	.url-container {
		display: flex;
		gap: 0.75rem;
		margin-bottom: 1.5rem;
		align-items: flex-start;
	}

	.url-input {
		flex: 1;
		padding: 0.75rem;
		border: 1px solid var(--border-color, #ddd);
		border-radius: var(--card-border-radius, 6px);
		font-family: var(--font-family-roboto-mono, 'Monaco', 'Menlo', 'Consolas', monospace);
		font-size: var(--font-sm, 12px);
		background: var(--light-color-accent, #f9f9f9);
		color: var(--text-primary-color, #001f3f);
		cursor: text;
		user-select: all;
		transition: border-color var(--transition-fast, 0.3s), background var(--transition-fast, 0.3s);
	}

	.url-input:focus {
		outline: none;
		border-color: var(--secondary-color, #2e8bc0);
		background: var(--light-color-text, #fff);
	}

	.url-input::selection {
		background: var(--secondary-color, #2e8bc0);
		color: white;
	}

	/* Instructions */
	.instructions {
		background: var(--light-color-accent, #f9f9f9);
		padding: 1.5rem;
		border-radius: var(--card-border-radius, 8px);
		margin-top: 1.5rem;
	}

	.instructions h3 {
		margin-top: 0;
		color: var(--text-primary-color, #001f3f);
		font-size: var(--font-lg, 20px);
		font-weight: var(--font-weight-semi-bold, 600);
	}

	.instructions ol {
		margin: 0;
		padding-left: 1.5rem;
	}

	.instructions li {
		margin-bottom: 0.5rem;
		color: var(--text-secondary-color, #08365c);
		font-size: var(--font-base, 14px);
	}

	/* Preview */
	.preview-container {
		position: relative;
		width: 100%;
		padding-bottom: 56.25%; /* 16:9 aspect ratio */
		background: #000;
		border-radius: var(--card-border-radius, 8px);
		overflow: scroll;
		height: 500px;
	}

	.preview-container iframe {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		border: none;
		overflow: scroll;
	}

	.preview-container iframe.chroma-preview {
		background: #00ff00;
	}
</style>

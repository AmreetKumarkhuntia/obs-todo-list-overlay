<script lang="ts">
	import 'vergins/css/improved-theme-2';
	import { Button, Card } from 'vergins';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>OBS Todo List Overlay</title>
</svelte:head>

<div class="landing-page">
	<Header 
		title="🎬 OBS Todo List Overlay" 
		subtitle="A simple, customizable todo list overlay for your OBS streams"
	/>

	<div class="content">
		<Card>
			<h2>📝 What is this?</h2>
			<p>
				This tool helps you display a todo list on your OBS (Open Broadcaster Software) streams.
				Perfect for showing your progress, tracking tasks, or keeping your audience updated during streams.
			</p>
		</Card>

		<Card>
			<h2>🚀 Quick Start</h2>
			<div class="steps">
				<div class="step">
					<div class="step-number">1</div>
					<div class="step-content">
						<h3>Create Your Todo List</h3>
						<p>Go to the management page to create and customize your todo list</p>
						<a href="/manage">
							<Button size="large" type="filled" onClick={() => {}}>
								Open Page →
							</Button>
						</a>
					</div>
				</div>

				<div class="step">
					<div class="step-number">2</div>
					<div class="step-content">
						<h3>Generate URL</h3>
						<p>The management page will generate a special URL for your overlay</p>
					</div>
				</div>

				<div class="step">
					<div class="step-number">3</div>
					<div class="step-content">
						<h3>Add to OBS</h3>
						<p>In OBS, add a <strong>Browser Source</strong> and paste the generated URL</p>
					</div>
				</div>

				<div class="step">
					<div class="step-number">4</div>
					<div class="step-content">
						<h3>Configure Size</h3>
						<p>Set Width: 1920, Height: 1080 (or your preferred size)</p>
					</div>
				</div>
			</div>
		</Card>

		<Card>
			<h2>✨ Features</h2>
			<ul class="features">
				<li>✅ Transparent background (no green screen needed)</li>
				<li>✅ Optional chroma key (green screen) mode</li>
				<li>✅ Real-time editing and preview</li>
				<li>✅ Task completion tracking</li>
				<li>✅ Customizable status badge</li>
				<li>✅ Clean, professional design</li>
			</ul>
		</Card>

		<div class="cta-section">
			<a href="/manage">
				<Button size="large" type="filled" onClick={() => {}}>
					Get Started →
				</Button>
			</a>
		</div>
	</div>

	<Footer />
</div>

<style>
	.landing-page {
		min-height: 100vh;
		padding: 2rem;
		max-width: 1200px;
		margin: 0 auto;
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: 2rem;
        --card-padding: 36px;
	}

	.content :global(h2) {
		margin-top: 0;
		color: var(--primary-color, #08365c);
		font-size: var(--font-xl, 24px);
		font-weight: var(--font-weight-bold, 700);
	}

	.content :global(p) {
		color: var(--text-secondary-color, #08365c);
		line-height: var(--line-height-body, 1.5);
		font-size: var(--font-md, 16px);
	}

	.steps {
		display: grid;
		gap: 1.5rem;
		margin-top: 1.5rem;
	}

	.step {
		display: flex;
		gap: 1.5rem;
		align-items: flex-start;
	}

	.step-number {
		width: 50px;
		height: 50px;
		background: var(--secondary-color, #2e8bc0);
		color: var(--light-color-text, #f5f5f5);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: var(--font-xl, 24px);
		font-weight: var(--font-weight-bold, 700);
		flex-shrink: 0;
		transition: transform var(--transition-fast, 0.3s);
	}

	.step-number:hover {
		transform: scale(1.1);
	}

	.step-content {
		flex: 1;
	}

	.step-content h3 {
		margin: 0 0 0.5rem 0;
		color: var(--text-primary-color, #001f3f);
		font-size: var(--font-lg, 20px);
		font-weight: var(--font-weight-semi-bold, 600);
	}

	.step-content p {
		margin: 0 0 1rem 0;
		color: var(--text-secondary-color, #08365c);
	}

	.step-content a {
		text-decoration: none;
	}

	.features {
		list-style: none;
		padding: 0;
		margin: 1rem 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
	}

	.features li {
		color: var(--text-secondary-color, #08365c);
		font-size: var(--font-md, 16px);
		padding: 0.5rem;
	}

	.cta-section {
		text-align: center;
		margin: 2rem 0;
	}

	.cta-section a {
		text-decoration: none;
	}

	@media (max-width: 768px) {
		.features {
			grid-template-columns: 1fr;
		}
	}
</style>

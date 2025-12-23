
<!--
	Footer component for overlay and management UI pages.
	Displays a credit and GitHub link.
-->
<footer class="page-footer">
	<p>Made with ❤️ for streamers | <a href="https://github.com/AmreetKumarkhuntia/obs-todo-list-overlay" target="_blank" rel="noopener noreferrer">GitHub</a></p>
</footer>

<style>
	.page-footer {
		text-align: center;
		color: var(--text-secondary-color, #08365c);
		margin-top: 3rem;
		padding: 2rem 0;
		border-top: 1px solid var(--border-color, #e0e0e0);
	}

	.page-footer p {
		margin: 0;
		font-size: var(--font-base, 14px);
		font-family: var(--global-font-family, 'Open Sans', sans-serif);
	}

	a {
		color: var(--secondary-color, #2e8bc0);
		text-decoration: none;
		transition: color var(--transition-fast, 0.3s);
	}

	a:hover {
		color: var(--primary-color, #08365c);
		text-decoration: underline;
	}
</style>

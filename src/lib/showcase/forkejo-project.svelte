<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("forkejo");

	export const forkejoProject: ShowcaseItem = {
		id: "forkejo",
		description,
		shortDescription:
			"Security-focused fork of Forgejo, a self-hosted git server, with reproducible releases",
		images: [
			{
				...image("repository"),
				alt: "Forkejo repository page on forkejo.org, a git server running Forkejo",
			},
		],
		links: () => [
			{ url: "https://forkejo.org", label: "Visit Forkejo" },
			{
				url: "https://forkejo.org/forkejo/forkejo",
				label: "Open Forkejo source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		A security-focused fork of <a
			href="https://forgejo.org"
			rel="noopener noreferrer nofollow"
			target="_blank">Forgejo</a
		>, the self-hosted git server. The project is dedicated to seeking security
		vulnerabilities in Forgejo to disclose them to maintainers and fixing
		low-severity ones publicly. It also has overall hardened security.
	</p>
	<h2>Releases</h2>
	<ul class="list-disc ps-5">
		<li>
			All builds are reproduced by several cloud providers and GitHub Actions
			with provenance attestation, powered by <a
				href="/showcase/forgejo-actions-orchestrator"
				>Forgejo Actions Orchestrator</a
			>.
		</li>
		<li>
			Checksums, release tags and commits are signed offline with a
			biometrics-protected security key
		</li>
	</ul>
	<p>
		All my own forges, such as <a
			href={subdomainUrl("git")}
			rel="noopener noreferrer"
			target="_blank">git.hloth.dev</a
		> run Forkejo.
	</p>
{/snippet}

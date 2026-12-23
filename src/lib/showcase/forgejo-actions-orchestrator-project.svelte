<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("forgejo-actions-orchestrator");

	export const forgejoActionsOrchestratorProject: ShowcaseItem = {
		id: "forgejo-actions-orchestrator",
		description,
		shortDescription:
			"Rust daemon that rents a single-use cloud machine for each Forgejo Actions job",
		images: [
			{
				...image("repository"),
				alt: "Repository page of Forgejo Actions Orchestrator on git.hloth.dev",
			},
		],
		links: () => [
			{
				url: subdomainUrl(
					"git",
					"/hloth/forgejo-actions-orchestrator/releases",
				),
				label: "Download Forgejo Actions Orchestrator",
			},
			{
				url: subdomainUrl("git", "/hloth/forgejo-actions-orchestrator"),
				label: "Open Forgejo Actions Orchestrator source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		A daemon that watches your Forgejo repositories and rents a cloud machine
		for each queued job. The machine runs one job, then the daemon destroys it.
		Your own server never executes code from a workflow, and jobs don't need
		Docker-in-Docker.
	</p>
	<h2>Features</h2>
	<ul class="list-disc ps-5">
		<li>
			Hetzner Cloud, Vultr, Cherry Servers, Scaleway, Gcore and DigitalOcean
		</li>
		<li>
			Machine plan, image and provider picked by the labels in <code
				>runs-on</code
			>
		</li>
		<li>
			Fallback to the next plan or location when a provider can't create the
			machine
		</li>
		<li>Lifetime limit for each machine</li>
		<li>Cleanup of leftover machines after a restart</li>
	</ul>
	<p>
		Written in Rust, ships as a single reproducible lightweight binary with a
		systemd unit. All of my projects running CI use it.
	</p>
{/snippet}

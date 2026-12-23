<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";

	const { image } = showcaseImages("open-grind");

	export const openGrindApp: ShowcaseItem = {
		id: "open-grind",
		description,
		shortDescription:
			"Free and open source Grindr client for phones and computers with no ads, trackers or paywalls",
		images: [
			{
				...image("screenshots"),
				transparent: true,
				alt: "Six Open Grind screens: the profile grid, a chat, the Right Now feed, filters, a profile and a map for choosing a location",
			},
		],
		links: () => [
			{ url: "https://opengrind.org", label: "Visit Open Grind website" },
			{
				url: "https://git.opengrind.org/open-grind/open-grind",
				label: "Open Open Grind source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		Unofficial Grindr client, free, libre, open source, privacy-focused and
		community-driven. Built with with Svelte, TypeScript, Tauri and Rust to keep
		up with Grindr updates and releases to multiple platforms. Released in March
		2026, it now has over 125k downloads and thousands of collaborators in
		Matrix and git forge.
	</p>
	<h2>Features</h2>
	<ul class="list-disc ps-5">
		<li>Unlimited profiles in the grid, all filters unlocked</li>
		<li>
			Location spoofing: pick a spot on the map and appear in the grid there
		</li>
		<li>No ads, promotions or premium upsells</li>
		<li>No analytics, trackers or data collection</li>
		<li>Apps for Android, iOS, Windows, Linux and macOS</li>
	</ul>
	<h2>Security</h2>
	<p>
		I take security of Open Grind project, infra and users very seriously, which
		was the basis for creating <a href="/showcase/forkejo">Forkejo</a> —
		security-focused Forgejo fork, and
		<a
			href="https://forkejo.org/forkejo/anubis-hardened"
			rel="noopener noreferrer nofollow"
			target="_blank">Anubis Hardened</a
		>
		— Security-hardened
		<a href="/showcase/anubis-unbranded">Anubis Unbranded</a> fork with PII collection
		disabled.
	</p>
	<p>
		All builds are reproduced by several cloud providers, powered by <a
			href="/showcase/forgejo-actions-orchestrator"
			>Forgejo Actions Orchestrator</a
		>. Google Play releases have Code Transparency set up. It's also in F-Droid
		for users who are not willing to ping Open Grind infra for automatic
		updates.
	</p>
	<p>Open Grind is not affiliated with Grindr.</p>
{/snippet}

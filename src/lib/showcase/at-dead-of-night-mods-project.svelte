<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("at-dead-of-night-mods");

	export const atDeadOfNightModsProject: ShowcaseItem = {
		id: "at-dead-of-night-mods",
		description,
		shortDescription:
			"Website with free mods and unofficial Android, iPhone and macOS ports of At Dead Of Night",
		images: [
			{
				...image("website"),
				alt: "At Dead Of Night mods website with cards for the Android, iPhone and macOS ports, cheats, Russian dubbing and At Dead Of Jerma",
			},
			{
				...image("cheats"),
				alt: "At Dead Of Night cheats with a live map of Jimmy and Maya and lists of item rooms and key locations",
			},
		],
		links: () => [
			{ url: subdomainUrl("mods.adon"), label: "Visit At Dead Of Night mods" },
			{
				url: subdomainUrl("git", "/at-dead-of-night"),
				label: "Open source code of the mods and the website",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		A home for the modding community of At Dead Of Night, a horror game about
		escaping a hotel at night.
	</p>
	<h2>Mods and ports</h2>
	<ul class="list-disc ps-5">
		<li>Unofficial ports for Android and iPhone</li>
		<li>macOS port that runs without Wine or emulators</li>
		<li>Cheats with a live map, item rooms and key locations</li>
		<li>Russian dubbing</li>
		<li>
			At Dead Of Jerma, a mod that replaces Jimmy with the streamer Jerma985
		</li>
	</ul>
	<p>
		To download a port, you sign in with Steam and the website checks that you
		own the game. The website's backend is written in Go.
	</p>
{/snippet}

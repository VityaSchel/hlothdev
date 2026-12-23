<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("buckshot-roulette");

	export const buckshotRouletteProject: ShowcaseItem = {
		id: "buckshot-roulette",
		description,
		shortDescription:
			"Unofficial native macOS port of Buckshot Roulette, free for owners of the game",
		images: [
			{
				...image("website"),
				alt: "Buckshot Roulette macOS port website with the port description, screenshots and a download button",
			},
			{
				...image("game"),
				transparent: true,
				alt: "Buckshot Roulette running in a macOS window",
			},
		],
		links: () => [
			{
				url: subdomainUrl("buckshot-roulette-macos"),
				label: "Visit Buckshot Roulette for macOS",
			},
			{
				url: subdomainUrl("git", "/hloth/buckshot-roulette-macos"),
				label: "Open website source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		Buckshot Roulette is a horror game by Mike Klubnika that plays Russian
		roulette with a 12-gauge shotgun. It came out on Steam for Windows and Linux
		in April 2024 without a macOS version, so I ported it.
	</p>
	<h2>Native build</h2>
	<p>
		The game runs on the Godot engine, which can compile projects for several
		platforms. I used it together with the fans' decompilation work and the
		GodotSteam project to build the game for Mac. The port uses the Mac's own
		graphics APIs and avoids the visual glitches and audio issues of Windows
		emulation.
	</p>
	<h2>License check</h2>
	<p>
		You can download the port for free if you own the game. The website asks you
		to sign in with Steam or itch.io and looks for Buckshot Roulette in your
		library.
	</p>
	<p>The port is not affiliated with Mike Klubnika or Critical Reflex.</p>
{/snippet}

<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";

	const { image } = showcaseImages("anubis-unbranded");

	export const anubisUnbrandedProject: ShowcaseItem = {
		id: "anubis-unbranded",
		description,
		shortDescription:
			"Anubis firewall releases with free HTML and CSS customization",
		images: [
			{
				...image("custom-challenge"),
				alt: "Anubis challenge page customized for Open Grind, with a yellow Anubis holding a scythe and the text: Verifying your connection",
			},
			{
				...image("repository"),
				alt: "Anubis Unbranded repository page on GitHub",
			},
		],
		links: () => [
			{
				url: "https://github.com/VityaSchel/anubis-unbranded/releases",
				label: "Download Anubis Unbranded",
			},
			{
				url: "https://github.com/VityaSchel/anubis-unbranded/wiki/Customizing-Anubis",
				label: "Read the customization guide",
			},
			{
				url: "https://github.com/VityaSchel/anubis-unbranded",
				label: "Open Anubis Unbranded source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		<a
			href="https://github.com/TecharoHQ/anubis"
			rel="noopener noreferrer nofollow"
			target="_blank">Anubis</a
		> protects websites from scrapers by asking each browser to solve a proof-of-work
		challenge. Anubis Unbranded is Anubis fork with a white-label challenge page unlocked.
	</p>
	<h2>What you can change</h2>
	<ul class="list-disc ps-5">
		<li>Page layouts, with your own HTML templates</li>
		<li>Styles, with a custom CSS file</li>
		<li>Images of the mascot</li>
		<li>Page titles, footer and text in each language</li>
	</ul>
	<h2>Releases</h2>
	<p>
		My patch is a single commit on top of Anubis. GitHub Actions rebases it onto
		new Anubis versions, builds the releases and attests their provenance.
	</p>
	<p>
		<a
			href="https://opengrind.org"
			rel="noopener noreferrer nofollow"
			target="_blank">Open Grind</a
		> uses it for the challenge page in the screenshot.
	</p>
{/snippet}

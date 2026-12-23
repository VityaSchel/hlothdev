<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("zaragoza-tarjeta-bus");

	export const zaragozaTarjetaBusApp: ShowcaseItem = {
		id: "zaragoza-tarjeta-bus",
		description,
		shortDescription:
			"Android app that shows the balance, trips and top-ups of Zaragoza transport cards",
		images: [
			{
				...image("screenshots"),
				transparent: true,
				alt: "Two Zaragoza Tarjeta Bus screens: one asks to hold an Avanza or Lazo card against the back of the phone, the other shows a balance of 1.23 euros with recent rides and top-ups",
			},
		],
		links: () => [
			{
				url: "https://play.google.com/store/apps/details?id=dev.hloth.zaragoza_tarjeta_bus",
				label: "Get Zaragoza Tarjeta Bus on Google Play",
			},
			{
				url: "https://f-droid.org/en/packages/dev.hloth.zaragoza_tarjeta_bus/",
				label: "Get Zaragoza Tarjeta Bus on F-Droid",
			},
			{
				url: subdomainUrl("git", "/hloth/zaragoza-tarjeta-bus-android"),
				label: "Open Zaragoza Tarjeta Bus source code",
			},
			{
				url: subdomainUrl("git", "/hloth/zgz-transport"),
				label: "Read the transport card specification",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		Hold your Avanza or Lazo card against the back of your phone to see its
		balance in euros, recent trips and top-ups. The app is free and I wrote it
		in Kotlin.
	</p>
	<h2>Reverse engineering the card</h2>
	<p>
		To read the cards, I compared dumps of several MIFARE Classic cards and
		worked out how they store the balance, trips and subscriptions. I published
		the result as <a
			href={subdomainUrl("git", "/hloth/zgz-transport")}
			rel="noopener noreferrer nofollow"
			target="_blank">zgz-transport</a
		>, a specification with encoder and decoder libraries for JavaScript, Rust
		and Java.
	</p>
	<p>Both are independent security research projects.</p>
	<p>
		Releases are reproducible. Google Play uploads have Code Transparency set
		up. It's also in F-Droid.
	</p>
{/snippet}

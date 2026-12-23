<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { subdomainUrl } from "#lib/utils.ts";
	import videos from "#showcase/native-aerials/videos.webp?screenshot";
	import merged from "#showcase/native-aerials/merged.webp?screenshot";
	import lockScreen from "#showcase/native-aerials/lock-screen.webp?screenshot";

	export const project: ShowcaseItem = {
		description,
		shortDescription:
			"macOS app that merges video wallpapers into one that changes with the time of day",
		images: [
			{
				...videos,
				alt: "Native Aerials window with eight separate Golden Gate and Tahoe video wallpapers and a toggle turned off",
			},
			{
				...merged,
				alt: "Native Aerials window with the toggle turned on, merging the videos into two wallpapers: Golden Gate and Tahoe",
			},
			{
				...lockScreen,
				alt: "macOS lock screen at 08:30 with the morning Tahoe wallpaper",
			},
		],
		links: () => [
			{
				url: subdomainUrl("git", "/hloth/native-aerials/releases"),
				label: "Download Native Aerials",
			},
			{
				url: subdomainUrl("git", "/hloth/native-aerials"),
				label: "Open Native Aerials source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		macOS ships the Tahoe and Golden Gate video wallpapers as separate morning,
		day, evening and night videos. Native Aerials merges each set into a single
		wallpaper that follows the time of day. Released in October 2026.
	</p>
	<p>
		Turn on the toggle and pick the Automatic option in System Settings. A
		background helper rebuilds the merged wallpaper after macOS updates.
	</p>
	<h2>How it works</h2>
	<p>
		The app adds sun data to a copy of Apple's wallpaper catalog in your Library
		folder and points macOS at that copy.
	</p>
	<p>
		Written in Swift, it ships as 1.5 MB signed and notarized app. Builds are
		reproduced by GitHub Actions with provenance attestation.
	</p>
{/snippet}

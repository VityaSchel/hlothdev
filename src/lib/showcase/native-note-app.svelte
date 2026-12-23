<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("native-note");

	export const nativeNoteApp: ShowcaseItem = {
		id: "native-note",
		description,
		shortDescription:
			"Native end-to-end encrypted note-taking app for macOS and Android with a self-hosted sync server",
		images: [
			{
				...image("devices"),
				transparent: true,
				alt: "Native Note in the dark theme on a laptop and a phone",
			},
			{
				...image("macos"),
				transparent: true,
				alt: "Native Note window on macOS with a list of notes and an open note titled Weekend in Lisbon",
			},
		],
		links: () => [
			{
				url: subdomainUrl("git", "/hloth/native-note/releases"),
				label: "Download Native Note",
			},
			{
				url: "https://play.google.com/store/apps/details?id=dev.hloth.nativenote",
				label: "Get Native Note on Google Play",
			},
			{
				url: subdomainUrl("git", "/hloth/native-note"),
				label: "Open Native Note source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		A personal note-taking app without a learning curve with native clients for
		each platform and a lightweight Rust server. macOS app: SwiftUI. Android
		app: Kotlin with Jetpack Compose. Released in November 2026.
	</p>
	<h2>Features</h2>
	<ul class="list-disc ps-5">
		<li>Notes encrypted locally with a hardware-bound key</li>
		<li>Encryption key optionally protected by OS auth biometrics</li>
		<li>
			End-to-end encrypted sync between your devices using a self-hosted server
		</li>
		<li>No ads, telemetry or data collection, 100% free</li>
	</ul>
	<p>
		All builds are reproduced by several cloud providers and GitHub Actions with
		provenance attestation, powered by <a
			href="/showcase/forgejo-actions-orchestrator"
			>Forgejo Actions Orchestrator</a
		>.
	</p>
{/snippet}

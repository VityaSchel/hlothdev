<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("native-passkey");

	export const nativePasskeyApp: ShowcaseItem = {
		id: "native-passkey",
		description,
		shortDescription:
			"Virtual security key for macOS that stores passkeys in the Secure Enclave, protected by Touch ID",
		images: [
			{
				...image("dialog-dark"),
				alt: "Native Passkey dialog in the dark theme asking to create a passkey for webauthn.io, next to a browser waiting for a security key",
			},
			{
				...image("dialog-light"),
				alt: "The same Native Passkey dialog in the light theme",
			},
		],
		links: () => [
			{
				url: subdomainUrl("git", "/hloth/native-passkey/releases"),
				label: "Download Native Passkey",
			},
			{
				url: subdomainUrl("git", "/hloth/native-passkey"),
				label: "Open Native Passkey source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		A virtual USB security key for macOS. Native Passkey keeps passkeys in the
		Secure Enclave and asks for Touch ID, Apple Watch or your login password at
		each sign-in. It works in browsers that support security keys but aren't
		entitled by Apple, including LibreWolf. Released in November 2026.
	</p>
	<h2>Features</h2>
	<ul class="list-disc ps-5">
		<li>Runs in the background after a one-time setup</li>
		<li>Has no dependencies, only Swift and Apple frameworks</li>
		<li>Runs in the App Sandbox without network or file access</li>
	</ul>
	<h2>How it works</h2>
	<p>
		The app registers a virtual FIDO2 device through Apple's CoreHID and talks
		CTAP 2.1 with the browser. The Secure Enclave creates a separate P-256 key
		for each passkey. There is no sync or backup because Secure Enclave keys are
		being stored non-exportable.
	</p>
	<p>Native Passkey requires macOS 15 or later and Apple silicon.</p>
	<p>
		All builds are reproduced by several cloud providers and GitHub Actions with
		provenance attestation, powered by <a
			href="/showcase/forgejo-actions-orchestrator"
			>Forgejo Actions Orchestrator</a
		>.
	</p>
{/snippet}

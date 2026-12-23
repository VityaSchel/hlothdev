<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";
	import { subdomainUrl } from "#lib/utils.ts";

	const { image } = showcaseImages("session-js");

	export const sessionJsProject: ShowcaseItem = {
		id: "session-js",
		description,
		shortDescription:
			"JavaScript library for building bots, clients and automation for Session messenger",
		images: [
			{
				...image("docs"),
				alt: "Session.js documentation website open on the page about sending messages, with code examples",
			},
		],
		links: () => [
			{
				url: "https://sessionjs.github.io/docs/",
				label: "Read Session.js documentation",
			},
			{
				url: "https://www.npmjs.com/package/@session.js/client",
				label: "Open Session.js on npm",
			},
			{
				url: subdomainUrl("git", "/session.js"),
				label: "Open Session.js source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		A JavaScript library for <a
			href="https://getsession.org"
			rel="noopener noreferrer nofollow"
			target="_blank">Session</a
		>, an end-to-end encrypted messenger that works without phone numbers. You
		can use it to build bots, your own Session clients and automation tools.
		Released in 2024-2025.
	</p>
	<h2>Features</h2>
	<ul class="list-disc ps-5">
		<li>Text messages, attachments, voice messages, quotes and reactions</li>
		<li>Display name and avatar editing with sync between devices</li>
		<li>ONS name resolving</li>
		<li>Polling on demand: you decide when to fetch new messages</li>
		<li>
			Storage and network settings for each instance, so one app can run
			hundreds of bots
		</li>
		<li>TypeScript definitions</li>
	</ul>
	<h2>How I built it</h2>
	<p>
		I wrote Session.js in TypeScript for Bun and split it into small packages.
		Cryptography uses noble libraries in plain JavaScript instead of libsodium
		compiled to WASM, so the client also runs in a browser and keeps private
		keys on the user's device.
	</p>
{/snippet}

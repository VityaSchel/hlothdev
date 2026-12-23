<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { subdomainUrl } from "#lib/utils.ts";
	import conversationDark from "#showcase/telement/conversation-dark.webp?screenshot";
	import conversationLight from "#showcase/telement/conversation-light.webp?screenshot";
	import player from "#showcase/telement/player.webp?screenshot";

	export const project: ShowcaseItem = {
		description,
		shortDescription:
			"Telegram-style Element fork for Matrix with round video messages, stickers and GIFs",
		images: [
			{
				...conversationDark,
				alt: "Telement group chat in the dark theme on a wallpaper, with the GIF picker open",
			},
			{
				...conversationLight,
				alt: "The same Telement group chat in the light theme, next to the chat list",
			},
			{
				...player,
				alt: "Telement player with its speed menu at 1.5x over a round video message, a voice message and a sticker",
			},
		],
		links: () => [
			{
				url: subdomainUrl("git", "/telement/telement-desktop/releases"),
				label: "Download Telement for desktop",
			},
			{
				url: subdomainUrl("git", "/telement/telement-desktop"),
				label: "Open Telement Desktop source code",
			},
			{
				url: subdomainUrl("git", "/telement/telement-android"),
				label: "Open Telement Android source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>
		A Telegram-style Matrix client, forked from Element in November 2026. For
		Windows, Linux, macOS and web it's <a
			href="https://github.com/element-hq/element-web"
			rel="noopener noreferrer nofollow"
			target="_blank">Element</a
		>
		fork. For Android it's
		<a
			href="https://github.com/element-hq/element-x-android"
			rel="noopener noreferrer nofollow"
			target="_blank"
		>
			Element X
		</a>
		fork.
	</p>
	<h2>Features</h2>
	<ul class="list-disc ps-5">
		<li>
			Telegram design: bubbles, chat list, pins, drafts, read checks, quick
			reactions and chat wallpapers
		</li>
		<li>Round video messages and an app-wide player with playback speed</li>
		<li>Static, video and animated stickers with a pack editor</li>
		<li>GIF search</li>
		<li>
			Import of sticker sets, favorite stickers and saved GIFs from your
			Telegram account
		</li>
		<li>No analytics, crash reports or bug report uploads</li>
	</ul>
	<p>Releases are signed with GPG, macOS builds are signed and notarized.</p>
	<p>
		Telement is not affiliated with Telegram, Element or the Matrix.org
		Foundation.
	</p>
{/snippet}

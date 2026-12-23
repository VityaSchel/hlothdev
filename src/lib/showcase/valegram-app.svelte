<script lang="ts" module>
	import type { ShowcaseItem } from "#lib/showcase/items.ts";
	import { showcaseImages } from "#lib/showcase/images.ts";

	const { image } = showcaseImages("valegram");

	export const valegramApp: ShowcaseItem = {
		id: "valegram",
		description,
		shortDescription:
			"Telegram fork without ads, premium upsells, gifts and other annoyances",
		images: [
			{
				...image("website"),
				alt: "Valegram website with the text: Valegram, bullshit-free Telegram fork. Download for Android. iPhone, PC, Linux and macOS versions are marked as coming soon",
			},
		],
		links: () => [
			{ url: "https://valegram.org", label: "Visit Valegram website" },
			{
				url: "https://git.valegram.org/valegram/valegram-android",
				label: "Open Valegram Android source code",
			},
		],
	};
</script>

{#snippet description()}
	<p>A bullshit-free Telegram fork, released in December 2026.</p>
	<h2>Changes</h2>
	<ul class="list-disc ps-5">
		<li>All ads removed</li>
		<li>
			Premium emojis, premium stickers, gifts, ratings and crypto balance hidden
		</li>
		<li>Stories hidden (can be shown with a toggle in settings)</li>
		<li>Account limit raised to 32</li>
		<li>All app icons unlocked</li>
		<li>
			Screenshots and screen recordings unlocked in all chats and channels
		</li>
		<li>Deleted and expired messages and conversations are archived</li>
	</ul>
	<h2>Upstream updates</h2>
	<p>
		I keep the diff with the official app small, so new Telegram updates can be
		merged after thorough release analysis and supply chain audit.
	</p>
	<p>
		All builds are reproduced by several cloud providers and GitHub Actions with
		provenance attestation, powered by <a
			href="/showcase/forgejo-actions-orchestrator"
			>Forgejo Actions Orchestrator</a
		>.
	</p>
{/snippet}

<script lang="ts">
	import Squircle from "#lib/Squircle.svelte";
	import NavItem, { type SelectedNavItem } from "#lib/entities/NavItem.svelte";
	import NavSeparator from "#lib/entities/NavSeparator.svelte";
	import Tooltip from "#lib/ui/Tooltip.svelte";
	import { subdomainUrl } from "#lib/utils.ts";
	import { profile, resolveHref, type ProfileLink } from "#lib/profile.ts";
	import forgejoIcon from "#lib/assets/dock-icons/forgejo.webp?enhanced&w=50;100;150;200&quality=90";
	import elementIcon from "#lib/assets/dock-icons/element.webp?enhanced&w=50;100;150;200&quality=90";
	import telegramIcon from "#lib/assets/dock-icons/telegram.webp?enhanced&w=50;100;150;200&quality=90";
	import mailIcon from "#lib/assets/dock-icons/mail.webp?enhanced&w=50;100;150;200&quality=90";
	import blogIcon from "#lib/assets/dock-icons/blog.webp?enhanced&w=50;100;150;200&quality=90";
	import mastodonIcon from "#lib/assets/dock-icons/mastodon.webp?enhanced&w=50;100;150;200&quality=90";

	let selectedNavItem: SelectedNavItem | null = $state(null);

	const dock = (id: keyof typeof profile.links) => {
		const item: ProfileLink = profile.links[id];
		return {
			name: item.title,
			link: resolveHref(item.href, subdomainUrl),
			highlight: item.highlight,
		};
	};
</script>

<nav
	class="nav-fake-view-transition relative h-16.25 shrink-0 rounded-2xl
		backdrop-blur-[48px] select-none transparency-reduce:backdrop-blur-none"
	onpointerleave={() => (selectedNavItem = null)}
	id="footer-nav"
	aria-label="Dock-style navigation bar"
>
	{#if selectedNavItem !== null}
		<Tooltip x={selectedNavItem.x} y={selectedNavItem.y}>
			{selectedNavItem.name}
		</Tooltip>
	{/if}
	<Squircle
		class="bg-thick transparency-reduce:bg-opaque-row"
		cornerRadius={16}
	>
		<div class="flex items-center gap-0.5 px-1.25">
			<NavItem
				{...dock("forkejo")}
				icon={forgejoIcon}
				alt="Forgejo icon"
				bind:selectedNavItem
			/>
			<NavSeparator class="hidden px400:block" />
			<NavItem
				{...dock("matrix")}
				icon={elementIcon}
				alt="Element icon"
				bind:selectedNavItem
			/>
			<NavItem
				{...dock("telegram")}
				icon={telegramIcon}
				alt="Telegram icon"
				class="hidden px300:block"
				bind:selectedNavItem
			/>
			<NavItem
				{...dock("email")}
				icon={mailIcon}
				alt="Email icon"
				bind:selectedNavItem
			/>
			<NavSeparator class="hidden px400:block" />
			<NavItem
				{...dock("blog")}
				icon={blogIcon}
				alt="My blog icon"
				bind:selectedNavItem
			/>
			<NavItem
				{...dock("mastodon")}
				icon={mastodonIcon}
				alt="Mastodon icon"
				class="hidden px350:block"
				bind:selectedNavItem
			/>
		</div>
	</Squircle>
</nav>

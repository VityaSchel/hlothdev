<script lang="ts">
	import { afterNavigate } from "$app/navigation";
	import { page } from "$app/state";
	import { subdomainUrl } from "#lib/utils.ts";
	import PageWrapper from "#lib/widgets/PageWrapper.svelte";
	import SubpageWrapper from "#lib/widgets/SubpageWrapper.svelte";

	let {
		children,
	}: {
		children: import("svelte").Snippet;
	} = $props();

	let isSubpage = $derived(page.route.id !== "/me");
	let content: HTMLElement;

	afterNavigate(({ type }) => {
		if (type === "link" && isSubpage)
			content.parentElement?.scrollTo({ top: 0, behavior: "instant" });
	});
</script>

<PageWrapper viewId="me" class={{ "max-lg:h-full": isSubpage }}>
	<SubpageWrapper
		title="me.svelte"
		srTitle="About Me page"
		backUrl="/"
		button={{
			href: subdomainUrl("cv"),
			external: true,
			text: "Open Developer Resume",
		}}
		class="overflow-auto rounded-b-4xl focus-scrollable px470:py-[26.5px]"
	>
		<div
			bind:this={content}
			class={[
				"@container-size relative m-auto",
				isSubpage
					? "h-full w-full md:min-h-123.75 px1180:min-h-135"
					: `aspect-389/1799 h-auto w-full max-w-117.5 px580:aspect-659/1096
						px580:max-w-none lg:aspect-1064/682 px1180:aspect-1334/540
						px1180:h-135 px1180:max-h-full px1180:w-auto`,
			]}
			role="group"
			aria-label={isSubpage ? "Subpage" : "Grid of cards"}
		>
			<div
				class="grid max-h-full min-h-0 grid-flow-col grid-cols-3 grid-rows-13
					gap-[3.404cqw] px580:grid-cols-5 px580:grid-rows-8
					px580:gap-[2.3121cqw] lg:grid-cols-8 lg:grid-rows-5
					lg:gap-[2.6981450253cqh] px1180:min-h-0 px1180:grid-cols-10
					px1180:grid-rows-4"
			>
				{@render children()}
			</div>
		</div>
	</SubpageWrapper>
</PageWrapper>

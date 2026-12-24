<script lang="ts">
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();

	let scrolled = $state(false);
</script>

<div
	class={[
		`no-scroll-when-wide flex max-h-120 flex-1 flex-col justify-evenly gap-0.75
		rounded-b-4xl border-t pb-4 transition-colors md:overflow-auto`,
		scrolled ? "border-white/10" : "border-transparent",
	]}
	onscroll={(e) => (scrolled = e.currentTarget.scrollTop > 0)}
	role="group"
	aria-label="Showcase section with my apps and projects"
>
	{@render children()}
</div>

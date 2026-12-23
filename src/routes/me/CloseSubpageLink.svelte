<script lang="ts">
	import SvgFallback from "#lib/entities/SvgFallback.svelte";
	import CloseSubpageIcon from "./CloseSubpageIcon.svelte";
	import closeSubpageIconRendered from "./CloseSubpageIcon.svelte?render";
</script>

<a
	href="/me"
	aria-label="Go back to the /me page"
	class="flex w-fit cursor-default overflow-clip rounded-full text-white/60
		focus-lg-dark active:text-neutral-300/80"
	draggable="false"
>
	<SvgFallback {...closeSubpageIconRendered} fallback="squeeze">
		<CloseSubpageIcon />
	</SvgFallback>
</a>

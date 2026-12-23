<script lang="ts">
	import GridCard from "#lib/widgets/grid-cards/GridCard.svelte";
	import bg from "#lib/assets/hloth-charity.webp?format=webp&quality=80";
	import bgLqip from "#lib/assets/hloth-charity.webp?lqip";
</script>

<a
	href="https://x.com/hlothdon"
	rel="noopener noreferrer"
	target="_blank"
	class="@container col-start-1 col-end-2 row-start-12 row-end-13 cursor-default
		rounded-[11.76%] focus-lg px580:row-start-8 px580:row-end-9 lg:col-start-7
		lg:col-end-8 lg:row-start-3 lg:row-end-4 px1180:col-start-7 px1180:col-end-8
		px1180:row-start-4 px1180:row-end-5"
	aria-label="hloth charity – my charity log on X (formerly Twitter)"
>
	<GridCard
		size="xs"
		class="flex size-full items-end bg-neutral-600 bg-cover"
		bg="url({bg}), url({bgLqip.lqip})"
	>
		<span
			class="one-storey-a p-[6.72cqw] text-[16.8cqw] leading-[20.16cqw]
				font-semibold tracking-[-0.075cqw] select-none"
		>
			hloth
			<br />
			charity
		</span>
	</GridCard>
</a>

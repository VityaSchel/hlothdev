<script lang="ts">
	import GridCard from "#lib/widgets/grid-cards/GridCard.svelte";
	import Button from "#lib/ui/Button.svelte";
	import bg from "#lib/assets/education.webp?format=webp&quality=80";
	import bgLqip from "#lib/assets/education.webp?lqip";
</script>

<a
	href="https://web.archive.org/web/20170312123940/http://drugoigorod.ru/vitya-indigo/"
	rel="nofollow noopener noreferrer"
	target="_blank"
	class="@container-size col-start-2 col-end-4 row-start-11 row-end-13
		cursor-default rounded-[5.11%] focus-lg px580:col-start-4 px580:col-end-6
		px580:row-start-7 px580:row-end-9 lg:col-start-7 lg:col-end-9 lg:row-start-4
		lg:row-end-6 px1180:col-start-9 px1180:col-end-11 px1180:row-start-3
		px1180:row-end-5"
>
	<GridCard
		size="lg"
		bg="url({bg}), url({bgLqip.lqip})"
		class="size-full bg-neutral-600 bg-cover text-white"
	>
		<div
			class="flex size-full flex-col justify-end gap-[0.39cqw] px-[5.90cqw]
				py-[5.11cqw] contrast-more:rounded-[inherit]
				contrast-more:bg-linear-to-t contrast-more:from-black/50"
		>
			<h2
				class="mb-[2.36cqw] font-extra-condensed text-[7.87cqw]
					leading-[7.87cqw] font-extrabold tracking-[-0.23cqw] uppercase"
			>
				Education
			</h2>
			<p
				class="pb-[3.54cqw] text-[4.33cqw] leading-[5.11cqw] font-bold
					tracking-[-0.4cqw] hyphens-auto @px165:tracking-[-0.35cqw]
					@px198:tracking-[-0.27cqw] @px239:tracking-[-0.23cqw]"
			>
				I’m self-taught talent who skipped university degree. I only have high
				school diploma.
			</p>
			<Button element="span" variant="md" containerClass="h-[10.68cqh]">
				Read an article about 10 y.o. me
			</Button>
		</div>
	</GridCard>
</a>
<span
	class="sr-only"
	role="img"
	aria-label="Background image: photo of me at 10 years old, sitting in front of my old laptop typing code, screen displays three colorful interface buttons from one of my programs"
></span>

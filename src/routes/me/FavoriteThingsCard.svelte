<script lang="ts">
	import { browser } from "$app/env";
	import { getSquirclePath } from "#lib/squircle.ts";
	import { transition } from "#lib/utils.ts";
	import { onMount } from "svelte";
	import favoriteThings from "#lib/assets/favorite-things/favorite-things.webp?enhanced&quality=80";
	import favoriteThingsLqip from "#lib/assets/favorite-things/favorite-things.webp?lqip";
	import games from "#lib/assets/favorite-things/games.webp?enhanced&quality=80";
	import gamesLqip from "#lib/assets/favorite-things/games.webp?lqip";
	import cinema from "#lib/assets/favorite-things/cinema.webp?enhanced&quality=80";
	import cinemaLqip from "#lib/assets/favorite-things/cinema.webp?lqip";
	import music from "#lib/assets/favorite-things/music.webp?enhanced&quality=80";
	import musicLqip from "#lib/assets/favorite-things/music.webp?lqip";
	import dish from "#lib/assets/favorite-things/dish.webp?enhanced&quality=80";
	import dishLqip from "#lib/assets/favorite-things/dish.webp?lqip";
	import influencer from "#lib/assets/favorite-things/influencer.webp?enhanced&quality=80";
	import influencerLqip from "#lib/assets/favorite-things/influencer.webp?lqip";
	import book from "#lib/assets/favorite-things/book.webp?enhanced&quality=80";
	import bookLqip from "#lib/assets/favorite-things/book.webp?lqip";
	import series from "#lib/assets/favorite-things/series.webp?enhanced&quality=80";
	import seriesLqip from "#lib/assets/favorite-things/series.webp?lqip";
	import quote from "#lib/assets/favorite-things/quote.webp?enhanced&quality=80";
	import quoteLqip from "#lib/assets/favorite-things/quote.webp?lqip";
	import love from "#lib/assets/favorite-things/love.webp?enhanced&quality=80";
	import loveLqip from "#lib/assets/favorite-things/love.webp?lqip";

	const images = [
		{
			src: favoriteThings,
			lqip: favoriteThingsLqip.lqip,
			alt: "Scroll to see my favorite things ➜",
		},
		{
			src: games,
			lqip: gamesLqip.lqip,
			alt: "I love puzzle platformers, survival horrors and adventure sandboxes",
		},
		{
			src: cinema,
			lqip: cinemaLqip.lqip,
			alt: "I love criminals, dramas and detectives",
		},
		{
			src: music,
			lqip: musicLqip.lqip,
			alt: "Pop is always in my playlist",
		},
		{
			src: dish,
			lqip: dishLqip.lqip,
			alt: "The best Tom Yum I tasted was in my  home city local bar",
		},
		{
			src: influencer,
			lqip: influencerLqip.lqip,
			alt: "I admire Jerma985 unique personality and love watching his livestreams",
		},
		{
			src: book,
			lqip: bookLqip.lqip,
			alt: "Steve Krug — Don’t make me think is a must-read for all web designers",
		},
		{
			src: series,
			lqip: seriesLqip.lqip,
			alt: "Severance is my favorite TV series",
		},
		{
			src: quote,
			lqip: quoteLqip.lqip,
			alt: "My favorite quote is one of my own",
		},
		{
			src: love,
			lqip: loveLqip.lqip,
			alt: "But my most favorite thing in life is love",
			href: "https://www.instagram.com/hlothdev/",
		},
	];

	let width = $state(0);
	let height = $state(0);
	const squircle = $derived(
		getSquirclePath({
			cornerSmoothing: 0.6,
			cornerRadius: 0.125984252 * width,
			width,
			height,
		}),
	);
	const clipPath = $derived(squircle && `path('${squircle}')`);

	let scroll = $state(0);
	let scrollContainer: HTMLDivElement;
	onMount(() => (scroll = scrollContainer.scrollLeft));
	let cardInViewport = $derived(scroll / (width + 1));

	let touch = $state(false);
	let touchEndTimer: ReturnType<typeof setTimeout> | null = $state(null);
</script>

{#snippet arrow(label: "Previous" | "Next", target: number)}
	<a
		href="#favorite-thing-{target}"
		class={[
			`pointer-events-auto sticky flex size-6 cursor-default items-center
			justify-center rounded-full bg-black/50 active:bg-black/70
			forced-colors:border transparency-reduce:bg-neutral-800`,
			label === "Next" ? "right-2 ml-auto" : "left-2",
		]}
		aria-label="{label} favorite thing"
		tabindex="-1"
		draggable="false"
		onclick={(event) => {
			event.preventDefault();
			scrollContainer.scrollTo({ left: target * (width + 1) });
		}}
	>
		<span
			class={[
				"size-2 border-t-2 border-r-2 border-white",
				label === "Next"
					? "-translate-x-0.5 rotate-45"
					: "translate-x-0.5 -rotate-135",
			]}
		></span>
	</a>
{/snippet}

<div
	class="@container-size col-start-1 col-end-3 row-start-13 row-end-14
		text-white select-none px580:row-start-6 px580:row-end-7 lg:col-start-3
		lg:col-end-5 lg:row-start-5 lg:row-end-6 px1180:col-start-9
		px1180:col-end-11 px1180:row-start-2 px1180:row-end-3"
	bind:clientWidth={width}
	bind:clientHeight={height}
	role="group"
	aria-label="My favorite things card"
>
	<div
		class="group relative size-full overflow-clip rounded-[12.59cqw]
			has-focus-visible:outline-3 has-focus-visible:outline-offset-6
			has-focus-visible:outline-stone-200/40"
		ontouchstartcapture={() => {
			if (touchEndTimer) {
				clearTimeout(touchEndTimer);
			}
			touch = true;
			const onTouchEnd = () => {
				touchEndTimer = setTimeout(() => {
					touch = false;
				}, 1000);
				window.removeEventListener("touchend", onTouchEnd);
				window.removeEventListener("touchcancel", onTouchEnd);
			};
			window.addEventListener("touchend", onTouchEnd, { once: true });
			window.addEventListener("touchcancel", onTouchEnd, { once: true });
		}}
	>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div
			class="scrollbar-invisible absolute inset-0 flex snap-x snap-mandatory
				gap-px overflow-auto motion-safe:scroll-smooth"
			bind:this={scrollContainer}
			onscroll={() => (scroll = scrollContainer.scrollLeft)}
			tabindex="0"
			role="list"
			aria-label="A horizontally scrollable list of my favorite things"
			style:clip-path={clipPath}
		>
			{#each images as { src, lqip, alt, href }, i (i)}
				<div
					id="favorite-thing-{i}"
					class="relative size-full shrink-0 snap-center scroll-mt-[40vh]"
					role="listitem"
				>
					<svelte:element
						this={href ? "a" : "div"}
						rel={href ? "noopener noreferrer" : undefined}
						target={href ? "_blank" : undefined}
						class="animate-scroll block size-full cursor-default overflow-clip
							rounded-[12.59cqw]"
						style:clip-path={clipPath}
						{href}
					>
						<enhanced:img
							{src}
							{alt}
							class="size-full shrink-0 rounded-[12.59cqw] bg-neutral-600
								bg-cover object-cover indent-[8cqw] text-[6.22cqw] text-inherit
								forced-colors-edge"
							style="background-image: url({lqip})"
							style:clip-path={clipPath}
							draggable="false"
							width="508"
							height="246"
							loading={i > cardInViewport + 1 ? "lazy" : "eager"}
						/>
					</svelte:element>
					<div
						class="pointer-events-none absolute inset-0 hidden items-center
							transition-opacity duration-300 group-hover:flex
							starting:opacity-0"
					>
						{#if i > 0}
							{@render arrow("Previous", i - 1)}
						{/if}
						{#if i < images.length - 1}
							{@render arrow("Next", i + 1)}
						{/if}
					</div>
				</div>
			{/each}
		</div>
		{#if browser}
			<div
				class={[
					`pointer-events-none absolute bottom-[1.96cqw] z-1 flex h-[0.78cqw]
					w-full items-center justify-center gap-[0.78cqw] transition-opacity
					duration-300 group-hover:opacity-100
					group-has-focus-visible:opacity-100`,
					{
						"opacity-0": !touch,
						"opacity-100": touch,
					},
				]}
			>
				{#each images, i}
					<span
						class="size-[0.78cqw] rounded-full backdrop-blur-3xl"
						style="background-color: rgba(246, 246, 246, {transition(
							0.3,
							0.72,
							Math.max(0, 1 - Math.abs(cardInViewport - i)),
						)})"
					></span>
				{/each}
			</div>
		{/if}
	</div>
</div>

<style>
	.scrollbar-invisible {
		scrollbar-width: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view(x)) {
			:global {
				.animate-scroll img {
					animation-timeline: view(x);
					animation-name: appear;
					animation-direction: alternate;
					animation-fill-mode: both;
					animation-duration: 1ms;
				}
			}
			@keyframes appear {
				0% {
					transform: scale(0.85);
				}

				50% {
					transform: scale(1);
				}

				100% {
					transform: scale(0.85);
				}
			}
		}
	}
</style>

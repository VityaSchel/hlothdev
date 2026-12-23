<script lang="ts">
	import { apps } from "#lib/showcase/cards.ts";
	import ScrollableSection from "#lib/ui/ScrollableSection.svelte";
	import ShowcaseCard from "#lib/widgets/ShowcaseCard.svelte";
</script>

<ScrollableSection
	name="Apps"
	childrenCount={apps.length}
	skip={{ label: "Skip to projects section of showcase", id: "projects" }}
>
	{#each apps as { id, name, banner }, i (id)}
		<ShowcaseCard {id} {name} {banner} lazy={i >= 6} />
	{/each}
</ScrollableSection>

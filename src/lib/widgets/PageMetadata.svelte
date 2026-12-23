<script lang="ts">
	import { page } from "$app/state";
	import { profile } from "#lib/profile.ts";

	let {
		name,
		description = profile.summary,
	}: {
		name?: string;
		description?: string;
	} = $props();

	let title = $derived(name ? `${name} – @hloth` : `${profile.name} / @hloth`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="profile" />
	<meta property="profile:first_name" content={profile.firstName} />
	<meta property="profile:last_name" content={profile.lastName} />
	<meta property="profile:username" content="hloth" />
	<meta property="profile:gender" content="male" />
	<meta property="og:url" content="{page.url.origin}{page.url.pathname}" />
</svelte:head>

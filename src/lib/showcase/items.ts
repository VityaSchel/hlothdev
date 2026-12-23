import type { ProjectId } from "#lib/showcase/index.ts";
import type { Picture } from "@sveltejs/enhanced-img";
import type { Snippet } from "svelte";

export type ShowcaseImage = {
	src: Picture;
	lqip: typeof import("*?lqip").default;
};

export type ShowcaseItem = {
	description: Snippet;
	/** Description for meta-tags under 160 characters */
	shortDescription: string;
	images: (ShowcaseImage & {
		alt: string;
		class?: string;
		transparent?: boolean;
	})[];
	links?: () => { url: string; label: string }[];
};

const modules = {
	"open-grind": () => import("./open-grind-app.svelte"),
	telement: () => import("./telement-app.svelte"),
	valegram: () => import("./valegram-app.svelte"),
	"native-note": () => import("./native-note-app.svelte"),
	"native-aerials": () => import("./native-aerials-app.svelte"),
	"native-passkey": () => import("./native-passkey-app.svelte"),
	"zaragoza-tarjeta-bus": () => import("./zaragoza-tarjeta-bus-app.svelte"),

	forkejo: () => import("./forkejo-project.svelte"),
	"at-dead-of-night-mods": () =>
		import("./at-dead-of-night-mods-project.svelte"),
	"buckshot-roulette": () => import("./buckshot-roulette-project.svelte"),
	lufin: () => import("./lufin-project.svelte"),
	"session-js": () => import("./session-js-project.svelte"),
	"forgejo-actions-orchestrator": () =>
		import("./forgejo-actions-orchestrator-project.svelte"),
	"anubis-unbranded": () => import("./anubis-unbranded-project.svelte"),
	sipacker: () => import("./sipacker-project.svelte"),

	"nock-trade": () => import("./nock-trade-website.svelte"),
	moreofme: () => import("./moreofme-website.svelte"),
	unddit: () => import("./unddit-website.svelte"),
	jswitcher: () => import("./jswitcher-project.svelte"),
} satisfies Record<ProjectId, () => Promise<{ project: ShowcaseItem }>>;

export const loadProject = async (id: ProjectId) =>
	(await modules[id]()).project;

import { nockTradeWebsite } from "./nock-trade-website.svelte";
import { moreOfMeWebsite } from "./moreofme-website.svelte";
import { undditWebsite } from "./unddit-website.svelte";
import { sipackerWebsite } from "./sipacker-website.svelte";

import { lufinProject } from "./lufin-project.svelte";
import { jswitcherProject } from "./jswitcher-project.svelte";

import type { ProjectId } from "#lib/showcase/index.ts";
import type { Picture } from "@sveltejs/enhanced-img";
import type { Snippet } from "svelte";

export type ShowcaseImage = {
	src: Picture;
	lqip: typeof import("*?lqip").default;
};

export type ShowcaseItem = {
	id: ProjectId;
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

export const showcase = {
	"nock-trade": nockTradeWebsite,
	moreofme: moreOfMeWebsite,
	unddit: undditWebsite,
	sipacker: sipackerWebsite,

	lufin: lufinProject,
	jswitcher: jswitcherProject,
} satisfies Record<ProjectId, ShowcaseItem>;

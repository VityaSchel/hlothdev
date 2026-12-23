import { openGrindApp } from "./open-grind-app.svelte";
import { telementApp } from "./telement-app.svelte";
import { valegramApp } from "./valegram-app.svelte";
import { nativeNoteApp } from "./native-note-app.svelte";
import { nativeAerialsApp } from "./native-aerials-app.svelte";
import { nativePasskeyApp } from "./native-passkey-app.svelte";
import { zaragozaTarjetaBusApp } from "./zaragoza-tarjeta-bus-app.svelte";

import { forkejoProject } from "./forkejo-project.svelte";
import { atDeadOfNightModsProject } from "./at-dead-of-night-mods-project.svelte";
import { buckshotRouletteProject } from "./buckshot-roulette-project.svelte";
import { lufinProject } from "./lufin-project.svelte";
import { sessionJsProject } from "./session-js-project.svelte";
import { forgejoActionsOrchestratorProject } from "./forgejo-actions-orchestrator-project.svelte";
import { anubisUnbrandedProject } from "./anubis-unbranded-project.svelte";
import { sipackerProject } from "./sipacker-project.svelte";

import { nockTradeWebsite } from "./nock-trade-website.svelte";
import { moreOfMeWebsite } from "./moreofme-website.svelte";
import { undditWebsite } from "./unddit-website.svelte";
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
	"open-grind": openGrindApp,
	telement: telementApp,
	valegram: valegramApp,
	"native-note": nativeNoteApp,
	"native-aerials": nativeAerialsApp,
	"native-passkey": nativePasskeyApp,
	"zaragoza-tarjeta-bus": zaragozaTarjetaBusApp,

	forkejo: forkejoProject,
	"at-dead-of-night-mods": atDeadOfNightModsProject,
	"buckshot-roulette": buckshotRouletteProject,
	lufin: lufinProject,
	"session-js": sessionJsProject,
	"forgejo-actions-orchestrator": forgejoActionsOrchestratorProject,
	"anubis-unbranded": anubisUnbrandedProject,
	sipacker: sipackerProject,

	"nock-trade": nockTradeWebsite,
	moreofme: moreOfMeWebsite,
	unddit: undditWebsite,
	jswitcher: jswitcherProject,
} satisfies Record<ProjectId, ShowcaseItem>;

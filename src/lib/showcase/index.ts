export const websiteNames = {
	"nock-trade": "Nock Trade Crypto Exchange",
	moreofme: "Moreof.me Social",
	unddit: "Unddit",
	sipacker: "SIPacker",
} as const;

export const projectNames = {
	lufin: "Lufin E2EE File Sharing",
	jswitcher: "JSwitcher Figma plugin",
} as const;

export const showcaseNames = { ...websiteNames, ...projectNames };

export type ProjectId = keyof typeof showcaseNames;

export const showcasePages = Object.keys(showcaseNames) as ProjectId[];

export const isShowcaseId = (id: string): id is ProjectId =>
	Object.hasOwn(showcaseNames, id);

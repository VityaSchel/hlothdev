export const appNames = {
	"open-grind": "Open Grind",
	telement: "Telement",
	valegram: "Valegram",
	"native-note": "Native Note",
	"native-aerials": "Native Aerials",
	"native-passkey": "Native Passkey",
	"zaragoza-tarjeta-bus": "Zaragoza Tarjeta Bus",
} as const;

export const projectNames = {
	forkejo: "Forkejo",
	"at-dead-of-night-mods": "At Dead Of Night mods",
	"buckshot-roulette": "Buckshot Roulette macOS port",
	lufin: "Lufin — E2EE file-sharing",
	"session-js": "Session.js",
	"forgejo-actions-orchestrator": "Forgejo Actions Orchestrator",
	"anubis-unbranded": "Anubis Unbranded",
	sipacker: "SIPacker",
} as const;

export const unlistedNames = {
	"nock-trade": "Nock Trade Crypto Exchange",
	moreofme: "Moreof.me Social",
	unddit: "Unddit",
	jswitcher: "JSwitcher Figma plugin",
} as const;

export const showcaseNames = {
	...appNames,
	...projectNames,
	...unlistedNames,
};

export type ProjectId = keyof typeof showcaseNames;

export const showcasePages = Object.keys(showcaseNames) as ProjectId[];

export const isShowcaseId = (id: string): id is ProjectId =>
	Object.hasOwn(showcaseNames, id);

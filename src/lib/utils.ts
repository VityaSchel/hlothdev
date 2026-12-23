import { page } from "$app/state";

export const transition = (clampStart: number, clampEnd: number, x: number) =>
	clampStart + (clampEnd - clampStart) * x;

export const clearnetDomain = "hloth.dev";
export const torDomain =
	"hlothdevzkti6suoksy7lcy7hmpxnr3msu5waokzaslsi2mnx5ouu4qd.onion";

export const isOnion = () => page.url.host.endsWith(".onion");

export const originFor = (onion: boolean, hostPrefix = "") =>
	onion
		? `http://${hostPrefix}${torDomain}`
		: `https://${hostPrefix}${clearnetDomain}`;

const getOrigin = (hostPrefix = "") => originFor(isOnion(), hostPrefix);

export const siteUrl = (path = "") => getOrigin() + path;

export const subdomainUrl = (subdomain: string, path = "") =>
	getOrigin(`${subdomain}.`) + path;

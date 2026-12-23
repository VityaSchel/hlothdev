import { json, type RequestHandler } from "@sveltejs/kit";
import { profile, resolveHref, type ProfileLink } from "#lib/profile.ts";
import { loadProject } from "#lib/showcase/items.ts";
import { appNames, projectNames, type ProjectId } from "#lib/showcase/index.ts";
import { originFor } from "#lib/utils.ts";

export const GET: RequestHandler = async ({ url }) => {
	const onion = url.host.endsWith(".onion");
	const site = originFor(onion);
	const subdomainUrl = (subdomain: string, path: string) =>
		originFor(onion, `${subdomain}.`) + path;
	const toShowcase = (
		kind: "app" | "project",
		names: Partial<Record<ProjectId, string>>,
	) =>
		Promise.all(
			Object.entries(names).map(async ([id, name]) => ({
				id,
				kind,
				name,
				summary: (await loadProject(id as ProjectId)).shortDescription,
				url: `${site}/showcase/${id}`,
			})),
		);

	return json({
		name: profile.name,
		role: profile.role,
		location: profile.location,
		birthday: profile.birthday,
		summary: profile.summary,
		about: profile.about,
		links: Object.entries(profile.links).map(
			([id, link]: [string, ProfileLink]) => ({
				id,
				label: link.label,
				title: link.title,
				url: resolveHref(link.href, subdomainUrl),
				highlight: link.highlight === true,
			}),
		),
		showcase: [
			...(await toShowcase("app", appNames)),
			...(await toShowcase("project", projectNames)),
		],
		donate: {
			url: `${site}/donate`,
			signedText: `${site}/donate-pgp-signed.txt`,
		},
	});
};

import type { Actions } from "./$types";
import { match } from "$app/paths";
import { redirect } from "@sveltejs/kit";
import { isAlertId } from "#lib/alerts.ts";
import { alertDismissCookies } from "#lib/dismiss-alerts.server.ts";

const getPagePathname = async (value: unknown, base: URL) => {
	const url = typeof value === "string" && URL.parse(value, base);
	return url && (await match(url)) ? url.pathname : "/";
};

export const actions: Actions = {
	dismiss: async ({ request, cookies, url }) => {
		const formData = await request.formData().catch(() => new FormData());
		const id = formData.get("alert");
		if (!isAlertId(id)) redirect(303, "/");
		cookies.set(alertDismissCookies[id], "true", {
			path: "/",
			httpOnly: false,
			maxAge: 60 * 60 * 24 * 365,
			...(url.hostname.endsWith(".onion") && { secure: false }),
		});
		redirect(303, await getPagePathname(formData.get("redirect"), url));
	},
};

import type { Handle } from "@sveltejs/kit/hooks";

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	response.headers.append("vary", "Save-Data");
	response.headers.set("referrer-policy", "same-origin");
	response.headers.set("x-content-type-options", "nosniff");
	return response;
};

import { isShowcaseId } from "#lib/showcase/index.ts";
import { loadProject } from "#lib/showcase/items.ts";
import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ params: { id } }) => {
	if (!isShowcaseId(id)) error(404);

	return { id, project: await loadProject(id) };
};

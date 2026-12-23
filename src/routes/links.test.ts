import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { isShowcaseId } from "#lib/showcase/index.ts";

const sourceDirectory = path.join(import.meta.dirname, "..");
const staticDirectory = path.join(sourceDirectory, "../static");

const routes = new Set(
	globSync("**/+{page.svelte,server.ts}", { cwd: import.meta.dirname }).map(
		(file) => {
			const segments = file.split("/").slice(0, -1);
			return `/${segments.filter((name) => !name.startsWith("(")).join("/")}`;
		},
	),
);

const internalLinks = globSync("**/*.{svelte,ts}", {
	cwd: sourceDirectory,
}).flatMap((file) =>
	Array.from(
		readFileSync(path.join(sourceDirectory, file), "utf8").matchAll(
			/\b(?:href|link|url|backUrl)\s*[=:]\s*["'](\/[^"'{}]*)["']/g,
		),
		([, link]) => ({ file, link }),
	),
);

const resolves = (link: string) => {
	const { pathname } = new URL(link, "https://hloth.dev");
	const showcaseId = pathname.match(/^\/showcase\/([^/]+)$/)?.[1];
	return showcaseId
		? isShowcaseId(showcaseId)
		: routes.has(pathname) || existsSync(path.join(staticDirectory, pathname));
};

test("internal links are found in the source", () => {
	const links = internalLinks.map(({ link }) => link);
	for (const known of ["/", "/donate", "/me/about"])
		assert.ok(links.includes(known), `${known} is not among the found links`);
});

test("every internal link leads to a page or a static file", () => {
	assert.deepEqual(
		internalLinks.filter(({ link }) => !resolves(link)),
		[],
	);
});

type SvgRenderResult = {
	width: number;
	height: number;
	url: string;
};

declare module "*.svg?render" {
	const svg: SvgRenderResult;
	export default svg;
}

declare module "*.svelte?render" {
	const svg: SvgRenderResult;
	export default svg;
}

declare module "*?lqip" {
	const placeholder: { lqip: string };
	export default placeholder;
}

declare module "*?screenshot" {
	import type { Picture } from "@sveltejs/enhanced-img";

	const image: { src: Picture; lqip: { lqip: string } };
	export default image;
}

declare module "*?enhanced&quality=80" {
	import type { Picture } from "@sveltejs/enhanced-img";

	const picture: Picture;
	export default picture;
}

declare module "*?enhanced&w=50;100;150;200&quality=90" {
	import type { Picture } from "@sveltejs/enhanced-img";

	const picture: Picture;
	export default picture;
}

declare module "*?format=webp&quality=80" {
	const url: string;
	export default url;
}

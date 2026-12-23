import type { Attachment } from "svelte/attachments";
import { getSvgPath } from "figma-squircle";

export function browserSupportsSVG() {
	return (
		!!document.createElementNS &&
		!!document.createElementNS("http://www.w3.org/2000/svg", "svg")
			.createSVGRect
	);
}

export function getSquirclePath({
	width,
	height,
	cornerRadius,
	cornerSmoothing,
}: {
	width: number;
	height: number;
	cornerRadius: number;
	cornerSmoothing: number;
}) {
	if (!width || !height || !browserSupportsSVG()) return null;
	return getSvgPath({
		width,
		height,
		cornerRadius,
		cornerSmoothing,
	});
}

export const squircle =
	({
		cornerSmoothing,
		cornerRadius,
	}: {
		cornerSmoothing: number;
		cornerRadius: number;
	}): Attachment =>
	(element: Element) => {
		if (!(element instanceof HTMLElement)) {
			throw new Error("squircle attachment can only be used on HTMLElement");
		}
		const applyClipPath = (width: number, height: number) => {
			const cornerRadiusPx =
				cornerRadius < 1 ? cornerRadius * width : cornerRadius;
			const svgPath = getSquirclePath({
				cornerSmoothing,
				cornerRadius: cornerRadiusPx,
				width,
				height,
			});
			if (!svgPath) return;
			element.style.clipPath = `path('${svgPath}')`;
			element.style.setProperty("--squircle-radius", `${cornerRadiusPx}px`);
		};
		const resizeObserver = new ResizeObserver(([entry]) => {
			const [box] = entry.borderBoxSize;
			applyClipPath(box.inlineSize, box.blockSize);
		});
		resizeObserver.observe(element);
		return () => resizeObserver.disconnect();
	};

export type ProfileHref = string | { subdomain: string; path: string };

export type ProfileLink = {
	label: string;
	title: string;
	href: ProfileHref;
	highlight?: true;
};

const firstName = "Viktor";
const lastName = "Shchelochkov";

export const profile = {
	firstName,
	lastName,
	name: `${firstName} ${lastName}`,
	role: "Senior Data Engineer",
	location: "Madrid, Spain",
	birthday: { year: 2005, month: 7, day: 6, utcOffsetHours: 4 },
	summary:
		"Hi, I’m Viktor Shchelochkov — Data Engineer and open-source enthusiast. I build applications and websites in Svelte, React, Next.js, and Swift.",
	about: {
		title: "„Think different“",
		subtitle: "is my life slogan",
		paragraphs: [
			"Thinking different was a choice I made early in life. As a kid, I often felt two steps ahead of my classmates — and out of place because of it. While others followed the curriculum, I was tinkering with computers, building my first website at 9 and discovering my first security vulnerability in my school’s IT system by 15. Instead of curiosity, I was met with suspicion.",
			"At school IT competitions, most participants showcased recycled ideas — generic research, overused robots, or well-known solutions for unneeded problems. I think different, so I always focused on creativity, innovation, and real-world usefulness, surprising juries with modern technologies outstanding from what they're used to.",
			"At home, it wasn’t much different. My parents didn’t see value in my path and pressured me to study. By 17, I moved into my own apartment to create space for the future I believed in. People, whose whole goal in life is to serve the country and have two kids, think that a progressive young boy announcing he’s moving to Europe with his boyfriend is crazy. But I think different.",
		],
	},
	links: {
		forkejo: {
			label: "Forkejo",
			title: "My git server (Forkejo)",
			href: { subdomain: "git", path: "/hloth" },
			highlight: true,
		},
		matrix: {
			label: "Matrix",
			title: "Contact me via Matrix (preferred)",
			href: "https://matrix.to/#/@hloth:hloth.dev",
			highlight: true,
		},
		telegram: {
			label: "Telegram",
			title: "Contact me via Telegram",
			href: "https://t.me/hlothdev",
		},
		email: {
			label: "Email",
			title: "Contact me via email",
			href: "mailto:hi@hloth.dev",
		},
		blog: {
			label: "Blog",
			title: "My blog",
			href: { subdomain: "blog", path: "/" },
		},
		mastodon: {
			label: "Mastodon",
			title: "My Mastodon",
			href: { subdomain: "m", path: "/" },
		},
	} satisfies Record<string, ProfileLink>,
} as const;

export const resolveHref = (
	href: ProfileHref,
	subdomainUrl: (subdomain: string, path: string) => string,
) =>
	typeof href === "string" ? href : subdomainUrl(href.subdomain, href.path);

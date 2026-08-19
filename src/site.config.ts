export const siteConfig = {
	/** Full deployment URL. The Astro base path is derived from its pathname. */
	url: "https://markparonyan.github.io/quite/",
	lang: "en",
	name: "Quite Writings",
	author: "Mark Paronyan",
	description: "Notes on software, design, and other thoughtful things.",
	/** A short sentence shown beneath the name on the home page. */
	intro: "Notes on software, design, and other thoughtful things.",
	navigation: [
		{ href: "/", label: "Posts" },
		{ href: "/photos/", label: "Photos" },
	],
} as const;

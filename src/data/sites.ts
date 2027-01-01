export interface SiteEntry {
	host: string;
	desc: string;
	href?: string;
	private?: boolean;
}

export interface SiteGroup {
	title: string;
	items: SiteEntry[];
}

export interface FooterLink {
	label: string;
	href: string;
}

export const site = {
	apex: "so1ve.dev",
	title: "so1ve.dev",
	description: "Services and project sites operated by Ray (@so1ve).",
	subtitle: "Services and project sites.",
	owner: "Ray (@so1ve)",
	links: [
		{ label: "mk1.io", href: "https://mk1.io" },
		{ label: "GitHub", href: "https://github.com/so1ve" },
		{ label: "Tangled", href: "https://tangled.org/so1ve.dev" },
		{ label: "X", href: "https://x.com/so1v3" },
		{ label: "Bluesky", href: "https://bsky.app/profile/so1ve.dev" },
		{ label: "Email", href: "mailto:i@mk1.io" },
	] satisfies FooterLink[],
};

export const groups: SiteGroup[] = [
	{
		title: "services",
		items: [
			{ host: "status.so1ve.dev", desc: "Service status (Uptarn)" },
			{ host: "cache.so1ve.dev", desc: "Nix binary cache (Firn)" },
			{ host: "chat.so1ve.dev", desc: "Matrix web client (Cinny)" },
			{ host: "git.so1ve.dev", desc: "Git forge (Forgejo)", private: true },
			{
				host: "knot.so1ve.dev",
				desc: "Tangled Git knot (Prusik)",
				private: true,
			},
			{ host: "pds.so1ve.dev", desc: "AT Protocol PDS", private: true },
			{
				host: "matrix.so1ve.dev",
				desc: "Matrix homeserver (tuwunel)",
				private: true,
			},
			// { host: "alkin.so1ve.dev", desc: "Alkin memory & note hub", private: true },
			// { host: "id.so1ve.dev", desc: "OIDC identity provider", private: true },
		],
	},
	{
		title: "projects",
		items: [
			{ host: "clerc.so1ve.dev", desc: "Typed CLI framework for TypeScript" },
			{ host: "ef.so1ve.dev", desc: "EFKit, Arknights: Endfield toolkit" },
			{ host: "inkcairn.so1ve.dev", desc: "Git-indexed static blog generator" },
			{ host: "brain-svg.so1ve.dev", desc: "Neural network powered by SVG" },
			// { host: "grey.so1ve.dev", desc: "Grey Knight, dark fantasy card game" },
		],
	},
];

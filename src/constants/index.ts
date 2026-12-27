import type { FooterLinks, NavLinksType } from "@/types";

export const YOUTUBE_URL = "https://www.youtube.com/@KunalKushwaha";
export const WEMAKEDEVS_URL = "https://wemakedevs.org";
export const CONTACT_EMAIL = "abhaykumarhub@gmail.com";
export const COLLAB_URL = "https://zcal.co/abhaykumarhere/contact";

export const NAV_LINKS: NavLinksType = {
	links: [],
};

export const FOOTER_LINKS: FooterLinks = [
	{
		name: "Socials",
		links: [
			{
				name: "YouTube",
				url: "https://www.youtube.com/@abhaykumar-here",
				openInNewPage: true,
			},
			{
				name: "Twitter",
				url: "https://twitter.com/abhaykumarhere",
				openInNewPage: true,
			},
			{
				name: "LinkedIn",
				url: "https://www.linkedin.com/in/abhaykumar-here/",
				openInNewPage: true,
			},
			{
				name: "Instagram",
				url: "https://www.instagram.com/abhaykumarhere/",
				openInNewPage: true,
			},
		],
	},
	{
		name: "Build",
		links: [
			{
				name: "GitHub",
				url: "https://github.com/abhaykumarhere",
				openInNewPage: true,
			},
			{
				name: "Blog",
				url: "/blog",
			},
			{
				name: "Credly",
				url: "https://www.credly.com/users/abhaykumarhere/badges",
				openInNewPage: true,
			},
		],
	},
	{
		name: "Other",
		links: [
			{
				name: "Website",
				url: "https://abhaykumarhere.com",
				openInNewPage: true,
			},
			{
				name: "Discord",
				url: "https://discord.gg/abhaukumar_here",
				openInNewPage: true,
			},
		],
	},
];

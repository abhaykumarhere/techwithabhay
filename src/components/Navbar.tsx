"use client";
import { Cross2Icon, HamburgerMenuIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { logoTypeLight } from "@/assets";
import { NAV_LINKS } from "@/constants";
import { cn } from "@/lib/utils";
import type { NavbarProps } from "@/types";
import { Button, buttonVariants } from "./ui/button";
import { ViewContainer } from "./ui/view-container";

const NAV_ACTIONS = [
	{
		name: "BLOGS",
		url: "/blog",
		external: false,
	},
	{
		name: "TALKS",
		url: "/talks",
		external: false,
	},
] as const;

const ExternalLinkIcon = () => (
	<svg
		viewBox="0 0 24 24"
		className="h-3.5 w-3.5 shrink-0 stroke-current stroke-2 transition-transform duration-200 group-hover:scale-125"
		fill="none"
		aria-hidden="true"
	>
		<path d="M14 3h7v7m0-7L10 14" />
		<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
	</svg>
);

const Navbar = ({ className, ...props }: NavbarProps) => {
	const pathname = usePathname();
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [active, setActive] = useState("");

	// Show the hairline under the bar once the page scrolls.
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 16);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Underline the link of the section currently in view.
	useEffect(() => {
		const sections = NAV_LINKS.links
			.filter(link => link.url.startsWith("#"))
			.map(link => document.getElementById(link.url.slice(1)))
			.filter((el): el is HTMLElement => el !== null);
		const observer = new IntersectionObserver(
			entries => {
				for (const entry of entries) {
					const id = `#${entry.target.id}`;
					if (!entry.isIntersecting) {
						setActive(prev => (prev === id ? "" : prev));
					}
				}
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(`#${entry.target.id}`);
				}
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);
		for (const section of sections) observer.observe(section);
		return () => observer.disconnect();
	}, []);

	return (
		<nav
			className={cn(
				className,
				"sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md transition-colors duration-300",
				scrolled || isOpen
					? "border-gray-900/15"
					: "border-transparent",
			)}
			{...props}
		>
			<ViewContainer className="flex h-16 items-center justify-between">
				<Link
					href="/"
					onClick={() => setIsOpen(false)}
					className="flex items-center gap-3"
				>
					<Image
						src="/favicon.ico"
						alt="Abhay Kumar"
						width={28}
						height={28}
						unoptimized
						className="h-7 w-7 shrink-0 -translate-y-0.5"
						priority
					/>
					<Image
						src={logoTypeLight}
						alt=""
						width={308}
						height={54}
						className="w-36 shrink-0 md:w-40"
						priority
					/>
				</Link>
				<ul className="hidden lg:flex items-center gap-5">
					{NAV_LINKS.links.map(link => (
						<li key={link.url}>
							<Link
								href={link.url}
								className={cn(
									"relative py-1 text-[15px] font-medium transition-colors duration-200",
									"after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-primary-500 after:transition-transform after:duration-300",
									active === link.url
										? "text-gray-900 after:scale-x-100"
										: "text-gray-600 hover:text-gray-900 after:scale-x-0 hover:after:scale-x-100",
								)}
								target={
									link.openInNewPage ? "_blank" : undefined
								}
								rel={
									link.openInNewPage
										? "noreferrer noopener"
										: undefined
								}
							>
								{link.name}
							</Link>
						</li>
					))}
					<li className="flex items-center gap-2">
						{NAV_ACTIONS.map(action => (
							<Link
								key={action.name}
								href={action.url}
								target={action.external ? "_blank" : undefined}
								rel={
									action.external
										? "noreferrer noopener"
										: undefined
								}
								aria-current={
									pathname === action.url ? "page" : undefined
								}
								className={cn(
									"group flex h-9 items-center justify-center gap-2 rounded border px-3 text-xs font-medium text-gray-900 transition-colors duration-200 focus-visible:outline-none",
									pathname === action.url
										? "border-primary-500 bg-primary-500/10"
										: "border-gray-900/30 hover:border-green-500 hover:bg-green-500/10 focus-visible:border-green-500 focus-visible:bg-green-500/10",
								)}
							>
								<span>{action.name}</span>
								{action.external && <ExternalLinkIcon />}
							</Link>
						))}
						<Link
							href="https://github.com/abhaykumarhere"
							target="_blank"
							rel="noreferrer noopener"
							aria-label="Abhay Kumar on GitHub"
							className="group flex h-9 w-9 items-center justify-center rounded-full border border-gray-900/30 text-gray-900 transition-colors duration-200 hover:border-green-500 hover:bg-green-500/10"
						>
							<svg
								viewBox="0 0 24 24"
								className="h-4 w-4 shrink-0 fill-current transition-transform duration-200 group-hover:scale-110"
								aria-hidden="true"
							>
								<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.845 2.805 1.325 3.495 1.005.105-.78.42-1.325.765-1.63-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12C24 5.37 18.63 0 12 0Z" />
							</svg>
						</Link>
						<Link
							href="https://www.linkedin.com/in/abhaykumar-here/"
							target="_blank"
							rel="noreferrer noopener"
							aria-label="Abhay Kumar on LinkedIn"
							className="group flex h-9 w-9 items-center justify-center rounded-full border border-gray-900/30 text-gray-900 transition-colors duration-200 hover:border-green-500 hover:bg-green-500/10"
						>
							<svg
								viewBox="0 0 24 24"
								className="h-4 w-4 shrink-0 fill-current transition-transform duration-200 group-hover:scale-110"
								aria-hidden="true"
							>
								<circle cx="5.5" cy="5" r="2.25" />
								<path d="M3.5 9h4v12h-4zm6.5 0h3.8v1.65c.55-1 1.7-2.05 3.75-2.05 3.95 0 4.45 2.6 4.45 5.95V21h-4v-5.7c0-1.35-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3V21h-4z" />
							</svg>
						</Link>
						<Link
							href="https://x.com/abhaykumarhere"
							target="_blank"
							rel="noreferrer noopener"
							aria-label="Abhay Kumar on Twitter"
							className="group flex h-9 w-9 items-center justify-center rounded-full border border-gray-900/30 text-gray-900 transition-colors duration-200 hover:border-green-500 hover:bg-green-500/10"
						>
							<svg
								viewBox="0 0 24 24"
								className="h-3.5 w-3.5 shrink-0 fill-current transition-transform duration-200 group-hover:scale-110"
								aria-hidden="true"
							>
								<path d="M18.901 1.153h3.68l-8.04 9.19 9.456 12.504h-7.406l-5.8-7.584-6.634 7.584h-3.68l8.6-9.83L.996 1.153h7.594l5.243 6.932 6.068-6.932Zm-1.291 19.49h2.039L7.486 3.242H5.298L17.61 20.643Z" />
							</svg>
						</Link>
					</li>
					{NAV_LINKS.cta && (
						<li>
							<Link
								href={NAV_LINKS.cta.url}
								className={cn(buttonVariants())}
								target={
									NAV_LINKS.cta.openInNewPage
										? "_blank"
										: undefined
								}
								rel={
									NAV_LINKS.cta.openInNewPage
										? "noreferrer noopener"
										: undefined
								}
							>
								{NAV_LINKS.cta.name}
							</Link>
						</li>
					)}
				</ul>
				<Button
					variant="outline"
					size="icon"
					onClick={() => setIsOpen(prev => !prev)}
					className="lg:hidden"
					aria-label="Toggle menu button"
					aria-expanded={isOpen}
				>
					{isOpen ? <Cross2Icon /> : <HamburgerMenuIcon />}
				</Button>
			</ViewContainer>

			{/* Mobile menu */}
			<div
				className={cn(
					"lg:hidden absolute inset-x-0 top-full border-b border-gray-900/15 bg-background transition-all duration-300 ease-out",
					isOpen
						? "visible translate-y-0 opacity-100"
						: "invisible -translate-y-2 opacity-0",
				)}
			>
				<ViewContainer className="pb-5">
					<ul>
						{NAV_LINKS.links.map((link, index) => (
							<li
								key={link.url}
								className={cn(
									"border-b border-gray-900/10 transition-all duration-300 ease-out",
									isOpen
										? "translate-x-0 opacity-100"
										: "-translate-x-2 opacity-0",
								)}
								style={{
									transitionDelay: isOpen
										? `${40 + index * 35}ms`
										: "0ms",
								}}
							>
								<Link
									href={link.url}
									className="flex items-baseline gap-4 py-4 font-display text-[26px] font-normal"
									onClick={() => setIsOpen(false)}
									target={
										link.openInNewPage
											? "_blank"
											: undefined
									}
									rel={
										link.openInNewPage
											? "noreferrer noopener"
											: undefined
									}
								>
									<span
										className={cn(
											"font-mono text-xs font-normal",
											active === link.url
												? "text-primary-600"
												: "text-gray-400",
										)}
									>
										{String(index + 1).padStart(2, "0")}
									</span>
									{link.name}
								</Link>
							</li>
						))}
						{NAV_ACTIONS.map((action, index) => (
							<li
								key={action.name}
								className={cn(
									"transition-all duration-300 ease-out",
									isOpen
										? "translate-x-0 opacity-100"
										: "-translate-x-2 opacity-0",
								)}
								style={{
									transitionDelay: isOpen
										? `${40 + (NAV_LINKS.links.length + index) * 35}ms`
										: "0ms",
								}}
							>
								<Link
									href={action.url}
									className={cn(
										"group my-2 flex h-9 items-center justify-between rounded border px-3 text-sm font-medium text-gray-900 transition-colors duration-200 focus-visible:outline-none",
										pathname === action.url
											? "border-primary-500 bg-primary-500/10"
											: "border-gray-900/30 hover:border-green-500 hover:bg-green-500/10 focus-visible:border-green-500 focus-visible:bg-green-500/10",
									)}
									onClick={() => setIsOpen(false)}
									target={
										action.external ? "_blank" : undefined
									}
									rel={
										action.external
											? "noreferrer noopener"
											: undefined
									}
									aria-current={
										pathname === action.url
											? "page"
											: undefined
									}
								>
									<span>{action.name}</span>
									{action.external && <ExternalLinkIcon />}
								</Link>
							</li>
						))}
					</ul>
					{NAV_LINKS.cta && (
						<Link
							href={NAV_LINKS.cta.url}
							className={cn(
								buttonVariants({ size: "lg" }),
								"mt-5 w-full",
							)}
							onClick={() => setIsOpen(false)}
							target={
								NAV_LINKS.cta.openInNewPage
									? "_blank"
									: undefined
							}
							rel={
								NAV_LINKS.cta.openInNewPage
									? "noreferrer noopener"
									: undefined
							}
						>
							{NAV_LINKS.cta.name}
						</Link>
					)}
				</ViewContainer>
			</div>
		</nav>
	);
};

export default Navbar;
